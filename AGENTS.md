# HORIZONXPERT project guidance

## Product and architecture

HORIZONXPERT is a bilingual corporate platform and central digital ecosystem. The approved strategic structure contains six poles (P1–P6), a progressive registry of modules, and an initial priority portfolio centred on NENYO and EQUIPMALL. R3 Crowdfunding is integrated into the roadmap, but no contribution collection, investment subscription, payment processing or securities offer may be enabled until legal, regulatory, provider and operational approvals are documented.

The frontend is React 19 + TypeScript + Vite, deployed as a static application on Netlify. Supabase is the authentication and PostgreSQL data platform for the central administration and approved business modules. Netlify Forms remains the public contact-form channel. Do not connect to or alter the separate EQUIPMALL production Supabase project.

## Security rules

- The browser may use only the Supabase project URL and public anon/publishable key. Never expose `service_role`, secret keys, database passwords or private credentials in source code, `VITE_` variables, archives or client logs.
- Every private table must have explicit grants and Row Level Security policies. Frontend role checks are for usability only; database policies are the actual authorization boundary.
- Administrative and financial changes must be auditable. Avoid copying confidential document contents or financial amounts into general audit logs.
- Do not publish project records publicly by changing a visibility field alone. A separately reviewed public publishing workflow is required.
- Do not activate payment, crowdfunding collection, investment subscription or custody features as part of ordinary UI work.

## Engineering standards

- Use functional React components and strict TypeScript.
- Keep visitor-facing content in French and English at minimum; existing admin translations support ten locales.
- Preserve keyboard access, visible focus, semantic HTML, responsive mobile layouts and reduced-motion support.
- Keep Supabase schema changes in ordered, additive, idempotent migrations under `supabase/migrations/`. Include preflight checks, RLS, grants, audit behaviour and a verification query where appropriate.
- Never claim a build, migration, deployment or live database test succeeded unless its output has been observed.
- Do not alter the separate EQUIPMALL application or its database.
- Netlify deploys `dist` using `npm run build`; preserve SPA fallback and security headers.
