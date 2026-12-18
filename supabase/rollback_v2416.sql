-- HORIZONXPERT V2.4.16 CMS — DESTRUCTIVE SCHEMA ROLLBACK.
-- Do not run as part of a normal deployment or rollback of the frontend.
-- This script permanently deletes CMS page content, revisions, metadata and CMS media objects.
-- Export the CMS tables and confirm the hx-module-media bucket was created by V2.4.16 first.
-- Run only in the dedicated HORIZONXPERT Supabase project after explicit approval.

BEGIN;
SET LOCAL lock_timeout='5s';

DO $preflight$
BEGIN
 IF to_regclass('public.hx_module_pages') IS NULL THEN
   RAISE EXCEPTION 'V2.4.16 CMS tables are not installed; rollback aborted.';
 END IF;
END;
$preflight$;

DROP TRIGGER IF EXISTS hx_module_pages_audit ON public.hx_module_pages;
DROP TRIGGER IF EXISTS hx_module_registry_sync_cms_page ON public.hx_module_registry;

DROP FUNCTION IF EXISTS public.hx_audit_module_page_change();
DROP FUNCTION IF EXISTS public.hx_sync_module_page_registry();
DROP FUNCTION IF EXISTS public.hx_save_module_page(text,jsonb,jsonb,jsonb,jsonb,jsonb,jsonb,text);
DROP FUNCTION IF EXISTS public.hx_module_cms_touch_updated_at();

-- Remove only policies created by V2.4.16. Existing project policies are untouched.
DROP POLICY IF EXISTS hx_module_pages_public_read ON public.hx_module_pages;
DROP POLICY IF EXISTS hx_module_pages_admin_read ON public.hx_module_pages;
DROP POLICY IF EXISTS hx_module_pages_insert ON public.hx_module_pages;
DROP POLICY IF EXISTS hx_module_pages_update ON public.hx_module_pages;
DROP POLICY IF EXISTS hx_module_pages_delete ON public.hx_module_pages;
DROP POLICY IF EXISTS hx_module_revisions_read ON public.hx_module_page_revisions;
DROP POLICY IF EXISTS hx_module_revisions_insert ON public.hx_module_page_revisions;
DROP POLICY IF EXISTS hx_module_media_storage_read_admin ON storage.objects;
DROP POLICY IF EXISTS hx_module_media_storage_insert_admin ON storage.objects;
DROP POLICY IF EXISTS hx_module_media_storage_update_admin ON storage.objects;
DROP POLICY IF EXISTS hx_module_media_storage_delete_admin ON storage.objects;

DO $$
DECLARE t text;
BEGIN
 IF to_regclass('public.hx_module_sections') IS NOT NULL THEN
  FOREACH t IN ARRAY ARRAY['hx_module_sections','hx_module_kpis','hx_module_media','hx_module_faqs','hx_module_charts'] LOOP
   EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_public_read',t);
   EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_admin_read',t);
   EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_insert',t);
   EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_update',t);
   EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_delete',t);
  END LOOP;
 END IF;
END $$;

-- Storage objects and the bucket are intentionally retained to avoid deleting files
-- if this bucket pre-existed or contains user-uploaded assets. Clean them up manually
-- only after ownership and backup have been verified.

DROP TABLE IF EXISTS public.hx_module_page_revisions;
DROP TABLE IF EXISTS public.hx_module_charts;
DROP TABLE IF EXISTS public.hx_module_faqs;
DROP TABLE IF EXISTS public.hx_module_media;
DROP TABLE IF EXISTS public.hx_module_kpis;
DROP TABLE IF EXISTS public.hx_module_sections;
DROP TABLE IF EXISTS public.hx_module_pages;

COMMIT;
NOTIFY pgrst,'reload schema';

-- The empty hx-module-media bucket is deliberately retained. Inspect its ownership,
-- then remove it manually from Supabase Storage only if it was created solely by V2.4.16.
