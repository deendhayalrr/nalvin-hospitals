# NALVIN HOSPITAL — Website & Private Admin CMS

**Tagline:** `CARE • COMPASSION • CURE`

Official web platform and private content management system for **NALVIN HOSPITAL**, built with Next.js App Router, TypeScript, Tailwind CSS, and Supabase (PostgreSQL, Authentication, Storage, and Row Level Security).

## Local Development Setup

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables**

Copy `.env.example` to `.env.local` and set your dedicated Nalvin Hospital Supabase credentials:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` — Nalvin Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Nalvin Supabase anon/publishable key
- `NEXT_PUBLIC_SITE_URL` — `http://localhost:3000`
- `ADMIN_EMAILS` — Comma-separated list of authorized administrator emails

3. **Run the local development server**

```bash
npm run dev
```

- **Public Website:** `http://localhost:3000`
- **Admin Login:** `http://localhost:3000/admin/login`
- **Admin Dashboard:** `http://localhost:3000/admin/dashboard`

## Database Setup (Separate Nalvin Supabase Project)

1. Create a new Supabase project for **NALVIN HOSPITAL**.
2. Open the Supabase SQL Editor and run [`supabase/migrations/001_nalvin_initial_schema.sql`](supabase/migrations/001_nalvin_initial_schema.sql).
3. Create your admin user in **Supabase Authentication -> Users**.
4. Authorize that user as an admin in the SQL Editor:

```sql
SELECT public.authorize_admin_user('your-admin@email.com', 'super_admin', 'Hospital Admin');
```

5. In **Supabase Authentication -> URL Configuration**, add `http://localhost:3000/**` to Redirect URLs for local development.

## Build & Type Verification

```bash
npx tsc --noEmit
npm run build
```
