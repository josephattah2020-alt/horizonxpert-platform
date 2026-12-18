# HORIZONXPERT V2.4.12 — Public Search

## Objective
Add a usable public search experience to the corporate website without changing the Supabase schema, authentication model, integration credentials or deployment configuration.

## Delivered
- Search control in the public website header on desktop and mobile.
- Prominent search field on the public homepage hero.
- Dedicated `/search?q=...` results page.
- Search across published group pages, the six strategic poles and their specialties, public solutions and partner pages, contact information, NENYO and EQUIPMALL.
- Accent-insensitive, case-insensitive and multi-token matching with title/keyword/description relevance weighting.
- Category filters and popular search suggestions.
- Search interface copy for all ten currently supported public locales: French, English, Spanish, Portuguese, Chinese, Hindi, Arabic, Japanese, Russian and Hebrew.
- Responsive styling and accessible search labels.
- Search-result URLs are marked `noindex, nofollow` to avoid indexing query pages.

## Scope boundary
This release searches the public content currently present in the frontend source. It does not search product inventory, supplier records, private user accounts, CRM records, live project data or documents in Supabase. Those data sources are not represented as publicly searchable catalogues in the current implementation. They can be added when the corresponding modules, publication rules and access controls are operational.

## Safety and compatibility
- No Supabase migration or SQL was added.
- No database records or RLS policies were changed.
- No OAuth or integration secret is read by the public search.
- The search index is built only from public frontend translations and the six published strategic-pole records.
- Existing public routes and admin routes remain separate.

## Verification
Run:

```bash
npm run test:static
npm run build
```

Then test locally:
1. Open the public homepage and submit a search from the hero field.
2. Open the search icon in the public header on desktop and mobile widths.
3. Search `agriculture`, `équipements`, `procurement`, `EQUIPMALL` and `NENYO`.
4. Check result filters, no-result state, and language switching.
5. Confirm `/admin` still opens the private administration and is not included in public results.

## Release status
Source patch only. No Supabase SQL, Edge Function deployment or Netlify deployment is included. Production release requires the owner's local build and functional acceptance test first.
