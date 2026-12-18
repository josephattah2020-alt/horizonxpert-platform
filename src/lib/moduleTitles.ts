export const modulePublicTitles: Record<string,{fr:string;en:string}> = {
  corporate: {fr:'Gouvernance institutionnelle & stratégie de groupe',en:'Institutional governance & group strategy'},
  cms_media_center: {fr:'Communication institutionnelle, contenus & médias',en:'Institutional communications, content & media'},
  ecosystem_hub: {fr:'Architecture & gouvernance des écosystèmes',en:'Ecosystem architecture & governance'},
  identity_organizations: {fr:'Identités, organisations & habilitations',en:'Identity, organizations & access'},
  control_center: {fr:'Administration centrale, sécurité & contrôle interne',en:'Central administration, security & internal control'},
  group_crm: {fr:'Développement commercial & gestion des relations',en:'Business development & relationship management'},
  requests_service_desk: {fr:'Gestion des demandes, consultations & services',en:'Requests, consultations & service management'},
  partner_expert_network: {fr:'Réseau de partenaires, fournisseurs & experts',en:'Partner, supplier & expert network'},
  horizonxpert_projects: {fr:'Portefeuille de projets, études & exécution',en:'Project portfolio, studies & delivery'},
  horizonxpert_invest: {fr:'Relations investisseurs & ingénierie financière',en:'Investor relations & financial structuring'},
  procurement_sourcing: {fr:'Achats stratégiques, sourcing & approvisionnement',en:'Strategic procurement, sourcing & supply'},
  operations_assets: {fr:'Opérations, logistique & gestion des actifs',en:'Operations, logistics & asset management'},
  finance_bi: {fr:'Finance, contrôle de gestion & intelligence décisionnelle',en:'Finance, management control & business intelligence'},
  media_growth_ads: {fr:'Communication, marketing & développement commercial',en:'Communications, marketing & business growth'},
  ai_intelligence: {fr:'Intelligence artificielle, veille & aide à la décision',en:'Artificial intelligence, intelligence & decision support'},
  innovation_academy: {fr:'Innovation, formation & développement des compétences',en:'Innovation, training & skills development'},
  funding_impact: {fr:'Financement de projets, subventions & impact',en:'Project funding, grants & impact'},
  api_integrations: {fr:'Intégrations technologiques, API & interopérabilité',en:'Technology integrations, APIs & interoperability'},
  commercial_distribution_networks: {fr:'Distribution, représentation & réseaux commerciaux',en:'Distribution, representation & commercial networks'}
};

export function getModulePublicTitle(code:string, locale:string, fallback='') {
  return modulePublicTitles[code]?.[locale==='fr'?'fr':'en'] || fallback || code;
}
