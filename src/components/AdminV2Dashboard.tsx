import {useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
import {
  Activity,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  Database,
  Globe2,
  MapPin,
  Building2,
  Bot,
  Languages,
  Plug,
  ShoppingCart,
  Wallet,
  Megaphone,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type {AdminRole} from '../lib/adminTranslations';

type DashboardTab = 'users'|'audit'|'ecosystems'|'modules'|'projects'|'security'|'integrations';
type DashboardSection = 'workspace'|'metrics'|'work'|'shortcuts'|'account';

const DEFAULT_VISIBLE_SECTIONS:DashboardSection[] = ['workspace','metrics','work','shortcuts','account'];

function normalizeVisibleSections(value:unknown):DashboardSection[] {
  if (!Array.isArray(value)) return [...DEFAULT_VISIBLE_SECTIONS];
  const allowed:DashboardSection[] = ['workspace','metrics','work','shortcuts','account'];
  const normalized = value.filter((item):item is DashboardSection =>
    typeof item === 'string' && allowed.includes(item as DashboardSection)
  );
  return normalized.length ? [...new Set(normalized)] : [...DEFAULT_VISIBLE_SECTIONS];
}

type Props = {
  userId:string;
  fullName:string;
  email:string;
  avatarUrl:string|null;
  role:AdminRole;
  roles:AdminRole[];
  roleLabel:string;
  locale:string;
  createdAt:string;
  poles:number|null;
  modules:number|null;
  auditCount:number;
  recentAudit:{id:number;action:string;entity_type:string;created_at:string}[];
  canReadDirectory:boolean;
  canReadAudit:boolean;
  canReadProjects:boolean;
  canReadModules:boolean;
  canReadEcosystems:boolean;
  canReadSecurity:boolean;
  canReadIntegrations:boolean;
  onNavigate:(tab:DashboardTab)=>void;
};

type DemoCard = {icon:LucideIcon;label:string;value:string;detail:string};

type RoleView = {
  titleFr:string;titleEn:string;descriptionFr:string;descriptionEn:string;
  metrics:DemoCard[];workTitleFr:string;workTitleEn:string;
  workItems:{titleFr:string;titleEn:string;detailFr:string;detailEn:string;statusFr:string;statusEn:string}[];
};

type WorkspaceModule = {
  id:string;titleFr:string;titleEn:string;detailFr:string;detailEn:string;
  status:'active'|'development'|'planned';icon:LucideIcon;tab?:DashboardTab;
};

const roleWorkspaceModules:Record<AdminRole,WorkspaceModule[]> = {
  super_admin:[
    {id:'projects',titleFr:'Projets & livraison',titleEn:'Projects & delivery',detailFr:'Portefeuille, jalons, risques et livrables.',detailEn:'Portfolio, milestones, risks and deliverables.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'modules',titleFr:'Registre des modules',titleEn:'Module registry',detailFr:'État, dépendances et activation contrôlée.',detailEn:'Status, dependencies and controlled activation.',status:'active',icon:Workflow,tab:'modules'},
    {id:'ecosystems',titleFr:'Écosystèmes',titleEn:'Ecosystems',detailFr:'Plateformes, domaines et propriétaires.',detailEn:'Platforms, domains and owners.',status:'active',icon:Network,tab:'ecosystems'},
    {id:'users',titleFr:'Utilisateurs & rôles',titleEn:'Users & roles',detailFr:'Comptes, profils et attribution des accès.',detailEn:'Accounts, profiles and access assignment.',status:'active',icon:Users,tab:'users'},
    {id:'audit',titleFr:'Journal d’audit',titleEn:'Audit log',detailFr:'Traçabilité des opérations administratives.',detailEn:'Traceability of administrative operations.',status:'active',icon:Activity,tab:'audit'},
    {id:'security',titleFr:'Sécurité & protection',titleEn:'Security & protection',detailFr:'CAPTCHA, MFA, sessions et contrôles d’accès.',detailEn:'CAPTCHA, MFA, sessions and access controls.',status:'active',icon:ShieldCheck,tab:'security'},
    {id:'integrations',titleFr:'Centre d’intégrations',titleEn:'Integration Hub',detailFr:'Registre des connecteurs et contrôle des accès API.',detailEn:'Connector registry and API access control.',status:'active',icon:Plug,tab:'integrations'},
    {id:'commerce',titleFr:'Commerce & EQUIPMALL',titleEn:'Commerce & EQUIPMALL',detailFr:'Marketplace EQUIPMALL, catalogue public et régie média.',detailEn:'EQUIPMALL marketplace, public catalog and ad network.',status:'active',icon:ShoppingCart,tab:'ecosystems'},
    {id:'crm',titleFr:'CRM & Relations',titleEn:'CRM & Relations',detailFr:'Utilisateurs, partenaires, demandes commerciales et abonnés.',detailEn:'Users, partners, commercial requests and subscribers.',status:'active',icon:Building2,tab:'users'},
    {id:'finance',titleFr:'Crowdfunding & Projets',titleEn:'Crowdfunding & Projects',detailFr:'Campagnes participatives, paliers et paiements CinetPay / FedaPay.',detailEn:'Crowdfunding campaigns, tiers and CinetPay / FedaPay gateways.',status:'active',icon:CircleDollarSign,tab:'projects'},
    {id:'automation',titleFr:'Concierge IA & Gateway',titleEn:'AI Concierge & Gateway',detailFr:'Assistant IA, générateur social et Edge Functions Supabase.',detailEn:'AI assistant, social generator and Supabase Edge Functions.',status:'active',icon:Bot,tab:'integrations'},
  ],
  admin_general:[
    {id:'projects',titleFr:'Projets & livraison',titleEn:'Projects & delivery',detailFr:'Avancement, jalons, risques et arbitrages.',detailEn:'Progress, milestones, risks and decisions.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'modules',titleFr:'Registre des modules',titleEn:'Module registry',detailFr:'Suivi des capacités et dépendances.',detailEn:'Track capabilities and dependencies.',status:'active',icon:Workflow,tab:'modules'},
    {id:'ecosystems',titleFr:'Écosystèmes',titleEn:'Ecosystems',detailFr:'Vue consolidée des plateformes.',detailEn:'Consolidated platform overview.',status:'active',icon:Network,tab:'ecosystems'},
    {id:'audit',titleFr:'Contrôle & audit',titleEn:'Controls & audit',detailFr:'Consultation des événements autorisés.',detailEn:'Review authorized events.',status:'active',icon:Activity,tab:'audit'},
    {id:'crm',titleFr:'CRM Groupe',titleEn:'Group CRM',detailFr:'Relations et coordination des parties prenantes.',detailEn:'Stakeholder relationships and coordination.',status:'planned',icon:Building2},
    {id:'finance',titleFr:'Finance & BI',titleEn:'Finance & BI',detailFr:'Pilotage consolidé et reporting.',detailEn:'Consolidated management and reporting.',status:'planned',icon:CircleDollarSign},
  ],
  admin_continental:[
    {id:'projects',titleFr:'Portefeuille continental',titleEn:'Continental portfolio',detailFr:'Projets et jalons des territoires relevant du périmètre attribué.',detailEn:'Projects and milestones within the assigned continental scope.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'ecosystems',titleFr:'Écosystèmes autorisés',titleEn:'Authorized ecosystems',detailFr:'Suivi des plateformes dans le périmètre autorisé.',detailEn:'Monitor platforms within the authorized scope.',status:'active',icon:Network,tab:'ecosystems'},
    {id:'modules',titleFr:'Registre des modules',titleEn:'Module registry',detailFr:'Consultation selon les permissions attribuées.',detailEn:'Read access according to assigned permissions.',status:'active',icon:Workflow,tab:'modules'},
    {id:'audit',titleFr:'Contrôle & audit',titleEn:'Controls & audit',detailFr:'Événements visibles dans le périmètre autorisé.',detailEn:'Events visible within the authorized scope.',status:'active',icon:Activity,tab:'audit'},
  ],
  admin_national:[
    {id:'projects',titleFr:'Portefeuille national',titleEn:'National portfolio',detailFr:'Projets, jalons et priorités du pays attribué.',detailEn:'Projects, milestones and priorities for the assigned country.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'ecosystems',titleFr:'Écosystèmes autorisés',titleEn:'Authorized ecosystems',detailFr:'Suivi des plateformes dans le périmètre national autorisé.',detailEn:'Monitor platforms within the authorized national scope.',status:'active',icon:Network,tab:'ecosystems'},
    {id:'modules',titleFr:'Registre des modules',titleEn:'Module registry',detailFr:'Consultation selon les permissions attribuées.',detailEn:'Read access according to assigned permissions.',status:'active',icon:Workflow,tab:'modules'},
    {id:'audit',titleFr:'Contrôle & audit',titleEn:'Controls & audit',detailFr:'Événements visibles dans le périmètre autorisé.',detailEn:'Events visible within the authorized scope.',status:'active',icon:Activity,tab:'audit'},
  ],
  admin_regional:[
    {id:'projects',titleFr:'Portefeuille régional',titleEn:'Regional portfolio',detailFr:'Initiatives, projets et jalons de la région attribuée.',detailEn:'Initiatives, projects and milestones in the assigned region.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'ecosystems',titleFr:'Écosystèmes autorisés',titleEn:'Authorized ecosystems',detailFr:'Suivi des plateformes dans le périmètre régional autorisé.',detailEn:'Monitor platforms within the authorized regional scope.',status:'active',icon:Network,tab:'ecosystems'},
    {id:'modules',titleFr:'Registre des modules',titleEn:'Module registry',detailFr:'Consultation selon les permissions attribuées.',detailEn:'Read access according to assigned permissions.',status:'active',icon:Workflow,tab:'modules'},
    {id:'audit',titleFr:'Contrôle & audit',titleEn:'Controls & audit',detailFr:'Événements visibles dans le périmètre autorisé.',detailEn:'Events visible within the authorized scope.',status:'active',icon:Activity,tab:'audit'},
  ],
  admin_finance:[
    {id:'projects',titleFr:'Projets & budgets',titleEn:'Projects & budgets',detailFr:'Consultation des dossiers et de leurs données financières.',detailEn:'Review projects and their financial data.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'finance',titleFr:'Finance & BI',titleEn:'Finance & BI',detailFr:'Budgets, engagements, trésorerie et rapprochements.',detailEn:'Budgets, commitments, cash and reconciliation.',status:'development',icon:CircleDollarSign},
    {id:'investors',titleFr:'Capital & investisseurs',titleEn:'Capital & investors',detailFr:'Dossiers financiers et relations investisseurs.',detailEn:'Financial dossiers and investor relations.',status:'planned',icon:Building2},
    {id:'funding',titleFr:'Financement participatif',titleEn:'Crowdfunding',detailFr:'Préparation des campagnes, sans collecte active.',detailEn:'Campaign preparation, no active collection.',status:'planned',icon:Wallet},
  ],
  admin_projects:[
    {id:'projects',titleFr:'Portefeuille de projets',titleEn:'Project portfolio',detailFr:'Fiches, responsables, budgets et livrables.',detailEn:'Project records, owners, budgets and deliverables.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'milestones',titleFr:'Jalons & livrables',titleEn:'Milestones & deliverables',detailFr:'Planification, preuves et validation.',detailEn:'Planning, evidence and acceptance.',status:'development',icon:ClipboardCheck},
    {id:'risks',titleFr:'Risques & décisions',titleEn:'Risks & decisions',detailFr:'Registre des risques, blocages et arbitrages.',detailEn:'Risk register, blockers and decisions.',status:'planned',icon:ShieldCheck},
    {id:'procurement',titleFr:'Achats & sourcing',titleEn:'Procurement & sourcing',detailFr:'Consultations, fournisseurs et coûts rendus.',detailEn:'Requests, suppliers and landed costs.',status:'planned',icon:ShoppingCart},
  ],
  admin_investors:[
    {id:'projects',titleFr:'Dossiers projets',titleEn:'Project dossiers',detailFr:'Consulter les projets et informations autorisés.',detailEn:'Review authorized project information.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'investors',titleFr:'Relations investisseurs',titleEn:'Investor relations',detailFr:'Contacts, qualification et suivi des échanges.',detailEn:'Contacts, qualification and relationship tracking.',status:'development',icon:Building2},
    {id:'dataroom',titleFr:'Data room',titleEn:'Data room',detailFr:'Partage documentaire nominatif et contrôlé.',detailEn:'Named and controlled document sharing.',status:'planned',icon:ShieldCheck},
    {id:'funding',titleFr:'Financement participatif',titleEn:'Crowdfunding',detailFr:'Préparation des dossiers et expressions d’intérêt.',detailEn:'Prepare dossiers and expressions of interest.',status:'planned',icon:Wallet},
  ],
  admin_communication:[
    {id:'media',titleFr:'CMS & Media Center',titleEn:'CMS & Media Center',detailFr:'Pages, médias, contenus et validations.',detailEn:'Pages, media, content and approvals.',status:'development',icon:Megaphone},
    {id:'editorial',titleFr:'Calendrier éditorial',titleEn:'Editorial calendar',detailFr:'Planifier les contenus et leurs responsables.',detailEn:'Plan content and content owners.',status:'planned',icon:CalendarDays},
    {id:'social',titleFr:'Réseaux sociaux',titleEn:'Social channels',detailFr:'Préparer les publications multicanales.',detailEn:'Prepare multi-channel publications.',status:'planned',icon:Globe2},
    {id:'translations',titleFr:'Traductions',titleEn:'Translations',detailFr:'Coordonner les contenus multilingues.',detailEn:'Coordinate multilingual content.',status:'planned',icon:Languages},
  ],
  admin_marketing:[
    {id:'campaigns',titleFr:'Campagnes marketing',titleEn:'Marketing campaigns',detailFr:'Acquisition, audiences et conversions.',detailEn:'Acquisition, audiences and conversions.',status:'planned',icon:Megaphone},
    {id:'seo',titleFr:'Google & visibilité',titleEn:'Google & visibility',detailFr:'SEO, analytics et visibilité numérique.',detailEn:'SEO, analytics and digital visibility.',status:'planned',icon:BarChart3},
    {id:'crm',titleFr:'CRM & prospects',titleEn:'CRM & leads',detailFr:'Qualification, suivi et conversion des prospects.',detailEn:'Lead qualification, follow-up and conversion.',status:'planned',icon:Users},
    {id:'commerce',titleFr:'Commerce & WooCommerce',titleEn:'Commerce & WooCommerce',detailFr:'Offres, catalogue et parcours d’achat.',detailEn:'Offers, catalog and buying journey.',status:'planned',icon:ShoppingCart},
  ],
  admin_translation:[
    {id:'languages',titleFr:'Langues & localisation',titleEn:'Languages & localization',detailFr:'Langues actives, terminologie et contenus.',detailEn:'Active languages, terminology and content.',status:'development',icon:Languages},
    {id:'translation-queue',titleFr:'File de traduction',titleEn:'Translation queue',detailFr:'Répartition et suivi des traductions.',detailEn:'Assign and track translations.',status:'planned',icon:Workflow},
    {id:'glossary',titleFr:'Glossaire métier',titleEn:'Business glossary',detailFr:'Harmoniser les termes et noms institutionnels.',detailEn:'Standardize terms and institutional names.',status:'planned',icon:ClipboardCheck},
    {id:'review',titleFr:'Relecture & validation',titleEn:'Review & approval',detailFr:'Contrôle humain avant publication.',detailEn:'Human review before publishing.',status:'planned',icon:CheckCircle2},
  ],
  admin_technical:[
    {id:'modules',titleFr:'Registre des modules',titleEn:'Module registry',detailFr:'État, dépendances et activation contrôlée.',detailEn:'Status, dependencies and controlled activation.',status:'active',icon:Workflow,tab:'modules'},
    {id:'ecosystems',titleFr:'Écosystèmes',titleEn:'Ecosystems',detailFr:'Plateformes, domaines et intégrations.',detailEn:'Platforms, domains and integrations.',status:'active',icon:Network,tab:'ecosystems'},
    {id:'integrations',titleFr:'Extensions & intégrations',titleEn:'Extensions & integrations',detailFr:'Connecteurs, API et webhooks.',detailEn:'Connectors, APIs and webhooks.',status:'development',icon:Plug},
    {id:'security',titleFr:'Sécurité & protection',titleEn:'Security & protection',detailFr:'CAPTCHA, MFA, sessions et contrôles d’accès.',detailEn:'CAPTCHA, MFA, sessions and access controls.',status:'active',icon:ShieldCheck,tab:'security'},
  ],
  auditor:[
    {id:'audit',titleFr:'Journal d’audit',titleEn:'Audit log',detailFr:'Événements, acteurs et objets contrôlés.',detailEn:'Events, actors and reviewed entities.',status:'active',icon:Activity,tab:'audit'},
    {id:'projects',titleFr:'Dossiers en consultation',titleEn:'Read-only project dossiers',detailFr:'Consultation des projets autorisés.',detailEn:'Review authorized project dossiers.',status:'active',icon:BriefcaseBusiness,tab:'projects'},
    {id:'rls',titleFr:'Contrôle des accès',titleEn:'Access controls',detailFr:'Vérifier la séparation des périmètres et permissions.',detailEn:'Review scope separation and permissions.',status:'planned',icon:ShieldCheck},
    {id:'evidence',titleFr:'Preuves & conformité',titleEn:'Evidence & compliance',detailFr:'Suivi des pièces et validations.',detailEn:'Track evidence and approvals.',status:'planned',icon:ClipboardCheck},
  ]
};

const roleViews:Record<AdminRole,RoleView> = {
  super_admin:{
    titleFr:'Vue de direction du groupe',titleEn:'Group executive overview',
    descriptionFr:'Une vue consolidée de la gouvernance, des pôles, des projets et des capacités numériques.',
    descriptionEn:'A consolidated view of governance, strategic poles, projects and digital capabilities.',
    metrics:[
      {icon:Network,label:'Pôles stratégiques',value:'6',detail:'P1 à P6 · registre de référence'},
      {icon:Workflow,label:'Modules enregistrés',value:'19',detail:'Registre · pas 19 modules opérationnels'},
      {icon:BriefcaseBusiness,label:'Projets prioritaires',value:'NENYO + EQUIPMALL',detail:'Dossiers de référence du portefeuille'},
      {icon:ShieldCheck,label:'Journal de contrôle',value:'Audit',detail:'Accès selon les autorisations du compte'},
    ],
    workTitleFr:'Chantiers de gouvernance',workTitleEn:'Governance workstreams',
    workItems:[
      {titleFr:'Contrôle des accès et des rôles',titleEn:'Access and role governance',detailFr:'RBAC, profils administrateurs Supabase et connexion Google OAuth opérationnels.',detailEn:'RBAC, Supabase admin profiles and Google OAuth active.',statusFr:'Actif',statusEn:'Active'},
      {titleFr:'Registre des intégrations',titleEn:'Integration registry',detailFr:'Edge Functions Supabase actives (runtime, Google OAuth, gateway IA) et lien EQUIPMALL.',detailEn:'Active Supabase Edge Functions and EQUIPMALL bridge.',statusFr:'Actif',statusEn:'Active'},
      {titleFr:'Tableaux de bord par profil',titleEn:'Role-based workspaces',detailFr:'Distinguer les vues de direction, finance, projets, marketing, audit et opérations.',detailEn:'Separate executive, finance, project, marketing, audit and operations views.',statusFr:'En cours',statusEn:'In progress'},
    ]
  },
  admin_general:{
    titleFr:'Pilotage général',titleEn:'General administration',descriptionFr:'Suivi des opérations transversales, des projets et des priorités du groupe.',descriptionEn:'Monitor cross-functional operations, projects and group priorities.',
    metrics:[{icon:Network,label:'Pôles',value:'6',detail:'Périmètre stratégique'},{icon:Workflow,label:'Modules',value:'19',detail:'État du registre'},{icon:BriefcaseBusiness,label:'Dossiers prioritaires',value:'2',detail:'NENYO et EQUIPMALL'},{icon:Activity,label:'Audit',value:'Consultation',detail:'Selon les droits attribués'}],
    workTitleFr:'Suivi transversal',workTitleEn:'Cross-functional monitoring',workItems:[{titleFr:'Coordination des pôles',titleEn:'Pole coordination',detailFr:'Suivre les responsables, objectifs, décisions et dépendances.',detailEn:'Track owners, objectives, decisions and dependencies.',statusFr:'À structurer',statusEn:'To structure'},{titleFr:'Avancement des projets',titleEn:'Project progress',detailFr:'Vérifier les jalons, risques, blocages et décisions attendues.',detailEn:'Review milestones, risks, blockers and pending decisions.',statusFr:'Suivi',statusEn:'Monitoring'},{titleFr:'Validation des modules',titleEn:'Module acceptance',detailFr:'Exiger les tests et preuves avant toute activation.',detailEn:'Require tests and evidence before activation.',statusFr:'Règle de gouvernance',statusEn:'Governance rule'}]
  },
  admin_continental:{
    titleFr:'Pilotage continental',titleEn:'Continental oversight',descriptionFr:'Coordination des projets, priorités et rapports à l’échelle continentale, dans le périmètre attribué.',descriptionEn:'Coordinate projects, priorities and reporting across the assigned continental scope.',
    metrics:[{icon:Globe2,label:'Périmètre continental',value:'À vérifier',detail:'Selon affectation et autorisations'},{icon:BriefcaseBusiness,label:'Projets suivis',value:'À relier',detail:'Aucune donnée projet inventée'},{icon:Network,label:'Pays couverts',value:'À renseigner',detail:'Selon le périmètre attribué'},{icon:Activity,label:'Rapports',value:'À documenter',detail:'Données réelles requises'}],
    workTitleFr:'Coordination continentale',workTitleEn:'Continental coordination',workItems:[{titleFr:'Revue des projets',titleEn:'Project review',detailFr:'Examiner les objectifs, jalons, risques et responsables des projets autorisés.',detailEn:'Review objectives, milestones, risks and owners for authorized projects.',statusFr:'À renseigner',statusEn:'To be populated'},{titleFr:'Coordination des pays',titleEn:'Country coordination',detailFr:'Consolider les remontées des administrateurs nationaux sans élargir leurs droits.',detailEn:'Consolidate updates from national administrators without extending their permissions.',statusFr:'Processus à configurer',statusEn:'Process to configure'},{titleFr:'Rapport de portefeuille',titleEn:'Portfolio report',detailFr:'Publier uniquement des indicateurs calculés à partir de données vérifiées.',detailEn:'Publish only indicators calculated from verified data.',statusFr:'Données requises',statusEn:'Data required'}]
  },
  admin_national:{
    titleFr:'Pilotage national',titleEn:'National oversight',descriptionFr:'Suivi des projets, priorités et rapports du pays attribué, selon les permissions et limites territoriales.',descriptionEn:'Monitor projects, priorities and reporting for the assigned country within authorized permissions and territorial limits.',
    metrics:[{icon:Globe2,label:'Pays attribué',value:'À vérifier',detail:'Selon le profil actif'},{icon:BriefcaseBusiness,label:'Projets nationaux',value:'À relier',detail:'Données Supabase autorisées'},{icon:Network,label:'Régions',value:'À renseigner',detail:'Selon le périmètre attribué'},{icon:Activity,label:'Rapports nationaux',value:'À documenter',detail:'Aucune statistique inventée'}],
    workTitleFr:'Coordination nationale',workTitleEn:'National coordination',workItems:[{titleFr:'Suivi des projets',titleEn:'Project monitoring',detailFr:'Vérifier les jalons, risques, responsables et preuves des projets autorisés.',detailEn:'Review milestones, risks, owners and evidence for authorized projects.',statusFr:'À renseigner',statusEn:'To be populated'},{titleFr:'Coordination régionale',titleEn:'Regional coordination',detailFr:'Recueillir les rapports des régions dans le périmètre national attribué.',detailEn:'Collect regional reports within the assigned national scope.',statusFr:'Processus à configurer',statusEn:'Process to configure'},{titleFr:'Rapport national',titleEn:'National report',detailFr:'Distinguer les données vérifiées, les estimations et les éléments à compléter.',detailEn:'Distinguish verified data, estimates and information still to be completed.',statusFr:'Données requises',statusEn:'Data required'}]
  },
  admin_regional:{
    titleFr:'Pilotage régional',titleEn:'Regional oversight',descriptionFr:'Suivi des initiatives, projets et besoins de la région attribuée, sans accès aux autres territoires.',descriptionEn:'Monitor initiatives, projects and needs in the assigned region without access to other territories.',
    metrics:[{icon:MapPin,label:'Région attribuée',value:'À vérifier',detail:'Selon le profil actif'},{icon:BriefcaseBusiness,label:'Initiatives locales',value:'À documenter',detail:'Dossiers autorisés uniquement'},{icon:Building2,label:'Acteurs territoriaux',value:'À relier',detail:'Répertoire à renseigner'},{icon:Activity,label:'Rapports régionaux',value:'À produire',detail:'Données vérifiées requises'}],
    workTitleFr:'Coordination régionale',workTitleEn:'Regional coordination',workItems:[{titleFr:'Recensement des besoins',titleEn:'Needs assessment',detailFr:'Documenter les besoins, bénéficiaires, localisations et justificatifs.',detailEn:'Document needs, beneficiaries, locations and supporting evidence.',statusFr:'À renseigner',statusEn:'To be populated'},{titleFr:'Suivi des initiatives',titleEn:'Initiative monitoring',detailFr:'Suivre les responsables, étapes, risques et résultats vérifiables.',detailEn:'Track owners, stages, risks and verifiable results.',statusFr:'Suivi à configurer',statusEn:'Monitoring to configure'},{titleFr:'Rapport régional',titleEn:'Regional report',detailFr:'Consolider les informations validées avant toute remontée nationale.',detailEn:'Consolidate validated information before national reporting.',statusFr:'Validation requise',statusEn:'Approval required'}]
  },
  admin_finance:{
    titleFr:'Pilotage financier',titleEn:'Finance workspace',descriptionFr:'Vue de travail destinée au contrôle budgétaire, à la trésorerie et au reporting.',descriptionEn:'Workspace for budget control, cash management and reporting.',
    metrics:[{icon:CircleDollarSign,label:'Budgets',value:'Exemple',detail:'Données fictives à remplacer'},{icon:BarChart3,label:'Écarts',value:'À calculer',detail:'Après connexion aux données réelles'},{icon:ClipboardCheck,label:'Validations',value:'Workflow',detail:'Circuit à construire'},{icon:Database,label:'Source financière',value:'Non connectée',detail:'Aucun chiffre réel affiché'}],
    workTitleFr:'Exemple de suivi financier',workTitleEn:'Financial monitoring example',workItems:[{titleFr:'Budget prévisionnel',titleEn:'Planned budget',detailFr:'Exemple pédagogique : budget par projet, devise, période et centre de coût.',detailEn:'Illustrative example: budget by project, currency, period and cost centre.',statusFr:'Exemple uniquement',statusEn:'Example only'},{titleFr:'Engagements et décaissements',titleEn:'Commitments and disbursements',detailFr:'Séparer les montants demandés, approuvés, engagés et effectivement décaissés.',detailEn:'Separate requested, approved, committed and actually disbursed amounts.',statusFr:'Contrôle requis',statusEn:'Control required'},{titleFr:'Clôture et rapprochement',titleEn:'Close and reconciliation',detailFr:'Prévoir justificatifs, pistes d’audit et rapprochements périodiques.',detailEn:'Require supporting documents, audit trails and periodic reconciliation.',statusFr:'À construire',statusEn:'To build'}]
  },
  admin_projects:{
    titleFr:'Portefeuille de projets',titleEn:'Project portfolio',descriptionFr:'Suivi des livrables, jalons, risques, responsables et arbitrages.',descriptionEn:'Track deliverables, milestones, risks, owners and decisions.',
    metrics:[{icon:BriefcaseBusiness,label:'Dossiers prioritaires',value:'2',detail:'NENYO et EQUIPMALL'},{icon:CalendarDays,label:'Jalons',value:'Exemple',detail:'Ne représente pas un avancement réel'},{icon:Activity,label:'Risques',value:'Registre',detail:'À renseigner et actualiser'},{icon:ClipboardCheck,label:'Livrables',value:'À valider',detail:'Preuves et critères d’acceptation'}],
    workTitleFr:'Exemple de pilotage projet',workTitleEn:'Project delivery example',workItems:[{titleFr:'Cadrage et spécifications',titleEn:'Scoping and specifications',detailFr:'Exemple : périmètre, objectifs mesurables, parties prenantes et critères d’acceptation.',detailEn:'Example: scope, measurable objectives, stakeholders and acceptance criteria.',statusFr:'Illustration',statusEn:'Illustrative'},{titleFr:'Exécution et suivi des risques',titleEn:'Execution and risk monitoring',detailFr:'Exemple : responsable, probabilité, impact, mesure d’atténuation et date de revue.',detailEn:'Example: owner, likelihood, impact, mitigation and review date.',statusFr:'Illustration',statusEn:'Illustrative'},{titleFr:'Validation des livrables',titleEn:'Deliverable acceptance',detailFr:'Ne clôturer un jalon qu’après vérification des preuves attendues.',detailEn:'Close a milestone only after checking the required evidence.',statusFr:'Contrôle qualité',statusEn:'Quality control'}]
  },
  admin_investors:{
    titleFr:'Relations investisseurs',titleEn:'Investor relations',descriptionFr:'Gestion des contacts autorisés, des dossiers partagés et des expressions d’intérêt.',descriptionEn:'Manage authorized contacts, shared dossiers and expressions of interest.',
    metrics:[{icon:Users,label:'Contacts',value:'Exemple',detail:'Répertoire de démonstration'},{icon:BriefcaseBusiness,label:'Dossiers',value:'2',detail:'Projets prioritaires'},{icon:ShieldCheck,label:'Data room',value:'Restreinte',detail:'Accès nominatif requis'},{icon:ClipboardCheck,label:'Expressions d’intérêt',value:'Préparation',detail:'Aucune souscription ouverte'}],
    workTitleFr:'Exemple de parcours investisseur',workTitleEn:'Investor journey example',workItems:[{titleFr:'Qualification du contact',titleEn:'Contact qualification',detailFr:'Identité, organisation, mandat et consentement à être contacté.',detailEn:'Identity, organization, mandate and contact consent.',statusFr:'Exemple',statusEn:'Example'},{titleFr:'Partage documentaire',titleEn:'Document sharing',detailFr:'Accès limité au dossier autorisé, avec expiration et journalisation.',detailEn:'Limited access to an authorized data room, with expiry and logging.',statusFr:'Accès contrôlé',statusEn:'Controlled access'},{titleFr:'Expression d’intérêt',titleEn:'Expression of interest',detailFr:'Document non contractuel, distinct d’une souscription ou d’un encaissement.',detailEn:'Non-binding document, separate from subscription or collection.',statusFr:'Sans transaction',statusEn:'Non-transactional'}]
  },
  admin_communication:{
    titleFr:'Communication & médias',titleEn:'Communications and media',descriptionFr:'Préparation éditoriale, validation, publication et suivi des canaux.',descriptionEn:'Plan content, approvals, publishing and channel performance.',
    metrics:[{icon:CalendarDays,label:'Calendrier éditorial',value:'Exemple',detail:'Contenus fictifs'},{icon:Megaphone,label:'Campagnes',value:'À préparer',detail:'Aucune diffusion automatique'},{icon:CheckCircle2,label:'Validations',value:'Workflow',detail:'Approbation avant publication'},{icon:BarChart3,label:'Performances',value:'Non connectées',detail:'Analytics à intégrer'}],
    workTitleFr:'Exemple de calendrier éditorial',workTitleEn:'Editorial calendar example',workItems:[{titleFr:'Présentation d’un pôle',titleEn:'Strategic pole spotlight',detailFr:'Format : article institutionnel, visuel, appel à prise de contact.',detailEn:'Format: institutional article, visual and contact call to action.',statusFr:'Brouillon démo',statusEn:'Demo draft'},{titleFr:'Étude de cas projet',titleEn:'Project case study',detailFr:'Publication après validation des faits, images et autorisations.',detailEn:'Publish after validating facts, images and permissions.',statusFr:'À valider',statusEn:'Pending approval'},{titleFr:'Publication multicanale',titleEn:'Multi-channel publishing',detailFr:'Préparer les adaptations par canal avant connexion des comptes sociaux.',detailEn:'Prepare channel-specific versions before connecting social accounts.',statusFr:'À connecter',statusEn:'To connect'}]
  },
  admin_marketing:{
    titleFr:'Marketing & acquisition',titleEn:'Marketing and acquisition',descriptionFr:'Campagnes, prospects, publicité, conversion et fidélisation.',descriptionEn:'Campaigns, leads, advertising, conversion and retention.',
    metrics:[{icon:Megaphone,label:'Campagnes',value:'Exemple',detail:'Aucune campagne réelle lancée'},{icon:Users,label:'Prospects',value:'Démo',detail:'Contacts fictifs uniquement'},{icon:BarChart3,label:'Conversions',value:'À mesurer',detail:'Analytics non connecté'},{icon:CircleDollarSign,label:'Dépenses publicitaires',value:'Non engagées',detail:'Aucun budget dépensé'}],
    workTitleFr:'Exemple de campagne marketing',workTitleEn:'Marketing campaign example',workItems:[{titleFr:'Acquisition B2B',titleEn:'B2B acquisition',detailFr:'Exemple : formulaire de demande de cotation et qualification CRM.',detailEn:'Example: quotation request form and CRM qualification.',statusFr:'Démo',statusEn:'Demo'},{titleFr:'Promotion d’un service',titleEn:'Service promotion',detailFr:'Exemple : page d’atterrissage, offre, audience et suivi des conversions.',detailEn:'Example: landing page, offer, audience and conversion tracking.',statusFr:'Démo',statusEn:'Demo'},{titleFr:'Fidélisation',titleEn:'Retention',detailFr:'Exemple : séquence email ou WhatsApp avec consentement préalable.',detailEn:'Example: email or WhatsApp sequence with prior consent.',statusFr:'À connecter',statusEn:'To connect'}]
  },
  admin_translation:{
    titleFr:'Localisation & langues',titleEn:'Localization and languages',descriptionFr:'Gestion des langues, contenus traduits, cohérence terminologique et validations.',descriptionEn:'Manage languages, translated content, terminology and approvals.',
    metrics:[{icon:Network,label:'Langues',value:'10+',detail:'Cible multilingue du groupe'},{icon:ClipboardCheck,label:'Contenus',value:'Exemple',detail:'File de démonstration'},{icon:CheckCircle2,label:'Relectures',value:'À valider',detail:'Validation humaine nécessaire'},{icon:Sparkles,label:'Traduction IA',value:'À connecter',detail:'Révision avant publication'}],
    workTitleFr:'Exemple de flux de traduction',workTitleEn:'Translation workflow example',workItems:[{titleFr:'Contenu source',titleEn:'Source content',detailFr:'Verrouiller le texte de référence et son propriétaire.',detailEn:'Lock the reference text and its owner.',statusFr:'Étape 1',statusEn:'Step 1'},{titleFr:'Traduction assistée',titleEn:'Assisted translation',detailFr:'Produire une première version puis appliquer le glossaire métier.',detailEn:'Produce a first draft and apply the business glossary.',statusFr:'Étape 2',statusEn:'Step 2'},{titleFr:'Relecture et publication',titleEn:'Review and publishing',detailFr:'Validation par un responsable avant diffusion.',detailEn:'Approval by an owner before release.',statusFr:'Étape 3',statusEn:'Step 3'}]
  },
  admin_technical:{
    titleFr:'Administration technique',titleEn:'Technical operations',descriptionFr:'Surveillance des services, déploiements, intégrations et incidents.',descriptionEn:'Monitor services, deployments, integrations and incidents.',
    metrics:[{icon:Database,label:'Base de données',value:'Supabase',detail:'Connexion à contrôler'},{icon:Workflow,label:'Intégrations',value:'Registre à créer',detail:'Aucun secret côté navigateur'},{icon:Activity,label:'Observabilité',value:'À connecter',detail:'Journaux et alertes'},{icon:ShieldCheck,label:'Sécurité',value:'RLS',detail:'Tests d’accès requis'}],
    workTitleFr:'Contrôles techniques à suivre',workTitleEn:'Technical controls to monitor',workItems:[{titleFr:'État des migrations',titleEn:'Migration status',detailFr:'Comparer le dépôt SQL avec les objets réellement présents dans Supabase.',detailEn:'Compare SQL repository with objects actually present in Supabase.',statusFr:'Contrôle',statusEn:'Check'},{titleFr:'Secrets et connecteurs',titleEn:'Secrets and connectors',detailFr:'Stocker les secrets dans un environnement serveur ou un coffre dédié.',detailEn:'Store secrets in server-side configuration or a dedicated vault.',statusFr:'Règle sécurité',statusEn:'Security rule'},{titleFr:'Tests et déploiements',titleEn:'Tests and deployments',detailFr:'Bloquer le déploiement si le build ou les tests d’accès échouent.',detailEn:'Block deployment if build or access tests fail.',statusFr:'Pipeline cible',statusEn:'Target pipeline'}]
  },
  auditor:{
    titleFr:'Contrôle & audit',titleEn:'Audit and controls',descriptionFr:'Consultation des traces, contrôles de conformité et suivi des anomalies.',descriptionEn:'Review audit trails, compliance controls and exceptions.',
    metrics:[{icon:Activity,label:'Événements récents',value:'Connecté',detail:'Journal selon les droits du compte'},{icon:ShieldCheck,label:'Contrôles RLS',value:'À tester',detail:'Matrice de rôles'},{icon:ClipboardCheck,label:'Preuves',value:'À documenter',detail:'Dossiers et validations'},{icon:Database,label:'Données sensibles',value:'Restreintes',detail:'Principe du moindre privilège'}],
    workTitleFr:'Programme de contrôle',workTitleEn:'Control programme',workItems:[{titleFr:'Contrôle des accès',titleEn:'Access review',detailFr:'Vérifier que chaque utilisateur voit uniquement son périmètre autorisé.',detailEn:'Verify each user sees only their authorized scope.',statusFr:'Contrôle prioritaire',statusEn:'Priority control'},{titleFr:'Traçabilité',titleEn:'Traceability',detailFr:'Vérifier acteur, action, date et objet sans exposer les secrets.',detailEn:'Verify actor, action, date and object without exposing secrets.',statusFr:'Contrôle',statusEn:'Check'},{titleFr:'Séparation des tâches',titleEn:'Segregation of duties',detailFr:'Séparer saisie, validation, approbation et contrôle.',detailEn:'Separate entry, validation, approval and audit.',statusFr:'Contrôle',statusEn:'Check'}]
  }
};

const navItems: {tab:DashboardTab;labelFr:string;labelEn:string;icon:LucideIcon}[] = [
  {tab:'projects',labelFr:'Projets',labelEn:'Projects',icon:BriefcaseBusiness},
  {tab:'modules',labelFr:'Modules',labelEn:'Modules',icon:Workflow},
  {tab:'ecosystems',labelFr:'Écosystèmes',labelEn:'Ecosystems',icon:Network},
  {tab:'users',labelFr:'Utilisateurs',labelEn:'Users',icon:Users},
  {tab:'audit',labelFr:'Journal d’audit',labelEn:'Audit log',icon:Activity},
  {tab:'security',labelFr:'Sécurité',labelEn:'Security',icon:ShieldCheck},
  {tab:'integrations',labelFr:'Intégrations',labelEn:'Integrations',icon:Plug},
];

export default function AdminV2Dashboard({
  userId,fullName,email,avatarUrl,role,roles,roleLabel,locale,createdAt,poles,modules,auditCount,recentAudit,
  canReadDirectory,canReadAudit,canReadProjects,canReadModules,canReadEcosystems,canReadSecurity,canReadIntegrations,onNavigate
}:Props) {
  const fr=locale==='fr';
  const view=roleViews[role]||roleViews.admin_general;
  const workspaceModuleMap=new Map<string,WorkspaceModule>();
  roles.forEach(assignedRole=>roleWorkspaceModules[assignedRole]?.forEach(item=>workspaceModuleMap.set(item.id,item)));
  const workspaceModules=[...workspaceModuleMap.values()];
  const dashboardKey=`main_${role}`;
  const [visibleSections,setVisibleSections]=useState<DashboardSection[]>([...DEFAULT_VISIBLE_SECTIONS]);
  const [preferencesLoading,setPreferencesLoading]=useState(true);
  const [preferencesSaving,setPreferencesSaving]=useState(false);
  const [preferencesOpen,setPreferencesOpen]=useState(false);
  const [preferencesMessage,setPreferencesMessage]=useState('');
  const [preferencesError,setPreferencesError]=useState('');

  useEffect(()=>{
    let cancelled=false;
    async function loadPreferences(){
      setPreferencesLoading(true);
      setPreferencesError('');
      if(!supabase){
        setPreferencesError(fr?'Connexion Supabase indisponible.':'Supabase connection unavailable.');
        setPreferencesLoading(false);
        return;
      }
      const {data,error}=await supabase
        .from('hx_user_dashboard_preferences')
        .select('layout')
        .eq('user_id',userId)
        .eq('dashboard_key',dashboardKey)
        .maybeSingle();
      if(cancelled)return;
      if(error){
        setPreferencesError(fr?'Préférences non chargées. Les réglages par défaut sont affichés.':'Preferences could not be loaded. Default settings are shown.');
        setVisibleSections([...DEFAULT_VISIBLE_SECTIONS]);
      }else{
        const layout=data?.layout as {version?:number;visibleSections?:unknown}|null;
        const normalized=normalizeVisibleSections(layout?.visibleSections);
        if((layout?.version??1)<2&&!normalized.includes('workspace'))normalized.unshift('workspace');
        setVisibleSections(normalized);
      }
      setPreferencesLoading(false);
    }
    void loadPreferences();
    return ()=>{cancelled=true;};
  },[userId,dashboardKey,fr]);

  const sectionOptions:{id:DashboardSection;labelFr:string;labelEn:string}[]=[
    {id:'workspace',labelFr:'Modules de mon espace',labelEn:'My workspace modules'},
    {id:'metrics',labelFr:'Indicateurs de mon espace',labelEn:'Workspace metrics'},
    {id:'work',labelFr:'Activités et priorités',labelEn:'Activities and priorities'},
    {id:'shortcuts',labelFr:'Accès rapides',labelEn:'Quick access'},
    {id:'account',labelFr:'Informations du compte',labelEn:'Account information'},
  ];

  function toggleSection(section:DashboardSection){
    setPreferencesMessage('');
    setPreferencesError('');
    setVisibleSections(current=>{
      if(current.includes(section)){
        if(current.length===1)return current;
        return current.filter(item=>item!==section);
      }
      return [...current,section];
    });
  }

  async function persistPreferences(nextSections:DashboardSection[]){
    if(!supabase)return;
    setPreferencesSaving(true);
    setPreferencesMessage('');
    setPreferencesError('');
    try{
      const {error}=await supabase
        .from('hx_user_dashboard_preferences')
        .upsert({
          user_id:userId,
          dashboard_key:dashboardKey,
          layout:{version:2,visibleSections:nextSections}
        },{onConflict:'user_id,dashboard_key'});
      if(error)throw error;
      setPreferencesMessage(fr?'Préférences enregistrées.':'Preferences saved.');
    }catch(error){
      setPreferencesError(error instanceof Error?error.message:(fr?'Enregistrement impossible.':'Could not save preferences.'));
    }finally{
      setPreferencesSaving(false);
    }
  }

  async function resetPreferences(){
    const defaults=[...DEFAULT_VISIBLE_SECTIONS];
    setVisibleSections(defaults);
    await persistPreferences(defaults);
  }
  const createdDate=new Date(createdAt);
  const createdLabel=Number.isNaN(createdDate.getTime())?'—':new Intl.DateTimeFormat(fr?'fr-FR':'en-GB',{dateStyle:'medium'}).format(createdDate);
  const now=new Date();
  const currentDateLabel=new Intl.DateTimeFormat(locale,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
  const auditDays=Array.from({length:7},(_,index)=>{
    const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(6-index));
    const count=recentAudit.filter(item=>{
      const eventDate=new Date(item.created_at);
      return eventDate.getFullYear()===date.getFullYear()&&eventDate.getMonth()===date.getMonth()&&eventDate.getDate()===date.getDate();
    }).length;
    return {date,label:new Intl.DateTimeFormat(fr?'fr-FR':'en-GB',{weekday:'short'}).format(date).replace(/\.$/,''),count};
  });
  const auditPeak=Math.max(1,...auditDays.map(day=>day.count));
  const allowed:Record<DashboardTab,boolean>={
    projects:canReadProjects,
    modules:canReadModules,
    ecosystems:canReadEcosystems,
    users:canReadDirectory,
    audit:canReadAudit,
    security:canReadSecurity,
    integrations:canReadIntegrations,
  };
  const metricValues=view.metrics.map((metric,index)=>{
    if(role==='super_admin'||role==='admin_general'){
      if(index===0)return {...metric,value:poles===null?'—':String(poles)};
      if(index===1)return {...metric,value:modules===null?'—':String(modules)};
      if(index===3&&canReadAudit)return {...metric,value:String(auditCount)};
    }
    return metric;
  });

  return <div className="hx-v2-dashboard hx-v24-dashboard">
    <section className="hx-v24-command-hero">
      <div className="hx-v24-command-copy">
        <span className="hx-v2-eyebrow">HORIZONXPERT / ENTERPRISE OS</span>
        <div className="hx-v24-command-title-row">
          <h2>{fr?`Bienvenue${fullName?`, ${fullName.split(' ')[0]}`:''}`:`Welcome${fullName?`, ${fullName.split(' ')[0]}`:''}`}</h2>
          <span className="hx-v24-live-state"><i/> {fr?'Espace de pilotage':'Control workspace'}</span>
        </div>
        <p>{fr?view.descriptionFr:view.descriptionEn}</p>
        <div className="hx-v24-command-meta">
          <span className="hx-v24-role-chip"><ShieldCheck size={14}/>{roleLabel}</span>
          <span className="hx-v24-date-chip"><CalendarDays size={14}/>{currentDateLabel}</span>
          {roles.length>1&&<span className="hx-v24-role-count">{fr?`${roles.length} rôles attribués`:`${roles.length} assigned roles`}</span>}
        </div>
      </div>
      <div className="hx-v24-profile-orbit" aria-label={fr?'Profil administrateur':'Administrator profile'}>
        <span className="hx-v24-orbit-ring hx-v24-orbit-ring-one"/>
        <span className="hx-v24-orbit-ring hx-v24-orbit-ring-two"/>
        <div className="hx-v24-profile-avatar">{avatarUrl?<img src={avatarUrl} alt=""/>:<strong>{(fullName||email||'H').slice(0,1).toUpperCase()}</strong>}</div>
        <div className="hx-v24-profile-card"><small>{fr?'SESSION ACTIVE':'ACTIVE SESSION'}</small><strong>{fullName||email}</strong><span>{email}</span></div>
      </div>
      <span className="hx-v24-hero-orb hx-v24-hero-orb-one"/>
      <span className="hx-v24-hero-orb hx-v24-hero-orb-two"/>
    </section>

    <div className="hx-v24-source-note"><Activity size={16}/><span>{fr?'Les indicateurs connectés proviennent des registres Supabase autorisés. Les éléments métier non encore reliés aux données réelles restent identifiés comme exemples ou comme capacités à construire.':'Connected indicators come from authorized Supabase registries. Business items not yet linked to live data remain identified as examples or planned capabilities.'}</span></div>

    <section className="hx-v2-personalization" aria-label={fr?'Personnalisation du tableau de bord':'Dashboard personalization'}>
      <div className="hx-v2-personalization-head">
        <div><span className="hx-v2-eyebrow">{fr?'PRÉFÉRENCES PERSONNELLES':'PERSONAL PREFERENCES'}</span><strong>{fr?'Organiser mon espace':'Customize my workspace'}</strong><small>{fr?'Choisissez les blocs visibles. Vos réglages sont propres à votre compte et à ce profil.':'Choose which sections are visible. Your settings belong to your account and this role.'}</small></div>
        <button type="button" className="hx-v2-personalization-toggle" onClick={()=>setPreferencesOpen(open=>!open)} aria-expanded={preferencesOpen} disabled={preferencesLoading}>{preferencesOpen?(fr?'Fermer':'Close'):(fr?'Personnaliser':'Customize')}</button>
      </div>
      {preferencesOpen&&<div className="hx-v2-personalization-panel">
        <div className="hx-v2-preference-options">
          {sectionOptions.map(option=><label className="hx-v2-preference-option" key={option.id}>
            <input type="checkbox" checked={visibleSections.includes(option.id)} onChange={()=>toggleSection(option.id)} disabled={preferencesLoading||preferencesSaving||visibleSections.length===1&&visibleSections.includes(option.id)}/>
            <span>{fr?option.labelFr:option.labelEn}</span>
          </label>)}
        </div>
        <div className="hx-v2-preference-actions">
          <button type="button" className="hx-v2-preference-save" onClick={()=>void persistPreferences(visibleSections)} disabled={preferencesLoading||preferencesSaving}>{preferencesSaving?(fr?'Enregistrement…':'Saving…'):(fr?'Enregistrer mes préférences':'Save preferences')}</button>
          <button type="button" className="hx-v2-preference-reset" onClick={()=>void resetPreferences()} disabled={preferencesLoading||preferencesSaving}>{fr?'Réinitialiser':'Reset'}</button>
        </div>
        {preferencesLoading&&<p className="hx-v2-preference-status" role="status">{fr?'Chargement des préférences…':'Loading preferences…'}</p>}
        {preferencesError&&<p className="hx-v2-preference-error" role="alert">{preferencesError}</p>}
        {preferencesMessage&&<p className="hx-v2-preference-status" role="status">{preferencesMessage}</p>}
      </div>}
    </section>

    {visibleSections.includes('workspace')&&<section className="hx-v2-section hx-v2-workspace-modules">
      <div className="hx-v2-section-head"><div><span className="hx-v2-eyebrow">{fr?'VOS OUTILS':'YOUR TOOLS'}</span><h3>{fr?'Modules de mon espace':'My workspace modules'}</h3></div><span className="hx-v2-date">{fr?'Selon vos accès':'Based on your access'}</span></div>
      <div className="hx-v2-app-grid">
        {workspaceModules.map(module=>{
          const Icon=module.icon;
          const canOpen=module.status==='active'&&module.tab!==undefined&&allowed[module.tab];
          const statusLabel=module.status==='active'?(canOpen?(fr?'Disponible':'Available'):(fr?'Accès limité':'Restricted')):module.status==='development'?(fr?'En développement':'In development'):(fr?'À construire':'Planned');
          const content=<><span className="hx-v2-app-icon"><Icon size={19}/></span><span className="hx-v2-app-copy"><strong>{fr?module.titleFr:module.titleEn}</strong><small>{fr?module.detailFr:module.detailEn}</small></span><span className={`hx-v2-app-status is-${module.status}`}>{statusLabel}</span><ArrowRight className="hx-v2-app-arrow" size={16}/></>;
          return canOpen&&module.tab
            ? <button type="button" className="hx-v2-app-card is-open" key={module.id} onClick={()=>onNavigate(module.tab!)}>{content}</button>
            : <article className="hx-v2-app-card is-locked" key={module.id} aria-disabled="true">{content}</article>;
        })}
      </div>
      {workspaceModules.length===0&&<p className="hx-admin-muted">{fr?'Aucun module n’est encore attribué à ce profil.':'No modules are assigned to this profile yet.'}</p>}
    </section>}

    {visibleSections.includes('metrics')&&<section className="hx-v2-section">
      <div className="hx-v2-section-head"><div><span className="hx-v2-eyebrow">{fr?'VOTRE ESPACE':'YOUR WORKSPACE'}</span><h3>{fr?view.titleFr:view.titleEn}</h3></div><span className="hx-v2-date">{fr?'Compte actif':'Active account'}</span></div>
      <div className="hx-v2-metrics">
        {metricValues.map((metric,index)=>{
          const Icon=metric.icon;
          return <article className={`hx-v2-metric hx-v24-metric hx-v24-metric-${index+1}`} key={`${metric.label}-${index}`}><span className="hx-v2-metric-icon"><Icon size={18}/></span><span className="hx-v2-metric-label">{metric.label}</span><strong>{metric.value}</strong><small>{metric.detail}</small></article>;
        })}
      </div>
      {canReadAudit&&<div className="hx-v24-insights-grid">
        <section className="hx-v24-insight-panel hx-v24-activity-chart">
          <div className="hx-v24-panel-heading"><div><span className="hx-v2-eyebrow">{fr?'OBSERVABILITÉ':'OBSERVABILITY'}</span><h4>{fr?'Activité administrative':'Administrative activity'}</h4></div><span className="hx-v24-panel-period"><Clock3 size={13}/>{fr?'7 derniers jours':'Last 7 days'}</span></div>
          {recentAudit.length>0?<>
            <div className="hx-v24-chart-total"><strong>{recentAudit.length}</strong><span>{fr?'événements chargés':'loaded events'}</span></div>
            <div className="hx-v24-bars" role="img" aria-label={fr?'Nombre d’événements du journal par jour sur les sept derniers jours':'Audit events per day over the last seven days'}>
              {auditDays.map(day=><div className="hx-v24-bar-column" key={day.date.toISOString()}><span className="hx-v24-bar-value">{day.count||''}</span><div className="hx-v24-bar-track"><i style={{height:`${day.count?Math.max(10,(day.count/auditPeak)*100):4}%`}}/></div><small>{day.label}</small></div>)}
            </div>
            <p className="hx-v24-chart-footnote">{fr?'Barres calculées sur les événements chargés (30 entrées maximum), pas sur tout l’historique.':'Bars are calculated from loaded events (maximum 30 entries), not the full history.'}</p>
          </>:<div className="hx-v24-empty-activity">{fr?'Aucun événement récent disponible dans le journal consulté.':'No recent events are available in the accessible audit log.'}</div>}
        </section>
        <section className="hx-v24-insight-panel hx-v24-recent-activity">
          <div className="hx-v24-panel-heading"><div><span className="hx-v2-eyebrow">{fr?'TRAÇABILITÉ':'TRACEABILITY'}</span><h4>{fr?'Opérations récentes':'Recent operations'}</h4></div><button type="button" onClick={()=>onNavigate('audit')}>{fr?'Ouvrir le journal':'Open log'}<ArrowRight size={14}/></button></div>
          {recentAudit.length>0?<div className="hx-v24-activity-list">{recentAudit.slice(0,5).map(item=><article key={item.id}><span className="hx-v24-activity-dot"><Activity size={13}/></span><div><strong>{item.action.replace(/[._-]+/g,' ')}</strong><small>{item.entity_type.replace(/[._-]+/g,' ')}</small></div><time dateTime={item.created_at}>{new Intl.DateTimeFormat(fr?'fr-FR':'en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(item.created_at))}</time></article>)}</div>:<div className="hx-v24-empty-activity">{fr?'Les opérations apparaîtront ici dès qu’elles seront enregistrées.':'Operations will appear here when recorded.'}</div>}
        </section>
      </div>}
    </section>}

    {visibleSections.includes('work')&&<section className="hx-v2-section">
      <div className="hx-v2-section-head"><div><span className="hx-v2-eyebrow">{fr?'ACTIVITÉS ET PRIORITÉS':'ACTIVITY AND PRIORITIES'}</span><h3>{fr?view.workTitleFr:view.workTitleEn}</h3></div><span className="hx-v2-demo-tag">{fr?'Exemples':'Examples'}</span></div>
      <div className="hx-v2-work-list">
        {view.workItems.map((item,index)=><article className="hx-v2-work-item" key={`${role}-${index}`}><span className="hx-v2-work-number">0{index+1}</span><div className="hx-v2-work-copy"><strong>{fr?item.titleFr:item.titleEn}</strong><p>{fr?item.detailFr:item.detailEn}</p></div><span className="hx-v2-work-status">{fr?item.statusFr:item.statusEn}</span></article>)}
      </div>
    </section>}

    {visibleSections.includes('shortcuts')&&<section className="hx-v2-section">
      <div className="hx-v2-section-head"><div><span className="hx-v2-eyebrow">{fr?'NAVIGATION':'NAVIGATION'}</span><h3>{fr?'Accès rapide':'Quick access'}</h3></div></div>
      <div className="hx-v2-shortcuts">
        {navItems.filter(item=>allowed[item.tab]).map(item=>{const Icon=item.icon;return <button type="button" className="hx-v2-shortcut" key={item.tab} onClick={()=>onNavigate(item.tab)}><span><Icon size={18}/></span><strong>{fr?item.labelFr:item.labelEn}</strong><ArrowRight size={16}/></button>;})}
      </div>
    </section>}

    {visibleSections.includes('account')&&<section className="hx-v2-account-strip"><div><span>{fr?'CRÉÉ LE':'CREATED'}</span><strong>{createdLabel}</strong></div><div><span>{fr?'ÉTAT DU PROFIL':'PROFILE STATUS'}</span><strong><CheckCircle2 size={14}/>{fr?'Actif':'Active'}</strong></div><div><span>{fr?'ÉVÉNEMENTS D’AUDIT VISIBLES':'VISIBLE AUDIT EVENTS'}</span><strong>{canReadAudit?auditCount:(fr?'Non autorisé':'Not authorized')}</strong></div></section>}
  </div>;
}
