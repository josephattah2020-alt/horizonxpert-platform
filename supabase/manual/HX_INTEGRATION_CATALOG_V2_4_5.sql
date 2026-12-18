-- HORIZONXPERT ADMIN V2.4.5 — Advanced Integration & Automation Hub
-- Additive and re-runnable. Catalog metadata only; no provider is connected by this migration.
-- Run only in the dedicated HORIZONXPERT Supabase project (never EQUIPMALL).

begin;

do $preflight$
begin
  if to_regclass('public.hx_integrations') is null
     or to_regclass('public.hx_integration_events') is null then
    raise exception 'HORIZONXPERT V2.4.4 Integration Hub is missing. Apply and verify V2.4.4 first.';
  end if;
  if to_regprocedure('public.hx_has_permission(text,text,text)') is null then
    raise exception 'HORIZONXPERT RBAC permission function is missing.';
  end if;
end;
$preflight$;

-- Extend the provider allow-list without changing existing integration records.
alter table public.hx_integrations
  drop constraint if exists hx_integrations_provider_code_check;

alter table public.hx_integrations
  add constraint hx_integrations_provider_code_check
  check (provider_code in (
    'google_business_profile','google_analytics','google_search_console','google_tag_manager','google_ads','google_maps',
    'whatsapp_business','meta_graph','meta_ads','tiktok_business','youtube_data',
    'woocommerce','cinetpay','fedapay','paypal',
    'google_workspace','microsoft_365','canva','docusign','resend',
    'openai','google_gemini',
    'cloudflare','sentry','mapbox','looker_studio','power_bi',
    'odoo','sage','other_api'
  ));

