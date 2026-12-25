import {useCallback,useEffect,useMemo,useState,type FormEvent} from 'react';
import {
  Activity,ArrowRight,BarChart3,CheckCircle2,Clock3,Cloud,CreditCard,ExternalLink,
  Globe2,KeyRound,LoaderCircle,LockKeyhole,Mail,MapPin,MessageCircle,Plus,
  RefreshCw,Search,ShieldCheck,ShoppingCart,Sparkles,Unplug,Users,Wifi,WifiOff,X
} from 'lucide-react';
import {supabase} from '../lib/supabase';
import '../admin-integration-hub.css';
import AdminApiKeysPanel from './AdminApiKeysPanel';

type IntegrationStatus='draft'|'awaiting_credentials'|'credentials_configured'|'connected'|'error'|'disabled';
type IntegrationEnvironment='development'|'staging'|'production';
type ProviderCode=
  |'google_business_profile'|'google_analytics'|'google_search_console'|'google_tag_manager'|'google_ads'|'google_maps'
  |'whatsapp_business'|'meta_graph'|'meta_ads'|'tiktok_business'|'youtube_data'
  |'woocommerce'|'cinetpay'|'fedapay'|'paypal'
  |'google_workspace'|'microsoft_365'|'canva'|'docusign'|'resend'
  |'openai'|'google_gemini'
  |'cloudflare'|'sentry'|'mapbox'|'looker_studio'|'power_bi'
  |'odoo'|'sage'|'other_api';
type AuthMethod='oauth2'|'api_key'|'merchant_api'|'service_account'|'signed_webhook'|'oauth2_or_api_key'|'custom';
type ProviderPrerequisite='account_required'|'approval_required'|'account_and_approval'|'custom';

type IntegrationRow={
  id:string;provider_code:ProviderCode;display_name:string;base_url:string|null;account_label:string|null;
  environment:IntegrationEnvironment;access_mode:'read_only';status:IntegrationStatus;scope_type:string;scope_id:string;permission_mode:'role_based'|'explicit';
  last_checked_at:string|null;last_success_at:string|null;created_at:string;updated_at:string;
};
type IntegrationEvent={id:string;integration_id:string|null;event_type:string;summary:string;created_at:string};
type IntegrationCheck={id:string;integration_id:string|null;provider_code:string;check_type:string;status:'succeeded'|'failed'|'skipped';safe_message:string;created_at:string};
type IntegrationAccessUser={user_id:string;email:string;full_name:string;admin_role:string;admin_status:string;access_level:'none'|'read'|'manage';is_active:boolean;expires_at:string|null};
type ProviderCatalogRow={
  code:ProviderCode;display_name:string;category:string;description_fr:string;description_en:string;
  auth_method:AuthMethod;documentation_url:string|null;requires_url:boolean;provider_prerequisite:ProviderPrerequisite;
  setup_note_fr:string;setup_note_en:string;sort_order:number;is_active:boolean;
};

