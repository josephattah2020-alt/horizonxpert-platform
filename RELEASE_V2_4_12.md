# HORIZONXPERT V2.4.12 — Release candidate

**Focus:** public website search.

V2.4.12 adds a public search experience to the existing V2.4.11 application. It is an additive frontend change; it does not alter Supabase migrations, database permissions, provider credentials or deployment settings.

The search currently covers the public corporate website content, six strategic poles, their published specialties, group pages, contact information, NENYO and EQUIPMALL. Product and supplier catalogues, CRM records, private accounts and live project records are intentionally excluded until their modules are implemented and approved for public exposure.

Validation commands:

```bash
npm run test:static
npm run build
```

Do not deploy until both commands pass and the local public search is functionally checked on desktop and mobile.