create table if not exists public.hx_integration_catalog (
  code text primary key check (code ~ '^[a-z0-9_]{2,64}$'),
  display_name text not null check (char_length(btrim(display_name)) between 2 and 120),
  category text not null check (char_length(btrim(category)) between 2 and 80),
  description_fr text not null check (char_length(description_fr) between 10 and 500),
  description_en text not null check (char_length(description_en) between 10 and 500),
  auth_method text not null check (auth_method in (
    'oauth2','api_key','merchant_api','service_account','signed_webhook','oauth2_or_api_key','custom'
  )),
  documentation_url text check (documentation_url is null or documentation_url ~ '^https://[^/?#]+'),
  requires_url boolean not null default false,
  provider_prerequisite text not null default 'account_required'
    check (provider_prerequisite in ('account_required','approval_required','account_and_approval','custom')),
  setup_note_fr text not null check (char_length(setup_note_fr) between 10 and 500),
  setup_note_en text not null check (char_length(setup_note_en) between 10 and 500),
  sort_order integer not null default 100,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists hx_integration_catalog_category_sort_idx
  on public.hx_integration_catalog(category,sort_order)
  where is_active = true;

alter table public.hx_integration_catalog enable row level security;
revoke all on public.hx_integration_catalog from anon,authenticated;
grant select on public.hx_integration_catalog to authenticated;

drop policy if exists hx_integration_catalog_read on public.hx_integration_catalog;
create policy hx_integration_catalog_read on public.hx_integration_catalog
for select to authenticated
using (
  public.hx_has_permission('integrations.read','global','')
  or public.hx_has_permission('integrations.manage','global','')
);

insert into public.hx_integration_catalog (
  code,display_name,category,description_fr,description_en,auth_method,documentation_url,
  requires_url,provider_prerequisite,setup_note_fr,setup_note_en,sort_order,is_active
) values
('google_business_profile','Google Business Profile','Google & visibilité','Fiches établissements, avis, informations locales et performances disponibles.','Business listings, reviews, local information and available performance data.','oauth2','https://developers.google.com/my-business',false,'account_and_approval','Compte Google, établissement vérifié et accès API approuvé selon les conditions Google.','Google account, verified business listing and API access approval where required.',10,true),
('google_analytics','Google Analytics 4','Google & visibilité','Trafic, audiences, événements et conversions des sites autorisés.','Traffic, audiences, events and conversions for authorized websites.','oauth2','https://developers.google.com/analytics',false,'account_required','Propriété GA4 et autorisation de lecture accordée au compte technique.','GA4 property and read access granted to the integration identity.',20,true),
('google_search_console','Google Search Console','Google & visibilité','Indexation, requêtes de recherche, couverture et performances SEO.','Indexing, search queries, coverage and SEO performance.','oauth2','https://developers.google.com/webmaster-tools',false,'account_required','Propriété de domaine ou préfixe d’URL vérifiée dans Search Console.','Verified domain or URL-prefix property in Search Console.',30,true),
('google_tag_manager','Google Tag Manager','Google & visibilité','Gestion centralisée des balises de mesure et de marketing.','Central management of analytics and marketing tags.','oauth2','https://developers.google.com/tag-platform/tag-manager',false,'account_required','Conteneur GTM existant et autorisations adaptées.','Existing GTM container and appropriate permissions.',40,true),
('google_ads','Google Ads','Google & visibilité','Campagnes, budgets, conversions et performances publicitaires.','Campaigns, budgets, conversions and advertising performance.','oauth2','https://developers.google.com/google-ads/api',false,'account_and_approval','Compte Ads, compte administrateur si nécessaire et jeton développeur approuvé.','Ads account, manager account if needed, and approved developer token.',50,true),
('google_maps','Google Maps Platform','Google & visibilité','Adresses, lieux, géocodage, itinéraires et calculs géographiques.','Addresses, places, geocoding, routes and geographic calculations.','api_key','https://developers.google.com/maps',false,'account_required','Projet Google Cloud, facturation et restrictions de clé API.','Google Cloud project, billing and API-key restrictions.',60,true),
('whatsapp_business','WhatsApp Business Platform','Réseaux sociaux & communication','Notifications, conversations et service client via les API autorisées.','Notifications, conversations and customer service through approved APIs.','oauth2','https://developers.facebook.com/docs/whatsapp/',false,'account_and_approval','Compte Meta Business, numéro éligible, application et permissions approuvées.','Meta Business account, eligible phone number, app and approved permissions.',70,true),
('meta_graph','Meta Graph API','Réseaux sociaux & communication','Accès autorisé aux pages, comptes professionnels et données Meta.','Authorized access to Meta pages, business accounts and data.','oauth2','https://developers.facebook.com/docs/graph-api/',false,'account_and_approval','Application Meta, rôles, permissions et éventuelle revue d’application.','Meta app, roles, permissions and app review where required.',80,true),
('meta_ads','Meta Marketing API','Réseaux sociaux & communication','Campagnes Facebook et Instagram, dépenses et résultats publicitaires.','Facebook and Instagram campaigns, spend and advertising results.','oauth2','https://developers.facebook.com/docs/marketing-apis/',false,'account_and_approval','Compte publicitaire, application Meta et accès Marketing API approuvé.','Ad account, Meta app and approved Marketing API access.',90,true),
('tiktok_business','TikTok for Business','Réseaux sociaux & communication','Publicité, campagnes et statistiques selon les accès TikTok accordés.','Advertising, campaigns and analytics within granted TikTok access.','oauth2','https://business-api.tiktok.com/portal/docs',false,'account_and_approval','Compte Business, application développeur et autorisations TikTok.','Business account, developer app and TikTok permissions.',100,true),
('youtube_data','YouTube Data API','Réseaux sociaux & communication','Chaînes, vidéos, métadonnées et données publiques accessibles.','Channels, videos, metadata and accessible public data.','oauth2','https://developers.google.com/youtube/v3',false,'account_required','Projet Google Cloud, API activée et consentement OAuth si nécessaire.','Google Cloud project, enabled API and OAuth consent where needed.',110,true),
('woocommerce','WooCommerce','Commerce & paiements','Catalogue, commandes et stocks des boutiques autorisées.','Catalogues, orders and stock from authorized stores.','api_key','https://woocommerce.github.io/woocommerce-rest-api-docs/',true,'account_required','URL HTTPS de la boutique et clés REST à configurer exclusivement côté serveur.','Store HTTPS URL and REST keys configured exclusively server-side.',120,true),
('cinetpay','CinetPay','Commerce & paiements','Préparation du suivi de paiements Mobile Money et cartes selon le contrat marchand.','Preparation for Mobile Money and card payment tracking subject to merchant agreement.','merchant_api','https://docs.cinetpay.com/',false,'account_required','Compte marchand validé, pays et moyens de paiement autorisés, clés serveur et webhooks.','Approved merchant account, eligible countries and payment methods, server keys and webhooks.',130,true),
('fedapay','FedaPay','Commerce & paiements','Préparation des paiements et notifications marchandes selon l’éligibilité.','Preparation for merchant payments and notifications subject to eligibility.','merchant_api','https://docs.fedapay.com/',false,'account_required','Compte marchand, vérification KYC, moyens de paiement et webhooks.','Merchant account, KYC verification, payment methods and webhooks.',140,true),
('paypal','PayPal','Commerce & paiements','Paiements internationaux sous réserve de disponibilité et d’éligibilité du compte.','International payments subject to account availability and eligibility.','oauth2','https://developer.paypal.com/docs/',false,'account_required','Compte Business éligible, application développeur et validation des capacités marchandes.','Eligible Business account, developer app and merchant capability approval.',150,true),
('google_workspace','Google Workspace','Productivité & documents','Gmail, Drive, Calendar et services documentaires autorisés.','Gmail, Drive, Calendar and authorized document services.','oauth2','https://developers.google.com/workspace',false,'account_required','Domaine Workspace, consentement OAuth et délégation éventuelle de domaine.','Workspace domain, OAuth consent and domain-wide delegation if needed.',160,true),
('microsoft_365','Microsoft 365 / Graph','Productivité & documents','Outlook, OneDrive, SharePoint, Teams et documents autorisés.','Outlook, OneDrive, SharePoint, Teams and authorized documents.','oauth2','https://learn.microsoft.com/graph/',false,'account_required','Tenant Microsoft, application Entra ID et permissions Graph approuvées.','Microsoft tenant, Entra ID app and approved Graph permissions.',170,true),
('canva','Canva','Productivité & documents','Création et gestion de supports visuels via les fonctionnalités API disponibles.','Creation and management of visual assets through available API features.','oauth2','https://www.canva.dev/docs/',false,'account_and_approval','Compte Canva, application développeur et accès aux produits API requis.','Canva account, developer app and required API product access.',180,true),
('docusign','DocuSign','Productivité & documents','Préparation de circuits de signature électronique et suivi des enveloppes.','Preparation of e-signature workflows and envelope tracking.','oauth2','https://developers.docusign.com/',false,'account_required','Compte développeur ou Business, application OAuth et règles de signature validées.','Developer or Business account, OAuth app and approved signature rules.',190,true),
('resend','Resend — e-mails transactionnels','Productivité & documents','Envoi d’e-mails transactionnels et suivi technique des événements.','Transactional email delivery and technical event tracking.','api_key','https://resend.com/docs',false,'account_required','Domaine expéditeur vérifié, politique SPF/DKIM et clé serveur.','Verified sending domain, SPF/DKIM policy and server-side key.',200,true),
('openai','OpenAI API','IA & automatisation','Assistants, extraction, synthèse et automatisations IA contrôlées.','Assistants, extraction, summarization and governed AI automation.','api_key','https://platform.openai.com/docs/',false,'account_required','Projet API, facturation et clé serveur conservée hors du navigateur.','API project, billing and server-side key kept out of the browser.',210,true),
('google_gemini','Google Gemini API','IA & automatisation','Modèles multimodaux et fonctions IA selon les quotas et conditions Google.','Multimodal models and AI features subject to Google quotas and terms.','api_key','https://ai.google.dev/gemini-api/docs',false,'account_required','Projet Google AI, quotas, conditions d’utilisation et clé serveur.','Google AI project, quotas, terms of use and server-side key.',220,true),
('cloudflare','Cloudflare','Infrastructure & sécurité','DNS, protection, gestion des accès et services edge autorisés.','DNS, protection, access management and authorized edge services.','api_key','https://developers.cloudflare.com/api/',false,'account_required','Compte Cloudflare et jeton à portée minimale, configuré côté serveur.','Cloudflare account and least-privilege token configured server-side.',230,true),
('sentry','Sentry','Infrastructure & sécurité','Suivi des erreurs applicatives, performances et incidents.','Application errors, performance monitoring and incidents.','api_key','https://docs.sentry.io/',false,'account_required','Organisation et projet Sentry, DSN public si nécessaire et jeton serveur séparé.','Sentry organization and project, public DSN if needed and separate server token.',240,true),
('mapbox','Mapbox','Infrastructure & sécurité','Cartographie, géocodage et calculs d’itinéraires selon les quotas.','Maps, geocoding and routing subject to quotas.','api_key','https://docs.mapbox.com/',false,'account_required','Compte Mapbox, jetons à portée limitée et règles de facturation.','Mapbox account, scoped tokens and billing rules.',250,true),
('looker_studio','Looker Studio','Données & BI','Visualisation des indicateurs consolidés et rapports de direction.','Visualization of consolidated indicators and management reports.','oauth2','https://developers.google.com/looker-studio',false,'account_required','Sources de données autorisées, partage contrôlé et règles de confidentialité.','Authorized data sources, controlled sharing and privacy rules.',260,true),
('power_bi','Microsoft Power BI','Données & BI','Tableaux de bord, modèles de données et rapports analytiques.','Dashboards, data models and analytical reports.','oauth2','https://learn.microsoft.com/power-bi/developer/',false,'account_required','Tenant, capacité/licence adaptée et permissions Power BI REST API.','Tenant, suitable capacity/license and Power BI REST API permissions.',270,true),
('odoo','Odoo','ERP & API partenaires','Interopérabilité ERP : ventes, achats, inventaire et comptabilité selon modules.','ERP interoperability: sales, purchasing, inventory and accounting by module.','api_key','https://www.odoo.com/documentation',true,'account_required','URL de l’instance, version Odoo, modules installés et compte technique limité.','Instance URL, Odoo version, installed modules and restricted technical account.',280,true),
('sage','Sage','ERP & API partenaires','Interopérabilité comptable et financière selon produit Sage et pays.','Accounting and finance interoperability depending on Sage product and country.','oauth2','https://developer.sage.com/',false,'account_and_approval','Produit Sage, pays, contrat API et permissions disponibles à confirmer.','Sage product, country, API agreement and available permissions to confirm.',290,true),
('other_api','API partenaire personnalisée','ERP & API partenaires','Référencement contrôlé d’un autre fournisseur ou service approuvé.','Controlled registration of another approved provider or service.','custom',null,true,'custom','Documentation technique, propriétaire, base légale, sécurité et contrat à examiner.','Technical documentation, owner, legal basis, security and contract to review.',300,true)
on conflict (code) do update set
  display_name=excluded.display_name,
  category=excluded.category,
  description_fr=excluded.description_fr,
  description_en=excluded.description_en,
  auth_method=excluded.auth_method,
  documentation_url=excluded.documentation_url,
  requires_url=excluded.requires_url,
  provider_prerequisite=excluded.provider_prerequisite,
  setup_note_fr=excluded.setup_note_fr,
  setup_note_en=excluded.setup_note_en,
  sort_order=excluded.sort_order,
  is_active=excluded.is_active,
  updated_at=now();

comment on table public.hx_integration_catalog is
  'HORIZONXPERT provider catalogue. Public metadata for authorized administrators only; no credentials or live connection state.';

commit;

-- Verification: 30 active catalogue entries, RLS enabled and one authenticated read policy.
select count(*) as active_catalogue_entries
from public.hx_integration_catalog
where is_active=true;

select code,display_name,category,auth_method,provider_prerequisite,requires_url
from public.hx_integration_catalog
where is_active=true
order by sort_order,display_name;

select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c
join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname='hx_integration_catalog';

select policyname,cmd,roles
from pg_policies
where schemaname='public' and tablename='hx_integration_catalog'
order by policyname;
