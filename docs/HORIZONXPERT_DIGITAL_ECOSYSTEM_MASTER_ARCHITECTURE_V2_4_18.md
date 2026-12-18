# HORIZONXPERT — Digital Ecosystem Master Architecture
## V2.4.18 · Architecture and portal foundation

### 1. Business identity and positioning

HORIZONXPERT is a multisector commerce and services business registered in Togo in 2025. Its business scope includes trading, sourcing, procurement, distribution, commercial representation, professional services and the progressive development of digital platforms. The digital platform is an operating and growth infrastructure for the business; it does not replace the underlying commercial activities.

The public website must communicate both dimensions: (1) the company’s commercial and service activities and (2) its portfolio of independent digital ecosystems, projects and platform capabilities.

### 2. Architecture principles

1. **Central discovery, independent operations.** The HORIZONXPERT portal provides a consistent entry point and directory. It does not automatically merge the identity, administration, databases, infrastructure, finances or operating responsibilities of independent ecosystems.
2. **Shared services only when justified.** Identity federation, API gateway, search, notifications, media, analytics and other services may be shared when security, ownership, consent and technical dependencies are validated.
3. **API-first and modular.** New products should be added as independently deployable applications or services, not as hard-coded branches of one monolithic website.
4. **Truthful public status.** A published page or a registered module is not proof of an operational service, a completed project, a signed partnership or commercial availability.
5. **Evidence-led reporting.** Partners, client references, financial indicators, delivery metrics and impact results are published only when supported by verifiable records and an accountable source.
6. **Preserve current controls.** Existing RBAC, RLS, audit logs, project data, integrations, module states and dependencies must be preserved. No visual change may bypass a permission or operational dependency.

### 3. Current ecosystem directory

The public directory in V2.4.18 is intentionally limited to three established entries:

| Entry | Public status | Boundary |
|---|---|---|
| HORIZONXPERT | Institutional portal | Central company portal and group discovery layer |
| EQUIPMALL | Digital ecosystem in development | Independent identity, administration, infrastructure and financial management |
| NENYO | Dossier under structuring | Separate project; own identity, administration and finances to remain independent |

The public directory is source-controlled in `src/lib/ecosystems.ts` for this release. It is **not yet dynamically administered from Supabase**. The existing `hx_ecosystems` table is protected for authenticated administrators and is not publicly readable under the current policies. Do not weaken those policies to make the public directory work. A future public registry requires a separate schema and explicit public-read/admin-write RLS design, preceded by a read-only audit of the live database.

### 4. Five architectural layers

- **Layer A — Central portal:** institutional website, ecosystem directory, business divisions, public search, 19-module catalogue and investor/partner entry points.
- **Layer B — Central governance:** Control Center, users, roles, scopes, audit, project oversight, module registry and editorial CMS.
- **Layer C — Shared platform services:** optional identity federation, API gateway, media, search, notifications, analytics and integration runtime.
- **Layer D — Independent ecosystems:** EQUIPMALL, NENYO and future separately approved platforms. Each has its own product scope, operating model and infrastructure boundary.
- **Layer E — Commercial operations:** trading, sourcing, procurement, distribution, representation, installation, maintenance and professional services across the six strategic divisions.

### 5. The 19 modules

The 19 modules remain the central functional and governance architecture. They are not 19 independent websites. They organize capabilities such as governance, CMS, ecosystem management, identity, administration, CRM, service desk, partner network, projects, investment, sourcing, operations, finance, media, AI, academy, funding, integrations and commercial distribution.

The public catalogue may describe each module’s scope and preparation pathway. It must not imply that all modules are fully deployed or that the company has commenced every commercial activity.

### 6. V2.4.18 implementation scope

Implemented in this release:
- A dedicated `/ecosystems` directory page.
- A reusable directory-card component for the central portal, EQUIPMALL and NENYO.
- A revised homepage hierarchy emphasizing multisector commerce and services.
- A visible link to the 19 functional modules.
- A shorter founder message moved from the homepage to the company page.
- Primary navigation and public search updated to expose the ecosystem directory.
- Responsive layouts using the approved HorizonXpert navy, blue and orange palette.

Not implemented or not claimed in this release:
- A public Supabase ecosystem registry.
- SSO or a universal HorizonXpert identity across independent platforms.
- A production API gateway or developer portal.
- A live advertising network, partner-logo carousel or verified partner directory.
- Live financial, operational or impact dashboards.
- Any new operational activation of the 19 modules.

### 7. Future architecture sequence

1. Complete the V2.4.18 local acceptance and restore the verified Supabase frontend configuration.
2. Perform a read-only audit of `hx_ecosystems`, public CMS policies, current grants, RLS and migration history.
3. Design a separate public digital-properties registry with explicit visibility, ownership, domain, status, locale, ordering and public metadata fields.
4. Add controlled administration for the public registry without changing existing ecosystem ownership or financial boundaries.
5. Add independent domain/subdomain mapping and application catalogue metadata.
6. Design identity federation and API contracts only after security and ownership review.
7. Add partner showcases, announcements and advertising inventory only when real approved logos, agreements and campaign assets exist.

### 8. Release gate

A release is not production-ready until static regression tests, full TypeScript/Vite build, mobile and desktop functional tests, Supabase connection checks, CMS persistence, public publication, RBAC/RLS tests and a rollback review have all passed. Netlify publication requires explicit owner acceptance.