const FALLBACK_PROVIDERS:ProviderCatalogRow[]=[
  {code:'google_business_profile',display_name:'Google Business Profile',category:'Google & visibilité',description_fr:'Fiches établissements, avis, informations locales et performances disponibles.',description_en:'Business listings, reviews, local information and available performance data.',auth_method:'oauth2',documentation_url:'https://developers.google.com/my-business',requires_url:false,provider_prerequisite:'account_and_approval',setup_note_fr:'Compte Google, établissement vérifié et accès Business Profile API approuvé selon les conditions Google.',setup_note_en:'Google account, verified business listing and API access approval where required.',sort_order:10,is_active:true},
  {code:'google_analytics',display_name:'Google Analytics 4',category:'Google & visibilité',description_fr:'Trafic, audiences, événements et conversions des sites autorisés.',description_en:'Traffic, audiences, events and conversions for authorized websites.',auth_method:'oauth2',documentation_url:'https://developers.google.com/analytics',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Connexion OAuth directe avec un compte Google ayant accès à une propriété GA4 ; API Analytics Admin activée.',setup_note_en:'GA4 property and read access granted to the integration identity.',sort_order:20,is_active:true},
  {code:'google_search_console',display_name:'Google Search Console',category:'Google & visibilité',description_fr:'Indexation, requêtes de recherche, couverture et performances SEO.',description_en:'Indexing, search queries, coverage and SEO performance.',auth_method:'oauth2',documentation_url:'https://developers.google.com/webmaster-tools',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Connexion OAuth directe avec un compte Google ayant accès à une propriété Search Console vérifiée ; API Search Console activée.',setup_note_en:'Verified domain or URL-prefix property in Search Console.',sort_order:30,is_active:true},
  {code:'google_tag_manager',display_name:'Google Tag Manager',category:'Google & visibilité',description_fr:'Gestion centralisée des balises de mesure et de marketing.',description_en:'Central management of analytics and marketing tags.',auth_method:'oauth2',documentation_url:'https://developers.google.com/tag-platform/tag-manager',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Conteneur GTM existant et autorisations adaptées.',setup_note_en:'Existing GTM container and appropriate permissions.',sort_order:40,is_active:true},
  {code:'google_ads',display_name:'Google Ads',category:'Google & visibilité',description_fr:'Campagnes, budgets, conversions et performances publicitaires.',description_en:'Campaigns, budgets, conversions and advertising performance.',auth_method:'oauth2',documentation_url:'https://developers.google.com/google-ads/api',requires_url:false,provider_prerequisite:'account_and_approval',setup_note_fr:'Compte Ads, compte administrateur si nécessaire et jeton développeur approuvé.',setup_note_en:'Ads account, manager account if needed, and approved developer token.',sort_order:50,is_active:true},
  {code:'google_maps',display_name:'Google Maps Platform',category:'Google & visibilité',description_fr:'Adresses, lieux, géocodage, itinéraires et calculs géographiques.',description_en:'Addresses, places, geocoding, routes and geographic calculations.',auth_method:'api_key',documentation_url:'https://developers.google.com/maps',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Projet Google Cloud, facturation et restrictions de clé API.',setup_note_en:'Google Cloud project, billing and API-key restrictions.',sort_order:60,is_active:true},
  {code:'whatsapp_business',display_name:'WhatsApp Business Platform',category:'Réseaux sociaux & communication',description_fr:'Notifications, conversations et service client via les API autorisées.',description_en:'Notifications, conversations and customer service through approved APIs.',auth_method:'oauth2',documentation_url:'https://developers.facebook.com/docs/whatsapp/',requires_url:false,provider_prerequisite:'account_and_approval',setup_note_fr:'Compte Meta Business, numéro éligible, application et permissions approuvées.',setup_note_en:'Meta Business account, eligible phone number, app and approved permissions.',sort_order:70,is_active:true},
  {code:'meta_graph',display_name:'Meta Graph API',category:'Réseaux sociaux & communication',description_fr:'Accès autorisé aux pages, comptes professionnels et données Meta.',description_en:'Authorized access to Meta pages, business accounts and data.',auth_method:'oauth2',documentation_url:'https://developers.facebook.com/docs/graph-api/',requires_url:false,provider_prerequisite:'account_and_approval',setup_note_fr:'Application Meta, rôles, permissions et éventuelle revue d’application.',setup_note_en:'Meta app, roles, permissions and app review where required.',sort_order:80,is_active:true},
  {code:'meta_ads',display_name:'Meta Marketing API',category:'Réseaux sociaux & communication',description_fr:'Campagnes Facebook et Instagram, dépenses et résultats publicitaires.',description_en:'Facebook and Instagram campaigns, spend and advertising results.',auth_method:'oauth2',documentation_url:'https://developers.facebook.com/docs/marketing-apis/',requires_url:false,provider_prerequisite:'account_and_approval',setup_note_fr:'Compte publicitaire, application Meta et accès Marketing API approuvé.',setup_note_en:'Ad account, Meta app and approved Marketing API access.',sort_order:90,is_active:true},
  {code:'tiktok_business',display_name:'TikTok for Business',category:'Réseaux sociaux & communication',description_fr:'Publicité, campagnes et statistiques selon les accès TikTok accordés.',description_en:'Advertising, campaigns and analytics within granted TikTok access.',auth_method:'oauth2',documentation_url:'https://business-api.tiktok.com/portal/docs',requires_url:false,provider_prerequisite:'account_and_approval',setup_note_fr:'Compte Business, application développeur et autorisations TikTok.',setup_note_en:'Business account, developer app and TikTok permissions.',sort_order:100,is_active:true},
  {code:'youtube_data',display_name:'YouTube Data API',category:'Réseaux sociaux & communication',description_fr:'Chaînes, vidéos, métadonnées et données publiques accessibles.',description_en:'Channels, videos, metadata and accessible public data.',auth_method:'oauth2',documentation_url:'https://developers.google.com/youtube/v3',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Projet Google Cloud, API activée et consentement OAuth si nécessaire.',setup_note_en:'Google Cloud project, enabled API and OAuth consent where needed.',sort_order:110,is_active:true},
  {code:'woocommerce',display_name:'WooCommerce',category:'Commerce & paiements',description_fr:'Catalogue, commandes et stocks des boutiques autorisées.',description_en:'Catalogues, orders and stock from authorized stores.',auth_method:'api_key',documentation_url:'https://woocommerce.github.io/woocommerce-rest-api-docs/',requires_url:true,provider_prerequisite:'account_required',setup_note_fr:'URL HTTPS de la boutique et clés REST à configurer exclusivement côté serveur.',setup_note_en:'Store HTTPS URL and REST keys configured exclusively server-side.',sort_order:120,is_active:true},
  {code:'cinetpay',display_name:'CinetPay',category:'Commerce & paiements',description_fr:'Préparation du suivi de paiements Mobile Money et cartes selon le contrat marchand.',description_en:'Preparation for Mobile Money and card payment tracking subject to merchant agreement.',auth_method:'merchant_api',documentation_url:'https://docs.cinetpay.com/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Compte marchand validé, pays et moyens de paiement autorisés, clés serveur et webhooks.',setup_note_en:'Approved merchant account, eligible countries and payment methods, server keys and webhooks.',sort_order:130,is_active:true},
  {code:'fedapay',display_name:'FedaPay',category:'Commerce & paiements',description_fr:'Préparation des paiements et notifications marchandes selon l’éligibilité.',description_en:'Preparation for merchant payments and notifications subject to eligibility.',auth_method:'merchant_api',documentation_url:'https://docs.fedapay.com/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Compte marchand, vérification KYC, moyens de paiement et webhooks.',setup_note_en:'Merchant account, KYC verification, payment methods and webhooks.',sort_order:140,is_active:true},
  {code:'paypal',display_name:'PayPal',category:'Commerce & paiements',description_fr:'Paiements internationaux sous réserve de disponibilité et d’éligibilité du compte.',description_en:'International payments subject to account availability and eligibility.',auth_method:'oauth2',documentation_url:'https://developer.paypal.com/docs/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Compte Business éligible, application développeur et validation des capacités marchandes.',setup_note_en:'Eligible Business account, developer app and merchant capability approval.',sort_order:150,is_active:true},
  {code:'google_workspace',display_name:'Google Workspace',category:'Productivité & documents',description_fr:'Gmail, Drive, Calendar et services documentaires autorisés.',description_en:'Gmail, Drive, Calendar and authorized document services.',auth_method:'oauth2',documentation_url:'https://developers.google.com/workspace',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Domaine Workspace, consentement OAuth et délégation éventuelle de domaine.',setup_note_en:'Workspace domain, OAuth consent and domain-wide delegation if needed.',sort_order:160,is_active:true},
  {code:'microsoft_365',display_name:'Microsoft 365 / Graph',category:'Productivité & documents',description_fr:'Outlook, OneDrive, SharePoint, Teams et documents autorisés.',description_en:'Outlook, OneDrive, SharePoint, Teams and authorized documents.',auth_method:'oauth2',documentation_url:'https://learn.microsoft.com/graph/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Tenant Microsoft, application Entra ID et permissions Graph approuvées.',setup_note_en:'Microsoft tenant, Entra ID app and approved Graph permissions.',sort_order:170,is_active:true},
  {code:'canva',display_name:'Canva',category:'Productivité & documents',description_fr:'Création et gestion de supports visuels via les fonctionnalités API disponibles.',description_en:'Creation and management of visual assets through available API features.',auth_method:'oauth2',documentation_url:'https://www.canva.dev/docs/',requires_url:false,provider_prerequisite:'account_and_approval',setup_note_fr:'Compte Canva, application développeur et accès aux produits API requis.',setup_note_en:'Canva account, developer app and required API product access.',sort_order:180,is_active:true},
  {code:'docusign',display_name:'DocuSign',category:'Productivité & documents',description_fr:'Préparation de circuits de signature électronique et suivi des enveloppes.',description_en:'Preparation of e-signature workflows and envelope tracking.',auth_method:'oauth2',documentation_url:'https://developers.docusign.com/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Compte développeur ou Business, application OAuth et règles de signature validées.',setup_note_en:'Developer or Business account, OAuth app and approved signature rules.',sort_order:190,is_active:true},
  {code:'resend',display_name:'Resend — e-mails transactionnels',category:'Productivité & documents',description_fr:'Envoi d’e-mails transactionnels et suivi technique des événements.',description_en:'Transactional email delivery and technical event tracking.',auth_method:'api_key',documentation_url:'https://resend.com/docs',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Domaine expéditeur vérifié, politique SPF/DKIM et clé serveur.',setup_note_en:'Verified sending domain, SPF/DKIM policy and server-side key.',sort_order:200,is_active:true},
  {code:'openai',display_name:'OpenAI API',category:'IA & automatisation',description_fr:'Assistants, extraction, synthèse et automatisations IA contrôlées.',description_en:'Assistants, extraction, summarization and governed AI automation.',auth_method:'api_key',documentation_url:'https://platform.openai.com/docs/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Projet API, facturation et clé serveur conservée hors du navigateur.',setup_note_en:'API project, billing and server-side key kept out of the browser.',sort_order:210,is_active:true},
  {code:'google_gemini',display_name:'Google Gemini API',category:'IA & automatisation',description_fr:'Modèles multimodaux et fonctions IA selon les quotas et conditions Google.',description_en:'Multimodal models and AI features subject to Google quotas and terms.',auth_method:'api_key',documentation_url:'https://ai.google.dev/gemini-api/docs',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Projet Google AI, quotas, conditions d’utilisation et clé serveur.',setup_note_en:'Google AI project, quotas, terms of use and server-side key.',sort_order:220,is_active:true},
  {code:'cloudflare',display_name:'Cloudflare',category:'Infrastructure & sécurité',description_fr:'DNS, protection, gestion des accès et services edge autorisés.',description_en:'DNS, protection, access management and authorized edge services.',auth_method:'api_key',documentation_url:'https://developers.cloudflare.com/api/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Compte Cloudflare et jeton à portée minimale, configuré côté serveur.',setup_note_en:'Cloudflare account and least-privilege token configured server-side.',sort_order:230,is_active:true},
  {code:'sentry',display_name:'Sentry',category:'Infrastructure & sécurité',description_fr:'Suivi des erreurs applicatives, performances et incidents.',description_en:'Application errors, performance monitoring and incidents.',auth_method:'api_key',documentation_url:'https://docs.sentry.io/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Organisation et projet Sentry, DSN public si nécessaire et jeton serveur séparé.',setup_note_en:'Sentry organization and project, public DSN if needed and separate server token.',sort_order:240,is_active:true},
  {code:'mapbox',display_name:'Mapbox',category:'Infrastructure & sécurité',description_fr:'Cartographie, géocodage et calculs d’itinéraires selon les quotas.',description_en:'Maps, geocoding and routing subject to quotas.',auth_method:'api_key',documentation_url:'https://docs.mapbox.com/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Compte Mapbox, jetons à portée limitée et règles de facturation.',setup_note_en:'Mapbox account, scoped tokens and billing rules.',sort_order:250,is_active:true},
  {code:'looker_studio',display_name:'Looker Studio',category:'Données & BI',description_fr:'Visualisation des indicateurs consolidés et rapports de direction.',description_en:'Visualization of consolidated indicators and management reports.',auth_method:'oauth2',documentation_url:'https://developers.google.com/looker-studio',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Sources de données autorisées, partage contrôlé et règles de confidentialité.',setup_note_en:'Authorized data sources, controlled sharing and privacy rules.',sort_order:260,is_active:true},
  {code:'power_bi',display_name:'Microsoft Power BI',category:'Données & BI',description_fr:'Tableaux de bord, modèles de données et rapports analytiques.',description_en:'Dashboards, data models and analytical reports.',auth_method:'oauth2',documentation_url:'https://learn.microsoft.com/power-bi/developer/',requires_url:false,provider_prerequisite:'account_required',setup_note_fr:'Tenant, capacité/licence adaptée et permissions Power BI REST API.',setup_note_en:'Tenant, suitable capacity/license and Power BI REST API permissions.',sort_order:270,is_active:true},
  {code:'odoo',display_name:'Odoo',category:'ERP & API partenaires',description_fr:'Interopérabilité ERP : ventes, achats, inventaire et comptabilité selon modules.',description_en:'ERP interoperability: sales, purchasing, inventory and accounting by module.',auth_method:'api_key',documentation_url:'https://www.odoo.com/documentation',requires_url:true,provider_prerequisite:'account_required',setup_note_fr:'URL de l’instance, version Odoo, modules installés et compte technique limité.',setup_note_en:'Instance URL, Odoo version, installed modules and restricted technical account.',sort_order:280,is_active:true},
  {code:'sage',display_name:'Sage',category:'ERP & API partenaires',description_fr:'Interopérabilité comptable et financière selon produit Sage et pays.',description_en:'Accounting and finance interoperability depending on Sage product and country.',auth_method:'oauth2',documentation_url:'https://developer.sage.com/',requires_url:false,provider_prerequisite:'account_and_approval',setup_note_fr:'Produit Sage, pays, contrat API et permissions disponibles à confirmer.',setup_note_en:'Sage product, country, API agreement and available permissions to confirm.',sort_order:290,is_active:true},
  {code:'other_api',display_name:'API partenaire personnalisée',category:'ERP & API partenaires',description_fr:'Référencement contrôlé d’un autre fournisseur ou service approuvé.',description_en:'Controlled registration of another approved provider or service.',auth_method:'custom',documentation_url:null,requires_url:true,provider_prerequisite:'custom',setup_note_fr:'Documentation technique, propriétaire, base légale, sécurité et contrat à examiner.',setup_note_en:'Technical documentation, owner, legal basis, security and contract to review.',sort_order:300,is_active:true},
];

const COPY={
  fr:{
    title:'Centre d’intégrations',intro:'Connectez les services externes à HORIZONXPERT et pilotez leurs autorisations, leur disponibilité et leurs événements techniques.',refresh:'Actualiser',loading:'Chargement du registre…',noConnection:'Connexion Supabase indisponible.',missingTable:'Le registre d’intégrations n’est pas encore installé. Exécutez le fichier supabase/manual/HX_INTEGRATION_HUB_SETUP.sql dans le projet Supabase HORIZONXPERT.',loadError:'Impossible de charger le registre.',
    add:'Ajouter une intégration',registered:'Intégrations référencées',connected:'Connecteurs vérifiés',pending:'En préparation',disabled:'Désactivées',configured:'Identifiants chiffrés · non testés',checkConfig:'Vérifier la configuration',checkingConfig:'Contrôle…',checks:'Vérifications récentes',noChecks:'Aucune vérification enregistrée.',runtimeMissing:'La fonction serveur hx-integration-runtime n’est pas déployée ou n’est pas accessible. Déployez-la et vérifiez HX_ALLOWED_ORIGINS dans les secrets Supabase.',runtimeEncryptionMissing:'La fonction serveur répond, mais HX_INTEGRATION_ENCRYPTION_KEY est absente ou invalide. Ne stockez aucun identifiant avant correction.',checkError:'Impossible de vérifier la configuration.',scope:'Périmètre',groupScope:'Groupe',coreTitle:'Socle Supabase HORIZONXPERT',coreText:'Contrôle en lecture seule de la session et du profil administrateur.',test:'Tester la connexion',testing:'Test en cours…',coreOk:'Connexion Auth et lecture du profil confirmées.',coreFail:'Le contrôle de connexion a échoué.',
    catalogue:'Catalogue des intégrations',catalogueText:'Utilisez le Coffre-fort API ci-dessus pour activer immédiatement vos clés GA4, Tag Manager, Search Console, Meta Pixel, paiements et IA, ou configurez ci-dessous l’un des 30 connecteurs du registre.',register:'Configurer le connecteur',records:'Registre des connexions',empty:'Aucune intégration enregistrée.',events:'Événements récents',noEvents:'Aucun événement enregistré.',secure:'Sécurité des identifiants',secureText:'Les identifiants ne sont jamais stockés dans le navigateur ni dans les tables accessibles au client. Le runtime les chiffre côté serveur en AES-256-GCM. Leur présence ne signifie pas que le fournisseur a été connecté ou testé.',readOnly:'Préparation uniquement',readOnlyNote:'Les jetons OAuth et identifiants sont conservés chiffrés côté serveur. Le navigateur ne reçoit jamais de secret. Une connexion n’est déclarée active qu’après un appel API fournisseur réussi.',
    search:'Rechercher un fournisseur…',allCategories:'Toutes les catégories',noMatches:'Aucun fournisseur ne correspond à cette recherche.',catalogFallback:'Catalogue local de secours affiché. Exécutez la migration V2.4.5 pour charger le catalogue depuis Supabase.',planned:'Prêt pour clé API / Webhook',accountRequired:'Compte fournisseur requis',approvalRequired:'Approbation fournisseur requise',accountApproval:'Compte et approbation requis',customPrerequisite:'Prérequis à examiner',docs:'Documentation officielle',auth:'Authentification prévue',prerequisite:'Prérequis',
    formTitle:'Préparer une intégration',provider:'Fournisseur',name:'Nom de la connexion',url:'URL HTTPS du service',account:'Compte ou espace concerné',environment:'Environnement',development:'Développement',staging:'Préproduction',production:'Production',cancel:'Annuler',save:'Enregistrer la fiche',saving:'Enregistrement…',nameRequired:'Saisissez un nom pour cette connexion.',urlInvalid:'Utilisez une URL HTTPS valide, sans identifiant, mot de passe, paramètre ni fragment.',urlRequired:'Une URL HTTPS est nécessaire pour ce fournisseur.',saved:'Fiche créée. Aucun secret, jeton ni accès externe n’a été activé.',saveError:'Impossible d’enregistrer cette intégration.',draft:'Brouillon',awaiting:'Identifiants à configurer côté serveur',statusConnected:'Connecteur vérifié côté serveur',statusError:'Erreur de connexion',statusDisabled:'Désactivée',statusConfigured:'Identifiants chiffrés · connexion non testée',markAwaiting:'Marquer à configurer',disable:'Désactiver',enable:'Réactiver',updated:'Statut mis à jour.',updateError:'Impossible de mettre à jour le statut.',providerName:'Connecteur',endpoint:'Point de terminaison',access:'Accès',lastCheck:'Dernier contrôle',none:'Non contrôlé',eventCreated:'Création',eventUpdated:'Modification',eventStatus:'Changement de statut',environmentLabel:'Environnement',googleConnect:'Connecter avec Google',googleReconnect:'Reconnecter Google',googleStarting:'Ouverture de Google…',googleStartError:'Impossible de démarrer la connexion Google.',googleCallbackSuccess:'Connexion Google vérifiée. Le service a répondu à un appel API.',googleCallbackNeedsSetup:'Google a autorisé le compte, mais l’API n’a pas confirmé l’accès. Vérifiez l’API activée et les autorisations du compte.',googleCallbackError:'La connexion Google n’a pas abouti.',googleOAuthHint:'La connexion directe nécessite le client OAuth Google et la fonction serveur hx-google-oauth configurés dans Supabase.',googleOAuthReady:'OAuth direct',googleConnectedLabel:'Connecté',googleConfiguredLabel:'Autorisations enregistrées',googleNoPermission:'Droits de gestion requis pour connecter ce service.',googleTest:'Tester la connexion',googleTestRunning:'Test en cours…',googleTestSuccess:'Connexion au service Google confirmée.',googleTestError:'Le test Google a échoué.',accessTitle:'Accès à ce service',accessDescription:'Attribuez un niveau d’accès à chaque administrateur actif. Le mode individuel remplace les droits généraux pour ce connecteur.',accessMode:'Mode de permission',roleBased:'Droits selon les rôles',explicit:'Droits individuels',accessNone:'Aucun accès',accessRead:'Lecture',accessManage:'Gestion',accessLoading:'Chargement des administrateurs…',accessEmpty:'Aucun administrateur actif.',accessSaveError:'Impossible d’enregistrer ce droit.',accessSaved:'Droit d’accès enregistré.',accessManageButton:'Gérer les accès',accessModeWarning:'En mode individuel, seuls les administrateurs explicitement autorisés et le Super Admin peuvent accéder à ce service.',permissionModeRole:'Accès par rôle',permissionModeExplicit:'Accès individuel',
  },
  en:{
    title:'Integration Hub',intro:'Connect external services to HORIZONXPERT and manage their permissions, availability and technical events.',refresh:'Refresh',loading:'Loading registry…',noConnection:'Supabase connection unavailable.',missingTable:'The integration registry is not installed yet. Run supabase/manual/HX_INTEGRATION_HUB_SETUP.sql in the HORIZONXPERT Supabase project.',loadError:'Unable to load the registry.',
    add:'Add integration',registered:'Registered integrations',connected:'Verified connectors',pending:'In preparation',disabled:'Disabled',configured:'Encrypted credentials · not tested',checkConfig:'Check configuration',checkingConfig:'Checking…',checks:'Recent checks',noChecks:'No checks recorded.',runtimeMissing:'The hx-integration-runtime Edge Function is not deployed or reachable. Deploy it and verify HX_ALLOWED_ORIGINS in Supabase secrets.',runtimeEncryptionMissing:'The server function responds, but HX_INTEGRATION_ENCRYPTION_KEY is missing or invalid. Do not store credentials until it is corrected.',checkError:'Unable to check configuration.',scope:'Scope',groupScope:'Group',coreTitle:'HORIZONXPERT Supabase core',coreText:'Read-only check of the session and administrator profile.',test:'Test connection',testing:'Testing…',coreOk:'Auth connection and profile read confirmed.',coreFail:'The connection check failed.',
    catalogue:'Integration catalogue',catalogueText:'Google Analytics 4, Search Console and Google Business Profile have a direct OAuth flow. Other providers will be activated progressively with their own APIs and permissions.',register:'Prepare record',records:'Connection registry',empty:'No integrations registered.',events:'Recent events',noEvents:'No events recorded.',secure:'Credential security',secureText:'Credentials are never stored in the browser or client-readable tables. The runtime encrypts them server-side with AES-256-GCM. Their presence does not mean the provider has been connected or tested.',readOnly:'Preparation only',readOnlyNote:'OAuth tokens and credentials are encrypted server-side. The browser never receives a secret. A connection is marked active only after a successful provider API call.',
    search:'Search providers…',allCategories:'All categories',noMatches:'No provider matches this search.',catalogFallback:'Local fallback catalogue displayed. Apply the V2.4.5 migration to load the catalogue from Supabase.',planned:'Connector to be developed',accountRequired:'Provider account required',approvalRequired:'Provider approval required',accountApproval:'Account and approval required',customPrerequisite:'Prerequisites to review',docs:'Official documentation',auth:'Planned authentication',prerequisite:'Prerequisite',
    formTitle:'Prepare an integration',provider:'Provider',name:'Connection name',url:'HTTPS service URL',account:'Account or workspace',environment:'Environment',development:'Development',staging:'Staging',production:'Production',cancel:'Cancel',save:'Save record',saving:'Saving…',nameRequired:'Enter a name for this connection.',urlInvalid:'Use a valid HTTPS URL without username, password, query parameters or fragment.',urlRequired:'An HTTPS URL is required for this provider.',saved:'Record created. No secret, token or external access was activated.',saveError:'Unable to save this integration.',draft:'Draft',awaiting:'Credentials to be configured server-side',statusConnected:'Server-verified connector',statusError:'Connection error',statusDisabled:'Disabled',statusConfigured:'Encrypted credentials · connection not tested',markAwaiting:'Mark for configuration',disable:'Disable',enable:'Re-enable',updated:'Status updated.',updateError:'Unable to update status.',providerName:'Connector',endpoint:'Endpoint',access:'Access',lastCheck:'Last check',none:'Not checked',eventCreated:'Created',eventUpdated:'Updated',eventStatus:'Status changed',environmentLabel:'Environment',googleConnect:'Connect with Google',googleReconnect:'Reconnect Google',googleStarting:'Opening Google…',googleStartError:'Unable to start Google connection.',googleCallbackSuccess:'Google connection verified. The provider API responded.',googleCallbackNeedsSetup:'Google authorized the account, but the API did not confirm access. Check the enabled API and account permissions.',googleCallbackError:'Google connection was not completed.',googleOAuthHint:'Direct connection requires a Google OAuth client and the hx-google-oauth server function configured in Supabase.',googleOAuthReady:'Direct OAuth',googleConnectedLabel:'Connected',googleConfiguredLabel:'Permissions saved',googleNoPermission:'Integration-management permission is required to connect this service.',googleTest:'Test connection',googleTestRunning:'Testing…',googleTestSuccess:'Google service connection confirmed.',googleTestError:'Google connection test failed.',accessTitle:'Service access',accessDescription:'Assign an access level to each active administrator. Individual mode replaces global role permissions for this connector.',accessMode:'Permission mode',roleBased:'Role-based access',explicit:'Individual access',accessNone:'No access',accessRead:'Read',accessManage:'Manage',accessLoading:'Loading administrators…',accessEmpty:'No active administrators.',accessSaveError:'Unable to save this access right.',accessSaved:'Access right saved.',accessManageButton:'Manage access',accessModeWarning:'In individual mode, only explicitly authorized administrators and the Super Admin can access this service.',permissionModeRole:'Role-based access',permissionModeExplicit:'Individual access',
  }
};

function dateLabel(value:string|null,locale:string){
  if(!value)return '—';
  try{return new Intl.DateTimeFormat(locale==='fr'?'fr-FR':'en-GB',{dateStyle:'medium',timeStyle:'short'}).format(new Date(value));}
  catch{return value;}
}
function safeHttpsUrl(value:string):string|null{
  const raw=value.trim();if(!raw)return null;
  try{const parsed=new URL(raw);if(parsed.protocol!=='https:'||parsed.username||parsed.password||parsed.search||parsed.hash)return null;return `${parsed.origin}${parsed.pathname.replace(/\/$/,'')}`;}
  catch{return null;}
}
function statusLabel(status:IntegrationStatus,c:typeof COPY.fr){
  if(status==='connected')return c.statusConnected;if(status==='error')return c.statusError;if(status==='disabled')return c.statusDisabled;if(status==='credentials_configured')return c.statusConfigured;if(status==='awaiting_credentials')return c.awaiting;return c.draft;
}
function authLabel(method:AuthMethod,fr:boolean){
  const labels:Record<AuthMethod,[string,string]>={oauth2:['OAuth 2.0','OAuth 2.0'],api_key:[fr?'Clé API côté serveur':'Server-side API key',fr?'Clé API côté serveur':'Server-side API key'],merchant_api:[fr?'Identifiants marchands':'Merchant credentials',fr?'Identifiants marchands':'Merchant credentials'],service_account:[fr?'Compte de service':'Service account',fr?'Compte de service':'Service account'],signed_webhook:[fr?'Webhook signé':'Signed webhook',fr?'Webhook signé':'Signed webhook'],oauth2_or_api_key:['OAuth 2.0 / API key','OAuth 2.0 / API key'],custom:[fr?'À définir':'To be defined',fr?'À définir':'To be defined']};
  return labels[method][0];
}
function prerequisiteLabel(value:ProviderPrerequisite,c:typeof COPY.fr){
  if(value==='approval_required')return c.approvalRequired;if(value==='account_and_approval')return c.accountApproval;if(value==='custom')return c.customPrerequisite;return c.accountRequired;
}
function categoryIcon(category:string){
  const v=category.toLowerCase();
  if(v.includes('google')||v.includes('visibilité'))return Globe2;
  if(v.includes('réseaux')||v.includes('communication'))return MessageCircle;
  if(v.includes('commerce')||v.includes('paiements'))return CreditCard;
  if(v.includes('productivité'))return Mail;
  if(v.includes('ia'))return Sparkles;
  if(v.includes('infrastructure'))return ShieldCheck;
  if(v.includes('données')||v.includes('bi'))return BarChart3;
  if(v.includes('erp'))return ShoppingCart;
  if(v.includes('logistique'))return MapPin;
  return Activity;
}

export default function AdminIntegrationHub({locale,userId,canManage,canManageAccess}:{locale:string;userId:string;canManage:boolean;canManageAccess:boolean}){
  const c=COPY[locale==='fr'?'fr':'en'];const fr=locale==='fr';
  const [items,setItems]=useState<IntegrationRow[]>([]);const [events,setEvents]=useState<IntegrationEvent[]>([]);const [checks,setChecks]=useState<IntegrationCheck[]>([]);const [runtimeAvailable,setRuntimeAvailable]=useState(false);const [runtimeEncryptionReady,setRuntimeEncryptionReady]=useState(false);
  const [manageAccess,setManageAccess]=useState<Record<string,boolean>>({});const [accessTarget,setAccessTarget]=useState<IntegrationRow|null>(null);const [accessUsers,setAccessUsers]=useState<IntegrationAccessUser[]>([]);const [accessLoading,setAccessLoading]=useState(false);const [accessBusyUser,setAccessBusyUser]=useState<string|null>(null);const [accessMode,setAccessMode]=useState<'role_based'|'explicit'>('role_based');
  const [providers,setProviders]=useState<ProviderCatalogRow[]>(FALLBACK_PROVIDERS);const [catalogFallback,setCatalogFallback]=useState(false);
  const [loading,setLoading]=useState(true);const [saving,setSaving]=useState(false);const [busyId,setBusyId]=useState<string|null>(null);
  const [error,setError]=useState('');const [notice,setNotice]=useState('');
  const [coreState,setCoreState]=useState<'idle'|'checking'|'ok'|'error'>('idle');const [coreMessage,setCoreMessage]=useState('');
  const [formOpen,setFormOpen]=useState(false);const [provider,setProvider]=useState<ProviderCode>('woocommerce');
  const [displayName,setDisplayName]=useState('WooCommerce');const [baseUrl,setBaseUrl]=useState('');const [accountLabel,setAccountLabel]=useState('');
  const [environment,setEnvironment]=useState<IntegrationEnvironment>('development');const [catalogQuery,setCatalogQuery]=useState('');const [categoryFilter,setCategoryFilter]=useState('all');

  const load=useCallback(async()=>{
    // Capture the initialized client in a local constant so TypeScript can
    // preserve the null check inside asynchronous callbacks below.
    const client=supabase;
    if(!client){setItems([]);setEvents([]);setProviders(FALLBACK_PROVIDERS);setCatalogFallback(true);setError(c.noConnection);setLoading(false);return;}
    setLoading(true);setError('');
    const [registryResult,eventResult,catalogResult,checkResult]=await Promise.all([
      client.from('hx_integrations').select('id,provider_code,display_name,base_url,account_label,environment,access_mode,status,scope_type,scope_id,permission_mode,last_checked_at,last_success_at,created_at,updated_at').order('created_at',{ascending:false}),
      client.from('hx_integration_events').select('id,integration_id,event_type,summary,created_at').order('created_at',{ascending:false}).limit(8),
      client.from('hx_integration_catalog').select('code,display_name,category,description_fr,description_en,auth_method,documentation_url,requires_url,provider_prerequisite,setup_note_fr,setup_note_en,sort_order,is_active').eq('is_active',true).order('sort_order',{ascending:true}),
      client.from('hx_integration_checks').select('id,integration_id,provider_code,check_type,status,safe_message,created_at').order('created_at',{ascending:false}).limit(8)
    ]);
    if(registryResult.error){
      const message=registryResult.error.message||'';
      if(/scope_type|scope_id/i.test(message)){
        const legacyResult=await client.from('hx_integrations').select('id,provider_code,display_name,base_url,account_label,environment,access_mode,status,last_checked_at,last_success_at,created_at,updated_at').order('created_at',{ascending:false});
        if(legacyResult.error){setItems([]);setError(`${c.loadError} ${legacyResult.error.message}`);}
        else{const records=(legacyResult.data||[]).map(item=>({...item,scope_type:'global',scope_id:'',permission_mode:'role_based'})) as IntegrationRow[];setItems(records);setManageAccess(Object.fromEntries(records.map(item=>[item.id,canManage])));}
      }else{
        setItems([]);setEvents([]);
        setError(registryResult.error.code==='42P01'||/does not exist|schema cache/i.test(message)?c.missingTable:`${c.loadError} ${message}`);
      }
      if(eventResult.error){setEvents([]);}else setEvents((eventResult.data||[]) as IntegrationEvent[]);
    }else{
      const records=(registryResult.data||[]) as IntegrationRow[];
      setItems(records);
      const accessResults=await Promise.all(records.map(async item=>{
        const {data,error}=await client.rpc('hx_can_access_integration',{_integration_id:item.id,_required_level:'manage'});
        return [item.id,!error&&data===true] as const;
      }));
      setManageAccess(Object.fromEntries(accessResults));
      if(eventResult.error){setEvents([]);setError(`${c.loadError} ${eventResult.error.message}`);}else setEvents((eventResult.data||[]) as IntegrationEvent[]);
    }
    if(catalogResult.error||!catalogResult.data?.length){setProviders(FALLBACK_PROVIDERS);setCatalogFallback(true);}
    else{setProviders(catalogResult.data as ProviderCatalogRow[]);setCatalogFallback(false);}
    if(checkResult.error){setChecks([]);}
    else{setChecks((checkResult.data||[]) as IntegrationCheck[]);}
    // A readable checks table does not prove that the Edge Function is deployed.
    // Probe the authenticated runtime explicitly before enabling server actions.
    try{
      const {data:health,error:healthError}=await client.functions.invoke('hx-integration-runtime',{body:{action:'health'}});
      const ready=!healthError&&health?.ok===true&&health?.ready===true;
      setRuntimeAvailable(ready);
      setRuntimeEncryptionReady(ready&&health?.encryption_ready===true);
    }catch{
      setRuntimeAvailable(false);
      setRuntimeEncryptionReady(false);
    }
    setLoading(false);
  },[c.loadError,c.missingTable,c.noConnection,canManage]);

  useEffect(()=>{void load();},[load]);
  useEffect(()=>{
    const params=new URLSearchParams(window.location.search);
    const result=params.get('hx_google_oauth');
    if(!result)return;
    if(result==='success')setNotice(c.googleCallbackSuccess);
    else if(result==='needs_setup')setError(`${c.googleCallbackNeedsSetup}${params.get('code')?` (${params.get('code')})`:''}`);
    else setError(`${c.googleCallbackError}${params.get('code')?` (${params.get('code')})`:''}`);
    ['hx_google_oauth','provider','code'].forEach(key=>params.delete(key));
    const query=params.toString();
    window.history.replaceState({},'',`${window.location.pathname}${query?`?${query}`:''}${window.location.hash}`);
    void load();
  },[c.googleCallbackError,c.googleCallbackNeedsSetup,c.googleCallbackSuccess,load]);
  const connectedCount=useMemo(()=>items.filter(item=>item.status==='connected').length,[items]);
  const pendingCount=useMemo(()=>items.filter(item=>item.status==='draft'||item.status==='awaiting_credentials'||item.status==='credentials_configured').length,[items]);
  const disabledCount=useMemo(()=>items.filter(item=>item.status==='disabled').length,[items]);
  const categories=useMemo(()=>Array.from(new Set(providers.map(item=>item.category))).sort((a,b)=>a.localeCompare(b,fr?'fr':'en')),[providers,fr]);
  const filteredProviders=useMemo(()=>providers.filter(item=>{
    const q=catalogQuery.trim().toLocaleLowerCase(fr?'fr':'en');
    const matchesCategory=categoryFilter==='all'||item.category===categoryFilter;
    const matchesQuery=!q||[item.display_name,item.category,item.description_fr,item.description_en].some(value=>value.toLocaleLowerCase(fr?'fr':'en').includes(q));
    return matchesCategory&&matchesQuery;
  }),[providers,catalogQuery,categoryFilter,fr]);

  async function testCoreConnection(){
    if(!supabase){setCoreState('error');setCoreMessage(c.noConnection);return;}
    setCoreState('checking');setCoreMessage('');
    try{
      const {data:{session},error:sessionError}=await supabase.auth.getSession();if(sessionError)throw sessionError;
      if(!session)throw new Error(fr?'Aucune session administrateur active.':'No active administrator session.');
      const {data,error:profileError}=await supabase.from('hx_admin_profiles').select('user_id').eq('user_id',userId).maybeSingle();
      if(profileError)throw profileError;if(!data)throw new Error(fr?'Le profil administrateur est introuvable.':'Administrator profile was not found.');
      setCoreState('ok');setCoreMessage(c.coreOk);
    }catch(err){setCoreState('error');setCoreMessage(err instanceof Error?err.message:c.coreFail);}
  }
  function openForm(nextProvider:ProviderCode='woocommerce'){
    const item=providers.find(entry=>entry.code===nextProvider)||FALLBACK_PROVIDERS.find(entry=>entry.code===nextProvider)||FALLBACK_PROVIDERS[0];
    setProvider(item.code);setDisplayName(item.display_name);setBaseUrl('');setAccountLabel('');setEnvironment('development');setError('');setNotice('');setFormOpen(true);
  }
  async function createIntegration(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(!supabase||!canManage||saving)return;
    if((['google_analytics','google_search_console','google_business_profile'] as string[]).includes(provider)){setError(c.googleNoPermission);return;}
    const providerInfo=providers.find(entry=>entry.code===provider)||FALLBACK_PROVIDERS.find(entry=>entry.code===provider);
    const name=displayName.trim();if(!name){setError(c.nameRequired);return;}
    const normalizedUrl=safeHttpsUrl(baseUrl);
    if(providerInfo?.requires_url&&!normalizedUrl){setError(baseUrl.trim()?c.urlInvalid:c.urlRequired);return;}
    if(baseUrl.trim()&&!normalizedUrl){setError(c.urlInvalid);return;}
    setSaving(true);setError('');setNotice('');
    const {error:insertError}=await supabase.from('hx_integrations').insert({provider_code:provider,display_name:name,base_url:normalizedUrl,account_label:accountLabel.trim()||null,environment,access_mode:'read_only',status:'draft',scope_type:'global',scope_id:'',permission_mode:'explicit',created_by:userId,updated_by:userId});
    if(insertError)setError(`${c.saveError} ${insertError.message}`);else{setNotice(c.saved);setFormOpen(false);await load();}
    setSaving(false);
  }
  async function startGoogleOAuth(providerCode:'google_analytics'|'google_search_console'|'google_business_profile'){
    if(!supabase||busyId)return;
    const currentIntegration=items.find(item=>item.provider_code===providerCode);
    if(currentIntegration?!manageAccess[currentIntegration.id]:!(canManage&&canManageAccess))return;
    const busyKey=`google:${providerCode}`;
    setBusyId(busyKey);setError('');setNotice('');
    try{
      let integration=items.find(item=>item.provider_code===providerCode);
      if(!integration){
        const providerInfo=providers.find(item=>item.code===providerCode)||FALLBACK_PROVIDERS.find(item=>item.code===providerCode);
        const {data,error:createError}=await supabase.from('hx_integrations').insert({
          provider_code:providerCode,
          display_name:providerInfo?.display_name||providerCode,
          base_url:null,
          account_label:null,
          environment:'development',
          access_mode:'read_only',
          status:'draft',
          scope_type:'global',
          scope_id:'',
          permission_mode:'explicit',
          created_by:userId,
          updated_by:userId
        }).select('id,provider_code,display_name,base_url,account_label,environment,access_mode,status,scope_type,scope_id,permission_mode,last_checked_at,last_success_at,created_at,updated_at').single();
        if(createError||!data)throw new Error(createError?.message||'INTEGRATION_CREATE_FAILED');
        integration=data as IntegrationRow;
      }else if(integration.status==='disabled'){
        const {data,error:enableError}=await supabase.from('hx_integrations').update({status:'draft',updated_by:userId}).eq('id',integration.id).select('id').maybeSingle();
        if(enableError||!data)throw new Error(enableError?.message||'INTEGRATION_REENABLE_FAILED');
      }
      const {data,error:invokeError}=await supabase.functions.invoke('hx-google-oauth',{body:{action:'start',integration_id:integration.id}});
      if(invokeError)throw new Error(invokeError.message||'GOOGLE_OAUTH_START_FAILED');
      if(typeof data?.authorization_url!=='string'||!data.authorization_url.startsWith('https://accounts.google.com/'))throw new Error(String(data?.code||'GOOGLE_OAUTH_NOT_CONFIGURED'));
      window.location.assign(data.authorization_url);
      return;
    }catch(err){
      setError(`${c.googleStartError} ${err instanceof Error?err.message:'GOOGLE_OAUTH_START_FAILED'}`);
      setBusyId(null);
      return;
    }
  }
  async function checkConfiguration(item:IntegrationRow){
    if(!supabase||manageAccess[item.id]!==true||busyId||!runtimeAvailable)return;
    setBusyId(item.id);setError('');setNotice('');
    try{
      const {data,error:invokeError}=await supabase.functions.invoke('hx-integration-runtime',{body:{action:'check_configuration',integration_id:item.id}});
      if(invokeError){setError(`${c.checkError} ${invokeError.message}`);}
      else if(data?.ok){setNotice(data.message||c.updated);await load();}
      else{setError(`${c.checkError} ${String(data?.code||'RUNTIME_ERROR')}`);}
    }catch(err){setError(`${c.checkError} ${err instanceof Error?err.message:'RUNTIME_ERROR'}`);}
    setBusyId(null);
  }

  async function testGoogleConnection(item:IntegrationRow){
    if(!supabase||manageAccess[item.id]!==true||busyId)return;
    setBusyId(`test:${item.id}`);setError('');setNotice('');
    try{
      const {data,error:invokeError}=await supabase.functions.invoke('hx-google-oauth',{body:{action:'test',integration_id:item.id}});
      if(invokeError)throw new Error(invokeError.message||'GOOGLE_TEST_FAILED');
      if(!data?.ok){await load();throw new Error(String(data?.code||'GOOGLE_TEST_FAILED'));}
      setNotice(data.message||c.googleTestSuccess);await load();
    }catch(err){setError(`${c.googleTestError} ${err instanceof Error?err.message:'GOOGLE_TEST_FAILED'}`);}
    setBusyId(null);
  }

  async function openAccessManager(item:IntegrationRow){
    if(!supabase||!canManageAccess)return;
    setAccessTarget(item);setAccessMode(item.permission_mode||'role_based');setAccessUsers([]);setAccessLoading(true);setError('');
    const {data,error:accessError}=await supabase.rpc('hx_list_integration_user_access',{_integration_id:item.id});
    if(accessError){setError(`${c.accessSaveError} ${accessError.message}`);setAccessUsers([]);}
    else setAccessUsers((data||[]) as IntegrationAccessUser[]);
    setAccessLoading(false);
  }

  async function saveAccessMode(nextMode:'role_based'|'explicit'){
    if(!supabase||!accessTarget||!canManageAccess)return;
    setAccessBusyUser('mode');setError('');setNotice('');
    const {data,error:modeError}=await supabase.rpc('hx_set_integration_permission_mode',{_integration_id:accessTarget.id,_permission_mode:nextMode});
    if(modeError){setError(`${c.accessSaveError} ${modeError.message}`);}
    else{setAccessMode((data||nextMode) as 'role_based'|'explicit');setNotice(c.accessSaved);await load();}
    setAccessBusyUser(null);
  }

  async function saveUserAccess(targetUserId:string,level:'none'|'read'|'manage'){
    if(!supabase||!accessTarget||!canManageAccess)return;
    setAccessBusyUser(targetUserId);setError('');setNotice('');
    const {error:saveError}=await supabase.rpc('hx_set_integration_user_access',{_integration_id:accessTarget.id,_target_user_id:targetUserId,_access_level:level,_expires_at:null});
    if(saveError){setError(`${c.accessSaveError} ${saveError.message}`);}
    else{
      setAccessUsers(current=>current.map(user=>user.user_id===targetUserId?{...user,access_level:level,is_active:level!=='none'}:user));
      setNotice(c.accessSaved);await load();
    }
    setAccessBusyUser(null);
  }

  async function updateStatus(item:IntegrationRow,nextStatus:IntegrationStatus){
    if(!supabase||manageAccess[item.id]!==true||busyId)return;if(nextStatus==='connected'||nextStatus==='error')return;
    setBusyId(item.id);setError('');setNotice('');
    const {data,error:updateError}=await supabase.from('hx_integrations').update({status:nextStatus,updated_by:userId}).eq('id',item.id).select('id').maybeSingle();
    if(updateError||!data)setError(`${c.updateError}${updateError?.message?` ${updateError.message}`:''}`);else{setNotice(c.updated);await load();}
    setBusyId(null);
  }

  return <section className="hx-admin-data-panel hx-integration-hub">
    <AdminApiKeysPanel locale={locale} userId={userId} canManage={canManage} />
    <div className="hx-admin-section-heading">
      <div><span className="hx-admin-kicker">HORIZONXPERT / PLATFORM SERVICES</span><h2>{c.title}</h2><p>{c.intro}</p></div>
      <div className="hx-integration-heading-actions"><button type="button" className="hx-integration-refresh" onClick={()=>void load()} disabled={loading}><RefreshCw size={15} className={loading?'hx-spin':''}/>{c.refresh}</button>{canManage&&<button type="button" className="hx-integration-primary" onClick={()=>openForm()}><Plus size={16}/>{c.add}</button>}</div>
    </div>
    {error&&<p className="hx-admin-error" role="alert">{error}</p>}{notice&&<p className="hx-admin-success" role="status">{notice}</p>}
    {!runtimeAvailable&&<p className="hx-integration-runtime-warning" role="status">{c.runtimeMissing}</p>}{runtimeAvailable&&!runtimeEncryptionReady&&<p className="hx-integration-runtime-warning" role="status">{c.runtimeEncryptionMissing}</p>}
    <div className="hx-integration-stats">
      <article><span>{c.registered}</span><strong>{items.length}</strong><small>{fr?'Fiches dans le registre':'Records in registry'}</small></article>
      <article><span>{c.connected}</span><strong>{connectedCount}</strong><small>{fr?'Vérification serveur requise':'Server verification required'}</small></article>
      <article><span>{c.pending}</span><strong>{pendingCount}</strong><small>{fr?'Brouillons et accès à configurer':'Drafts and credentials pending'}</small></article>
      <article><span>{c.disabled}</span><strong>{disabledCount}</strong><small>{fr?'Connexions désactivées':'Disabled connections'}</small></article>
    </div>
    <article className={`hx-integration-core-card state-${coreState}`}>
      <div className="hx-integration-core-icon"><Cloud size={22}/></div>
      <div className="hx-integration-core-copy"><span className="hx-integration-overline">{fr?'CONNECTEUR INTERNE · LECTURE SEULE':'INTERNAL CONNECTOR · READ ONLY'}</span><h3>{c.coreTitle}</h3><p>{c.coreText}</p>{coreMessage&&<small role="status">{coreMessage}</small>}</div>
      <div className="hx-integration-core-action"><span className={`hx-integration-health health-${coreState}`}>{coreState==='ok'?<CheckCircle2 size={14}/>:coreState==='error'?<WifiOff size={14}/>:coreState==='checking'?<LoaderCircle size={14} className="hx-spin"/>:<Wifi size={14}/>} {coreState==='ok'?(fr?'Vérifié':'Verified'):coreState==='error'?(fr?'À vérifier':'Check required'):coreState==='checking'?(fr?'Contrôle…':'Checking…'):(fr?'Non testé':'Not tested')}</span><button type="button" onClick={()=>void testCoreConnection()} disabled={coreState==='checking'}>{coreState==='checking'?c.testing:c.test}<ArrowRight size={14}/></button></div>
    </article>
    <div className="hx-integration-security-note"><span><LockKeyhole size={18}/></span><div><strong>{c.secure}</strong><p>{c.secureText}</p></div><ShieldCheck size={19}/></div>
    <div className="hx-integration-section-head"><div><span className="hx-admin-kicker">{fr?'FOURNISSEURS':'PROVIDERS'}</span><h3>{c.catalogue}</h3><p>{c.catalogueText}</p></div></div>
    {catalogFallback&&<p className="hx-integration-catalog-warning" role="status">{c.catalogFallback}</p>}
    <div className="hx-integration-catalog-toolbar">
      <label className="hx-integration-search"><Search size={16}/><input type="search" value={catalogQuery} onChange={event=>setCatalogQuery(event.target.value)} placeholder={c.search}/></label>
      <select value={categoryFilter} onChange={event=>setCategoryFilter(event.target.value)} aria-label={c.allCategories}><option value="all">{c.allCategories}</option>{categories.map(category=><option key={category} value={category}>{category}</option>)}</select>
      <span>{filteredProviders.length} / {providers.length}</span>
    </div>
    {filteredProviders.length===0?<p className="hx-admin-empty">{c.noMatches}</p>:<div className="hx-integration-provider-grid">
      {filteredProviders.map(item=>{
        const Icon=categoryIcon(item.category);
        const directGoogle=item.code==='google_analytics'||item.code==='google_search_console'||item.code==='google_business_profile';
        const existing=directGoogle?items.find(record=>record.provider_code===item.code&&record.status!=='disabled')||items.find(record=>record.provider_code===item.code):undefined;
        const googleBusy=busyId===`google:${item.code}`;
        const googleCanManage=existing?manageAccess[existing.id]===true:(canManage&&canManageAccess);
        return <article key={item.code} className={`hx-integration-provider-card${directGoogle?' is-direct-google':''}`}>
          <div className="hx-integration-provider-top"><span className="hx-integration-provider-icon">{directGoogle?<Globe2 size={19}/>:<Icon size={19}/>}</span><small>{item.category}</small></div>
          <h4>{item.display_name}</h4><p>{fr?item.description_fr:item.description_en}</p>
          <div className="hx-integration-provider-details"><span><strong>{c.auth}:</strong> {authLabel(item.auth_method,fr)}</span><span><strong>{c.prerequisite}:</strong> {prerequisiteLabel(item.provider_prerequisite,c)}</span></div>
          <div className="hx-integration-provider-foot">
            <span className={directGoogle?'hx-integration-oauth-ready':'hx-integration-planned'}>{directGoogle?<CheckCircle2 size={12}/>:<LockKeyhole size={12}/>}{directGoogle?c.googleOAuthReady:c.planned}</span>
            <div>
              {item.documentation_url&&<a href={item.documentation_url} target="_blank" rel="noreferrer" aria-label={`${c.docs}: ${item.display_name}`}><ExternalLink size={13}/></a>}
              {directGoogle&&existing?.status==='connected'&&<small className="hx-integration-connected-label"><CheckCircle2 size={12}/>{c.googleConnectedLabel}</small>}
              {directGoogle&&googleCanManage&&<button type="button" className="hx-integration-google-button" onClick={()=>void startGoogleOAuth(item.code as 'google_analytics'|'google_search_console'|'google_business_profile')} disabled={googleBusy||loading}>{googleBusy?<LoaderCircle size={13} className="hx-spin"/>:<Globe2 size={13}/>} {googleBusy?c.googleStarting:existing?.status==='connected'?c.googleReconnect:c.googleConnect}</button>}
              {directGoogle&&googleCanManage&&existing&&(existing.status==='connected'||existing.status==='credentials_configured')&&<button type="button" className="hx-integration-google-button" onClick={()=>void testGoogleConnection(existing)} disabled={busyId===`test:${existing.id}`}>{busyId===`test:${existing.id}`?<LoaderCircle size={13} className="hx-spin"/>:<ShieldCheck size={13}/>} {busyId===`test:${existing.id}`?c.googleTestRunning:c.googleTest}</button>}
              {directGoogle&&!googleCanManage&&<small className="hx-integration-connected-label">{c.googleNoPermission}</small>}
              {!directGoogle&&canManage&&<button type="button" onClick={()=>openForm(item.code)}>{c.register}<ArrowRight size={13}/></button>}
            </div>
          </div>
          {directGoogle&&<p className="hx-integration-provider-status">{existing?.status==='connected'?`${c.googleConnectedLabel} · ${existing.account_label||'Google'}`:existing?.status==='credentials_configured'?c.googleConfiguredLabel:c.googleOAuthHint}</p>}
        </article>;
      })}
    </div>}
    <div className="hx-integration-section-head"><div><span className="hx-admin-kicker">{fr?'CONNEXIONS RÉFÉRENCÉES':'REGISTERED CONNECTIONS'}</span><h3>{c.records}</h3></div></div>
    {loading?<div className="hx-admin-loading"><LoaderCircle className="hx-spin"/><span>{c.loading}</span></div>:items.length===0?<p className="hx-admin-empty">{c.empty}</p>:<div className="hx-integration-record-list">
      {items.map(item=>{const providerInfo=providers.find(entry=>entry.code===item.provider_code)||FALLBACK_PROVIDERS.find(entry=>entry.code===item.provider_code);const safeBaseUrl=item.base_url?safeHttpsUrl(item.base_url):null;const latestCheck=checks.find(check=>check.integration_id===item.id);return <article key={item.id} className="hx-integration-record">
        <div className="hx-integration-record-main"><span className="hx-integration-provider-icon"><Unplug size={18}/></span><div><strong>{item.display_name}</strong><small>{providerInfo?.display_name||item.provider_code}{item.account_label?` · ${item.account_label}`:''}</small>{safeBaseUrl&&<a href={safeBaseUrl} target="_blank" rel="noreferrer">{safeBaseUrl}<ExternalLink size={11}/></a>}</div></div>
        <div className="hx-integration-record-meta"><span className={`hx-integration-status status-${item.status}`}>{statusLabel(item.status,c)}</span><small>{c.environmentLabel}: {item.environment==='development'?c.development:item.environment==='staging'?c.staging:c.production}</small><small>{c.scope}: {item.scope_type==='global'?c.groupScope:item.scope_type}</small><small>{c.access}: {c.readOnly}</small><small>{item.permission_mode==='explicit'?c.permissionModeExplicit:c.permissionModeRole}</small><small>{c.lastCheck}: {dateLabel(latestCheck?.created_at||item.last_checked_at,locale)}</small></div>
        <div className="hx-integration-record-actions">{canManageAccess&&<button type="button" onClick={()=>void openAccessManager(item)}><Users size={13}/>{c.accessManageButton}</button>}{manageAccess[item.id]===true&&(['google_analytics','google_search_console','google_business_profile'] as string[]).includes(item.provider_code)&&(item.status==='connected'||item.status==='credentials_configured')&&<button type="button" onClick={()=>void testGoogleConnection(item)} disabled={busyId===`test:${item.id}`}>{busyId===`test:${item.id}`?<LoaderCircle size={13} className="hx-spin"/>:<ShieldCheck size={13}/>} {c.googleTest}</button>}{manageAccess[item.id]===true&&item.status!=='disabled'&&<button type="button" onClick={()=>void checkConfiguration(item)} disabled={busyId===item.id||!runtimeAvailable}>{busyId===item.id?<LoaderCircle size={13} className="hx-spin"/>:<ShieldCheck size={13}/>} {c.checkConfig}</button>}{manageAccess[item.id]===true&&item.status!=='disabled'&&item.status!=='connected'&&item.status!=='credentials_configured'&&<button type="button" onClick={()=>void updateStatus(item,'awaiting_credentials')} disabled={busyId===item.id}>{busyId===item.id?<LoaderCircle size={13} className="hx-spin"/>:<KeyRound size={13}/>} {c.markAwaiting}</button>}{manageAccess[item.id]===true&&item.status==='disabled'&&<button type="button" onClick={()=>void updateStatus(item,'draft')} disabled={busyId===item.id}>{c.enable}</button>}{manageAccess[item.id]===true&&item.status!=='disabled'&&<button type="button" className="is-danger" onClick={()=>void updateStatus(item,'disabled')} disabled={busyId===item.id}><X size={13}/>{c.disable}</button>}</div>
      </article>;})}
    </div>}
    <div className="hx-integration-section-head"><div><span className="hx-admin-kicker">{fr?'CONTRÔLES TECHNIQUES':'TECHNICAL CHECKS'}</span><h3>{c.checks}</h3><p>{fr?'Ces contrôles vérifient uniquement la préparation et la présence des identifiants chiffrés. Ils ne contactent pas les fournisseurs.':'These checks only verify setup and the presence of encrypted credentials. They do not contact providers.'}</p></div></div>
    {checks.length===0?<p className="hx-admin-empty">{c.noChecks}</p>:<div className="hx-integration-check-list">{checks.map(check=>{const linked=items.find(item=>item.id===check.integration_id);return <article key={check.id}><span className={`hx-integration-check-state check-${check.status}`}>{check.status==='succeeded'?<CheckCircle2 size={14}/>:check.status==='failed'?<WifiOff size={14}/>:<Clock3 size={14}/>}</span><div><strong>{linked?.display_name||check.provider_code}</strong><small>{check.check_type==='configuration'?(fr?'Contrôle de configuration':'Configuration check'):check.check_type} · {dateLabel(check.created_at,locale)}</small><p>{check.safe_message}</p></div></article>;})}</div>}
    <div className="hx-integration-section-head"><div><span className="hx-admin-kicker">{fr?'TRAÇABILITÉ':'TRACEABILITY'}</span><h3>{c.events}</h3></div></div>
    {events.length===0?<p className="hx-admin-empty">{c.noEvents}</p>:<div className="hx-integration-event-list">{events.map(event=><article key={event.id}><span><Clock3 size={15}/></span><div><strong>{event.summary}</strong><small>{event.event_type==='created'?c.eventCreated:event.event_type==='status_changed'?c.eventStatus:c.eventUpdated} · {dateLabel(event.created_at,locale)}</small></div></article>)}</div>}
    {formOpen&&<div className="hx-integration-modal-backdrop" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setFormOpen(false);}}><section className="hx-integration-modal" role="dialog" aria-modal="true" aria-labelledby="hx-integration-form-title"><div className="hx-integration-modal-head"><div><span className="hx-admin-kicker">HORIZONXPERT / CONNECTOR SETUP</span><h3 id="hx-integration-form-title">{c.formTitle}</h3></div><button type="button" onClick={()=>setFormOpen(false)} aria-label={c.cancel}><X size={19}/></button></div>
      <form onSubmit={createIntegration}>
        <label>{c.provider}<select value={provider} onChange={event=>{const next=event.target.value as ProviderCode;setProvider(next);setDisplayName(providers.find(item=>item.code===next)?.display_name||FALLBACK_PROVIDERS.find(item=>item.code===next)?.display_name||'');}}>{providers.filter(item=>!(['google_analytics','google_search_console','google_business_profile'] as string[]).includes(item.code)).map(item=><option key={item.code} value={item.code}>{item.display_name}</option>)}</select></label>
        <label>{c.name}<input value={displayName} onChange={event=>setDisplayName(event.target.value)} maxLength={100} required/></label>
        <label>{c.url}<input value={baseUrl} onChange={event=>setBaseUrl(event.target.value)} placeholder="https://example.com" type="url" autoComplete="url"/></label>
        <label>{c.account}<input value={accountLabel} onChange={event=>setAccountLabel(event.target.value)} maxLength={120}/></label>
        <label>{c.environment}<select value={environment} onChange={event=>setEnvironment(event.target.value as IntegrationEnvironment)}><option value="development">{c.development}</option><option value="staging">{c.staging}</option><option value="production">{c.production}</option></select></label>
        <div className="hx-integration-readonly-choice"><ShieldCheck size={16}/><div><strong>{c.readOnly}</strong><small>{c.readOnlyNote}</small></div></div>
        <div className="hx-integration-modal-actions"><button type="button" className="hx-integration-cancel" onClick={()=>setFormOpen(false)}>{c.cancel}</button><button type="submit" className="hx-integration-primary" disabled={saving}>{saving?<LoaderCircle size={15} className="hx-spin"/>:<Plus size={15}/>} {saving?c.saving:c.save}</button></div>
      </form>
    </section></div>}
    {accessTarget&&canManageAccess&&<div className="hx-integration-modal-backdrop" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setAccessTarget(null);}}><section className="hx-integration-modal hx-integration-access-modal" role="dialog" aria-modal="true" aria-labelledby="hx-integration-access-title"><div className="hx-integration-modal-head"><div><span className="hx-admin-kicker">HORIZONXPERT / ACCESS CONTROL</span><h3 id="hx-integration-access-title">{c.accessTitle} · {accessTarget.display_name}</h3><p>{c.accessDescription}</p></div><button type="button" onClick={()=>setAccessTarget(null)} aria-label={c.cancel}><X size={19}/></button></div>
      <label className="hx-integration-access-mode">{c.accessMode}<select value={accessMode} onChange={event=>void saveAccessMode(event.target.value as 'role_based'|'explicit')} disabled={accessBusyUser==='mode'}><option value="role_based">{c.roleBased}</option><option value="explicit">{c.explicit}</option></select></label>
      {accessMode==='explicit'&&<p className="hx-integration-access-warning"><ShieldCheck size={14}/>{c.accessModeWarning}</p>}
      {accessLoading?<p className="hx-admin-empty">{c.accessLoading}</p>:accessUsers.length===0?<p className="hx-admin-empty">{c.accessEmpty}</p>:<div className="hx-integration-access-list">{accessUsers.map(user=><div className="hx-integration-access-row" key={user.user_id}><div><strong>{user.full_name||user.email}</strong><small>{user.email} · {user.admin_role}</small></div><select aria-label={`${c.accessTitle}: ${user.email}`} value={user.access_level} onChange={event=>void saveUserAccess(user.user_id,event.target.value as 'none'|'read'|'manage')} disabled={accessBusyUser===user.user_id}><option value="none">{c.accessNone}</option><option value="read">{c.accessRead}</option><option value="manage">{c.accessManage}</option></select></div>)}</div>}
      <div className="hx-integration-modal-actions"><button type="button" className="hx-integration-cancel" onClick={()=>setAccessTarget(null)}>{c.cancel}</button></div>
    </section></div>}
  </section>;
}
