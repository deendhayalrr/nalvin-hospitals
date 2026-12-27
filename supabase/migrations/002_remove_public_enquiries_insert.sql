-- ============================================================================
-- NALVIN HOSPITAL - Stage 12 Migration
-- Remove obsolete anonymous public INSERT policy on public.enquiries.
-- The public Contact page intentionally has no online enquiry form.
-- Preserves the enquiries table, historical records, and admin policies.
-- ============================================================================

DROP POLICY IF EXISTS "Public can submit enquiries" ON public.enquiries;
