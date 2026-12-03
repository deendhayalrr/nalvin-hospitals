-- ============================================================================
-- NALVIN HOSPITAL — Consolidated Initial Supabase Schema & RLS Migration
-- Target: Separate Nalvin Hospital Supabase Project (PostgreSQL + Auth + Storage)
-- Note: Dedicated NALVIN HOSPITAL database schema.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Shared updated_at trigger helper
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. Admin Users & Role-Based Authorization
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'editor')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_admin_users_email ON public.admin_users (lower(email));
CREATE INDEX IF NOT EXISTS idx_admin_users_active ON public.admin_users (is_active);

DROP TRIGGER IF EXISTS trg_admin_users_updated_at ON public.admin_users;
CREATE TRIGGER trg_admin_users_updated_at
  BEFORE UPDATE ON public.admin_users
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- SECURITY DEFINER helpers for RLS and Server Actions
CREATE OR REPLACE FUNCTION public.is_active_admin(lookup_uid UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE id = lookup_uid
      AND is_active = true
  );
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin(lookup_uid UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE id = lookup_uid
      AND is_active = true
      AND role = 'super_admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.verify_current_admin(lookup_uid UUID)
RETURNS TABLE (
  id UUID,
  email TEXT,
  full_name TEXT,
  role TEXT,
  is_active BOOLEAN
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL OR auth.uid() <> lookup_uid THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT a.id, a.email, a.full_name, a.role, a.is_active
  FROM public.admin_users a
  WHERE a.id = lookup_uid;
END;
$$;

CREATE OR REPLACE FUNCTION public.authorize_admin_user(
  target_email TEXT,
  target_role TEXT DEFAULT 'admin',
  target_name TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_user_id UUID;
  v_clean_email TEXT;
  v_caller_uid UUID := auth.uid();
BEGIN
  -- Allow execution from SQL Editor (v_caller_uid IS NULL) or active super_admin
  IF v_caller_uid IS NOT NULL AND NOT public.is_super_admin(v_caller_uid) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Only super_admin can authorize admin users.');
  END IF;

  v_clean_email := lower(trim(target_email));
  SELECT id INTO v_user_id FROM auth.users WHERE lower(email) = v_clean_email LIMIT 1;

  IF v_user_id IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'User not found in auth.users. Create the user in Supabase Auth first.');
  END IF;

  INSERT INTO public.admin_users (id, email, full_name, role, is_active)
  VALUES (v_user_id, v_clean_email, target_name, COALESCE(NULLIF(target_role, ''), 'admin'), true)
  ON CONFLICT (id) DO UPDATE
  SET email = EXCLUDED.email,
      full_name = COALESCE(EXCLUDED.full_name, public.admin_users.full_name),
      role = EXCLUDED.role,
      is_active = true,
      updated_at = timezone('utc'::text, now());

  RETURN jsonb_build_object('success', true, 'user_id', v_user_id, 'email', v_clean_email);
END;
$$;

CREATE OR REPLACE FUNCTION public.revoke_admin_user(target_email TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean_email TEXT := lower(trim(target_email));
  v_caller_uid UUID := auth.uid();
BEGIN
  IF v_caller_uid IS NOT NULL AND NOT public.is_super_admin(v_caller_uid) THEN
    RETURN jsonb_build_object('success', false, 'error', 'Only super_admin can revoke admin users.');
  END IF;

  UPDATE public.admin_users
  SET is_active = false, updated_at = timezone('utc'::text, now())
  WHERE lower(email) = v_clean_email;

  RETURN jsonb_build_object('success', true, 'email', v_clean_email);
END;
$$;

DROP POLICY IF EXISTS "Admins can view own or team admin records" ON public.admin_users;
CREATE POLICY "Admins can view own or team admin records"
  ON public.admin_users FOR SELECT
  USING (auth.uid() = id OR public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Super admins can insert admin records" ON public.admin_users;
CREATE POLICY "Super admins can insert admin records"
  ON public.admin_users FOR INSERT
  WITH CHECK (public.is_super_admin(auth.uid()));

DROP POLICY IF EXISTS "Super admins can update admin records" ON public.admin_users;
CREATE POLICY "Super admins can update admin records"
  ON public.admin_users FOR UPDATE
  USING (public.is_super_admin(auth.uid()));

DROP POLICY IF EXISTS "Super admins can delete admin records" ON public.admin_users;
CREATE POLICY "Super admins can delete admin records"
  ON public.admin_users FOR DELETE
  USING (public.is_super_admin(auth.uid()));

-- ----------------------------------------------------------------------------
-- 3. Website Content (CMS Sections with Draft & Publish)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.website_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key TEXT UNIQUE NOT NULL,
  section_name TEXT NOT NULL,
  category TEXT NOT NULL,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  draft_content JSONB,
  is_published BOOLEAN NOT NULL DEFAULT false,
  has_draft BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_by TEXT
);

CREATE INDEX IF NOT EXISTS idx_website_content_key ON public.website_content (section_key);
CREATE INDEX IF NOT EXISTS idx_website_content_published ON public.website_content (is_published);

DROP TRIGGER IF EXISTS trg_website_content_updated_at ON public.website_content;
CREATE TRIGGER trg_website_content_updated_at
  BEFORE UPDATE ON public.website_content
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.website_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public views published content; active admins view all" ON public.website_content;
CREATE POLICY "Public views published content; active admins view all"
  ON public.website_content FOR SELECT
  USING (is_published = true OR public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can insert website content" ON public.website_content;
CREATE POLICY "Only active admins can insert website content"
  ON public.website_content FOR INSERT
  WITH CHECK (public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can update website content" ON public.website_content;
CREATE POLICY "Only active admins can update website content"
  ON public.website_content FOR UPDATE
  USING (public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can delete website content" ON public.website_content;
CREATE POLICY "Only active admins can delete website content"
  ON public.website_content FOR DELETE
  USING (public.is_active_admin(auth.uid()));

-- ----------------------------------------------------------------------------
-- 4. Website Media
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.website_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  storage_path TEXT NOT NULL,
  public_url TEXT NOT NULL,
  alt_text TEXT,
  file_size BIGINT,
  mime_type TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now())
);

DROP TRIGGER IF EXISTS trg_website_media_updated_at ON public.website_media;
CREATE TRIGGER trg_website_media_updated_at
  BEFORE UPDATE ON public.website_media
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.website_media ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view website media" ON public.website_media;
CREATE POLICY "Public can view website media"
  ON public.website_media FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Only active admins can insert website media" ON public.website_media;
CREATE POLICY "Only active admins can insert website media"
  ON public.website_media FOR INSERT
  WITH CHECK (public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can update website media" ON public.website_media;
CREATE POLICY "Only active admins can update website media"
  ON public.website_media FOR UPDATE
  USING (public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can delete website media" ON public.website_media;
CREATE POLICY "Only active admins can delete website media"
  ON public.website_media FOR DELETE
  USING (public.is_active_admin(auth.uid()));

-- ----------------------------------------------------------------------------
-- 5. Hospital Gallery Images (7 Nalvin Categories)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  caption TEXT,
  category TEXT NOT NULL CHECK (
    category IN (
      'Hospital Infrastructure',
      'Reception and Waiting Area',
      'Treatment Facilities',
      'Medical Equipment',
      'Doctors and Medical Team',
      'Patient Care Environment',
      'Hospital Activities'
    )
  ),
  storage_path TEXT NOT NULL,
  public_url TEXT NOT NULL,
  alt_text TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_gallery_published_order ON public.gallery_images (is_published, display_order, created_at DESC);

DROP TRIGGER IF EXISTS trg_gallery_images_updated_at ON public.gallery_images;
CREATE TRIGGER trg_gallery_images_updated_at
  BEFORE UPDATE ON public.gallery_images
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public views published gallery; active admins view all" ON public.gallery_images;
CREATE POLICY "Public views published gallery; active admins view all"
  ON public.gallery_images FOR SELECT
  USING (is_published = true OR public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can insert gallery images" ON public.gallery_images;
CREATE POLICY "Only active admins can insert gallery images"
  ON public.gallery_images FOR INSERT
  WITH CHECK (public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can update gallery images" ON public.gallery_images;
CREATE POLICY "Only active admins can update gallery images"
  ON public.gallery_images FOR UPDATE
  USING (public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can delete gallery images" ON public.gallery_images;
CREATE POLICY "Only active admins can delete gallery images"
  ON public.gallery_images FOR DELETE
  USING (public.is_active_admin(auth.uid()));

-- ----------------------------------------------------------------------------
-- 6. Doctors, Departments, Treatments, Facilities & Enquiries
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  qualification TEXT NOT NULL,
  specialities TEXT[] NOT NULL DEFAULT '{}'::text[],
  bio TEXT,
  image_url TEXT,
  image_alt TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_doctors_published ON public.doctors (is_published, display_order);

DROP TRIGGER IF EXISTS trg_doctors_updated_at ON public.doctors;
CREATE TRIGGER trg_doctors_updated_at
  BEFORE UPDATE ON public.doctors
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public views published doctors; active admins view all" ON public.doctors;
CREATE POLICY "Public views published doctors; active admins view all"
  ON public.doctors FOR SELECT
  USING (is_published = true OR public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can manage doctors" ON public.doctors;
CREATE POLICY "Only active admins can manage doctors"
  ON public.doctors FOR ALL
  USING (public.is_active_admin(auth.uid()))
  WITH CHECK (public.is_active_admin(auth.uid()));

CREATE TABLE IF NOT EXISTS public.departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  description TEXT,
  image_url TEXT,
  image_alt TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now())
);

DROP TRIGGER IF EXISTS trg_departments_updated_at ON public.departments;
CREATE TRIGGER trg_departments_updated_at
  BEFORE UPDATE ON public.departments
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public views published departments; active admins view all" ON public.departments;
CREATE POLICY "Public views published departments; active admins view all"
  ON public.departments FOR SELECT
  USING (is_published = true OR public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can manage departments" ON public.departments;
CREATE POLICY "Only active admins can manage departments"
  ON public.departments FOR ALL
  USING (public.is_active_admin(auth.uid()))
  WITH CHECK (public.is_active_admin(auth.uid()));

CREATE TABLE IF NOT EXISTS public.treatments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  summary TEXT,
  description TEXT,
  highlights TEXT[] NOT NULL DEFAULT '{}'::text[],
  image_url TEXT,
  image_alt TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now())
);

DROP TRIGGER IF EXISTS trg_treatments_updated_at ON public.treatments;
CREATE TRIGGER trg_treatments_updated_at
  BEFORE UPDATE ON public.treatments
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.treatments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public views published treatments; active admins view all" ON public.treatments;
CREATE POLICY "Public views published treatments; active admins view all"
  ON public.treatments FOR SELECT
  USING (is_published = true OR public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can manage treatments" ON public.treatments;
CREATE POLICY "Only active admins can manage treatments"
  ON public.treatments FOR ALL
  USING (public.is_active_admin(auth.uid()))
  WITH CHECK (public.is_active_admin(auth.uid()));

CREATE TABLE IF NOT EXISTS public.facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT,
  description TEXT,
  image_url TEXT,
  image_alt TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now())
);

DROP TRIGGER IF EXISTS trg_facilities_updated_at ON public.facilities;
CREATE TRIGGER trg_facilities_updated_at
  BEFORE UPDATE ON public.facilities
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public views published facilities; active admins view all" ON public.facilities;
CREATE POLICY "Public views published facilities; active admins view all"
  ON public.facilities FOR SELECT
  USING (is_published = true OR public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can manage facilities" ON public.facilities;
CREATE POLICY "Only active admins can manage facilities"
  ON public.facilities FOR ALL
  USING (public.is_active_admin(auth.uid()))
  WITH CHECK (public.is_active_admin(auth.uid()));

CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  department TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewed', 'resolved', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created ON public.enquiries (status, created_at DESC);

DROP TRIGGER IF EXISTS trg_enquiries_updated_at ON public.enquiries;
CREATE TRIGGER trg_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can submit enquiries" ON public.enquiries;
CREATE POLICY "Public can submit enquiries"
  ON public.enquiries FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Only active admins can view and manage enquiries" ON public.enquiries;
CREATE POLICY "Only active admins can view and manage enquiries"
  ON public.enquiries FOR SELECT
  USING (public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can update enquiries" ON public.enquiries;
CREATE POLICY "Only active admins can update enquiries"
  ON public.enquiries FOR UPDATE
  USING (public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can delete enquiries" ON public.enquiries;
CREATE POLICY "Only active admins can delete enquiries"
  ON public.enquiries FOR DELETE
  USING (public.is_active_admin(auth.uid()));

-- ----------------------------------------------------------------------------
-- 7. Supabase Storage Buckets & Policies
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('website-media', 'website-media', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']),
  ('hospital-gallery', 'hospital-gallery', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public can view website media files" ON storage.objects;
CREATE POLICY "Public can view website media files"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'website-media');

DROP POLICY IF EXISTS "Public can view gallery files" ON storage.objects;
CREATE POLICY "Public can view gallery files"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'hospital-gallery');

DROP POLICY IF EXISTS "Only active admins can upload website media files" ON storage.objects;
CREATE POLICY "Only active admins can upload website media files"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'website-media' AND public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can update website media files" ON storage.objects;
CREATE POLICY "Only active admins can update website media files"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'website-media' AND public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can delete website media files" ON storage.objects;
CREATE POLICY "Only active admins can delete website media files"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'website-media' AND public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can upload gallery files" ON storage.objects;
CREATE POLICY "Only active admins can upload gallery files"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'hospital-gallery' AND public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can update gallery files" ON storage.objects;
CREATE POLICY "Only active admins can update gallery files"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'hospital-gallery' AND public.is_active_admin(auth.uid()));

DROP POLICY IF EXISTS "Only active admins can delete gallery files" ON storage.objects;
CREATE POLICY "Only active admins can delete gallery files"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'hospital-gallery' AND public.is_active_admin(auth.uid()));

-- ----------------------------------------------------------------------------
-- 8. Initial Verified Seed: Dr. M. Venkatesh (MS Ortho)
-- ----------------------------------------------------------------------------
INSERT INTO public.doctors (name, slug, qualification, specialities, bio, is_featured, display_order, is_published)
VALUES (
  'Dr. M. Venkatesh',
  'dr-m-venkatesh',
  'MS Ortho',
  ARRAY[
    'Orthopaedic Trauma Surgery',
    'Knee Arthroscopic Surgery',
    'Shoulder Arthroscopic Surgery',
    'Hip Replacement Surgery',
    'Knee Replacement Surgery'
  ],
  'Dr. M. Venkatesh (MS Ortho) leads orthopaedic care at NALVIN HOSPITAL.',
  true,
  1,
  true
)
ON CONFLICT (slug) DO NOTHING;
