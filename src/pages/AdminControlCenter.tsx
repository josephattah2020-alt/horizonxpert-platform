import {useCallback,useEffect,useRef,useState,type ChangeEvent,type FormEvent} from 'react';
import type {Session} from '@supabase/supabase-js';
import {
  Activity,
  Bot,
  Camera,
  Boxes,
  Building2,
  BarChart3,
  Cloud,
  Database,
  FolderKanban,
  Globe2,
  KeyRound,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Megaphone,
  Menu,
  Network,
  Plug,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react';
import {useLanguage} from '../lib/Language';
import {adminTranslations,type AdminRole} from '../lib/adminTranslations';
import {supabase,supabaseConfigured,supabaseConfigurationError} from '../lib/supabase';
import {type HxPermissionScope} from '../lib/hxProjectAccess';
import AdminUserManager from '../components/AdminUserManager';
import AdminEcosystemManager from '../components/AdminEcosystemManager';
import AdminModuleManager from '../components/AdminModuleManager';
import AdminModuleContentManager from '../components/AdminModuleContentManager';
import AdminCommercialRequests from '../components/AdminCommercialRequests';
import AdminPublicContentManager from '../components/AdminPublicContentManager';
import AdminCrowdfundingManager from '../components/AdminCrowdfundingManager';
import AdminProjectsManager from '../components/AdminProjectsManager';
import AdminV2Dashboard from '../components/AdminV2Dashboard';
import AdminSecurityCenter from '../components/AdminSecurityCenter';
import AdminIntegrationHub from '../components/AdminIntegrationHub';
import AdminV4GovernancePanel from '../components/AdminV4GovernancePanel';
import HxCorporateConsoleLevel1 from '../components/HxCorporateConsoleLevel1';
import HxPortalAdminLevel2 from '../components/HxPortalAdminLevel2';
import AdminTrafficAnalytics from '../components/AdminTrafficAnalytics';
import AdminSeoGeoStudio from '../components/AdminSeoGeoStudio';
import HxCrowdfundingPitchEngine from '../components/HxCrowdfundingPitchEngine';
import AdminGroupCrmPanel from '../components/AdminGroupCrmPanel';
import AdminFinanceBiPanel from '../components/AdminFinanceBiPanel';
import AdminAiCenterPanel from '../components/AdminAiCenterPanel';
import AdminCommercialOpsSuite from '../components/AdminCommercialOpsSuite';
import AdminCapitalLegalVault from '../components/AdminCapitalLegalVault';
import AdminEcosystemPartnersHub from '../components/AdminEcosystemPartnersHub';
import AdminProjectMonitoringPanel from '../components/AdminProjectMonitoringPanel';
import CloudflareTurnstile from '../components/CloudflareTurnstile';
import '../admin-control-center.css';
import '../admin-v2-dashboard.css';
import '../admin-workspace-shell.css';
import '../admin-workspace-polish.css';
import '../admin-enterprise-theme.css';

type AdminProfile = {
  user_id:string;
  email:string;
  full_name:string;
  role:AdminRole;
  status:'active'|'suspended';
  created_at:string;
};

type AdminCapabilities = {roles:string[];permissions:string[];permissionScopes:HxPermissionScope[];verified:boolean};

const ADMIN_ROLE_PRIORITY:AdminRole[] = [
  'super_admin','admin_general','admin_continental','admin_national','admin_regional',
  'admin_technical','admin_finance','admin_projects','admin_investors',
  'admin_marketing','admin_communication','admin_translation','auditor'
];

function stringList(value:unknown):string[] {
  return Array.isArray(value) ? value.filter((item):item is string => typeof item === 'string') : [];
}

function permissionScopeList(value:unknown):HxPermissionScope[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item):item is HxPermissionScope => {
    if (!item || typeof item !== 'object') return false;
    const candidate = item as Record<string,unknown>;
    return typeof candidate.code === 'string'
      && typeof candidate.scope_type === 'string'
      && typeof candidate.scope_id === 'string';
  });
}

const ADMIN_AVATAR_BUCKET = 'hx-avatars';

type AuditEntry = {
  id:number;
  actor_user_id:string|null;
  action:string;
  entity_type:string;
  entity_id:string|null;
  details:Record<string,unknown>;
  created_at:string;
};

type Tab = 'overview'|'analytics'|'seo-geo'|'corporate-l1'|'portal-l2'|'crowdfunding-studio'|'v4-governance'|'crm'|'finance'|'ai-center'|'commercial-ops'|'capital-vault'|'partners-hub'|'monitoring'|'users'|'audit'|'ecosystems'|'modules'|'module-content'|'public-content'|'crowdfunding'|'commercial-requests'|'projects'|'security'|'integrations';
const ADMIN_TABS:Tab[]=['overview','analytics','seo-geo','corporate-l1','portal-l2','crowdfunding-studio','v4-governance','crm','finance','ai-center','commercial-ops','capital-vault','partners-hub','monitoring','users','audit','ecosystems','modules','module-content','public-content','crowdfunding','commercial-requests','projects','security','integrations'];
type NavigationItem = {id:Tab;label:string;icon:LucideIcon;visible:boolean};
type NavigationGroup = {label:string;items:NavigationItem[]};

type ShellCopy = {workspace:string;administration:string;extensions:string;search:string;noMatch:string;skip:string;publicSite:string;commerce:string;commerceDesc:string;crm:string;crmDesc:string;finance:string;financeDesc:string;integrations:string;integrationsDesc:string};
const shellCopy:Record<string,ShellCopy> = {
  fr:{workspace:'ESPACE DE TRAVAIL',administration:'ADMINISTRATION',extensions:'EXTENSIONS & SERVICES',search:'Rechercher un menu…',noMatch:'Aucun menu correspondant.',skip:'Aller au contenu',publicSite:'Ouvrir le site public',commerce:'Commerce & EQUIPMALL',commerceDesc:'Marketplace EQUIPMALL & catalogue',crm:'CRM Groupe',crmDesc:'Gestion des relations du groupe',finance:'Finance & BI',financeDesc:'Budgets, rapprochements et reporting',integrations:'Extensions & intégrations',integrationsDesc:'Catalogue et connexions API'},
  en:{workspace:'WORKSPACE',administration:'ADMINISTRATION',extensions:'EXTENSIONS & SERVICES',search:'Search menu…',noMatch:'No matching menu.',skip:'Skip to content',publicSite:'Open public website',commerce:'Commerce & EQUIPMALL',commerceDesc:'Commerce connector to be designed',crm:'Group CRM',crmDesc:'Group relationship management',finance:'Finance & BI',financeDesc:'Budgets, reconciliation and reporting',integrations:'Extensions & integrations',integrationsDesc:'Catalogue and API connections'},
  es:{workspace:'ESPACIO DE TRABAJO',administration:'ADMINISTRACIÓN',extensions:'EXTENSIONES Y SERVICIOS',search:'Buscar un menú…',noMatch:'No hay menús coincidentes.',skip:'Ir al contenido',publicSite:'Abrir el sitio público',commerce:'Comercio y WooCommerce',commerceDesc:'Conector comercial por diseñar',crm:'CRM del grupo',crmDesc:'Gestión de relaciones del grupo',finance:'Finanzas e inteligencia empresarial',financeDesc:'Presupuestos, conciliación e informes',integrations:'Extensiones e integraciones',integrationsDesc:'Catálogo y conexiones API'},
  pt:{workspace:'ESPAÇO DE TRABALHO',administration:'ADMINISTRAÇÃO',extensions:'EXTENSÕES E SERVIÇOS',search:'Pesquisar um menu…',noMatch:'Nenhum menu correspondente.',skip:'Ir para o conteúdo',publicSite:'Abrir o site público',commerce:'Comércio e WooCommerce',commerceDesc:'Conector comercial a conceber',crm:'CRM do grupo',crmDesc:'Gestão das relações do grupo',finance:'Finanças e BI',financeDesc:'Orçamentos, reconciliações e relatórios',integrations:'Extensões e integrações',integrationsDesc:'Catálogo e ligações API'},
  zh:{workspace:'工作区',administration:'管理',extensions:'扩展与服务',search:'搜索菜单…',noMatch:'没有匹配的菜单。',skip:'跳转到内容',publicSite:'打开公共网站',commerce:'商务与 WooCommerce',commerceDesc:'待设计的商务连接器',crm:'集团 CRM',crmDesc:'集团关系管理',finance:'财务与商业智能',financeDesc:'预算、对账与报告',integrations:'扩展与集成',integrationsDesc:'扩展目录与 API 连接'},
  hi:{workspace:'कार्यस्थल',administration:'प्रशासन',extensions:'एक्सटेंशन और सेवाएँ',search:'मेनू खोजें…',noMatch:'कोई मेल खाता मेनू नहीं।',skip:'मुख्य सामग्री पर जाएँ',publicSite:'सार्वजनिक वेबसाइट खोलें',commerce:'कॉमर्स और WooCommerce',commerceDesc:'वाणिज्य कनेक्टर की योजना बननी है',crm:'ग्रुप CRM',crmDesc:'समूह संबंध प्रबंधन',finance:'वित्त और BI',financeDesc:'बजट, मिलान और रिपोर्टिंग',integrations:'एक्सटेंशन और एकीकरण',integrationsDesc:'एक्सटेंशन कैटलॉग और API कनेक्शन'},
  ar:{workspace:'مساحة العمل',administration:'الإدارة',extensions:'الإضافات والخدمات',search:'البحث في القائمة…',noMatch:'لا توجد قائمة مطابقة.',skip:'انتقل إلى المحتوى',publicSite:'افتح الموقع العام',commerce:'التجارة وWooCommerce',commerceDesc:'موصل تجاري قيد التصميم',crm:'إدارة علاقات المجموعة',crmDesc:'إدارة علاقات المجموعة',finance:'المالية وذكاء الأعمال',financeDesc:'الميزانيات والتسويات والتقارير',integrations:'الإضافات والتكاملات',integrationsDesc:'كتالوج الإضافات واتصالات API'},
  ja:{workspace:'ワークスペース',administration:'管理',extensions:'拡張機能とサービス',search:'メニューを検索…',noMatch:'一致するメニューはありません。',skip:'コンテンツへ移動',publicSite:'公開サイトを開く',commerce:'コマースとWooCommerce',commerceDesc:'コマース接続を設計予定',crm:'グループCRM',crmDesc:'グループ関係管理',finance:'財務・BI',financeDesc:'予算、照合、レポート',integrations:'拡張機能と連携',integrationsDesc:'拡張カタログとAPI接続'},
  ru:{workspace:'РАБОЧЕЕ ПРОСТРАНСТВО',administration:'АДМИНИСТРАЦИЯ',extensions:'РАСШИРЕНИЯ И СЕРВИСЫ',search:'Поиск по меню…',noMatch:'Совпадений не найдено.',skip:'Перейти к содержимому',publicSite:'Открыть публичный сайт',commerce:'Торговля и WooCommerce',commerceDesc:'Коммерческий коннектор — в планах',crm:'CRM группы',crmDesc:'Управление отношениями группы',finance:'Финансы и BI',financeDesc:'Бюджеты, сверка и отчётность',integrations:'Расширения и интеграции',integrationsDesc:'Каталог расширений и API-подключения'},
  he:{workspace:'סביבת עבודה',administration:'ניהול',extensions:'הרחבות ושירותים',search:'חיפוש בתפריט…',noMatch:'לא נמצאו פריטים תואמים.',skip:'דלג לתוכן',publicSite:'פתיחת האתר הציבורי',commerce:'מסחר ו-WooCommerce',commerceDesc:'מחבר מסחרי בתכנון',crm:'CRM קבוצתי',crmDesc:'ניהול קשרי הקבוצה',finance:'כספים ו-BI',financeDesc:'תקציבים, התאמות ודיווח',integrations:'הרחבות ואינטגרציות',integrationsDesc:'קטלוג הרחבות וחיבורי API'}
};

function dateLabel(value:string,locale:string) {
  try { return new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'}).format(new Date(value)); }
  catch { return value; }
}

export default function AdminControlCenter() {
  const {locale} = useLanguage();
  const t = adminTranslations[locale];
  const fr=locale==='fr';
  const rtl=locale==='ar'||locale==='he';
  const shell=shellCopy[locale]||shellCopy.en;

  const [session,setSession] = useState<Session|null>(null);
  const [profile,setProfile] = useState<AdminProfile|null>(null);
  const [capabilities,setCapabilities] = useState<AdminCapabilities|null>(null);
  const [audit,setAudit] = useState<AuditEntry[]>([]);
  const [loading,setLoading] = useState(true);
  const [dataLoading,setDataLoading] = useState(false);
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [captchaToken,setCaptchaToken] = useState('');
  const [captchaResetKey,setCaptchaResetKey] = useState(0);
  const captchaSiteKey=(import.meta.env.VITE_SUPABASE_CAPTCHA_SITE_KEY||'').trim();
  const [avatarUrl,setAvatarUrl] = useState<string|null>(null);
  const [avatarBusy,setAvatarBusy] = useState(false);
  const [avatarFeedback,setAvatarFeedback] = useState('');
  const avatarInputRef=useRef<HTMLInputElement|null>(null);
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState('');
  const [error,setError] = useState('');
  const [profileError,setProfileError] = useState(false);
  const [tab,setTab] = useState<Tab>(()=>{
    const params=new URLSearchParams(window.location.search);
    const requested=params.get('tab');
    if(requested&&ADMIN_TABS.includes(requested as Tab))return requested as Tab;
    return params.has('hx_google_oauth')?'integrations':'overview';
  });
  useEffect(()=>{
    const syncFromHistory=()=>{
      const params=new URLSearchParams(window.location.search);
      const requested=params.get('tab');
      setTab(requested&&ADMIN_TABS.includes(requested as Tab)?requested as Tab:(params.has('hx_google_oauth')?'integrations':'overview'));
    };
    const params=new URLSearchParams(window.location.search);
    if(!params.has('tab')){
      params.set('tab',params.has('hx_google_oauth')?'integrations':'overview');
      window.history.replaceState({hxAdminTab:params.get('tab')},'',`${window.location.pathname}?${params.toString()}${window.location.hash}`);
    }
    window.addEventListener('popstate',syncFromHistory);
    return ()=>window.removeEventListener('popstate',syncFromHistory);
  },[]);
  const [mobileNavOpen,setMobileNavOpen] = useState(false);
  const [navSearch,setNavSearch] = useState('');
  const [portfolioStats,setPortfolioStats] = useState<{poles:number|null;modules:number|null}>({
    poles:null,
    modules:null
  });

  useEffect(()=>{
    if(!mobileNavOpen)return;
    const prevOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==='Escape')setMobileNavOpen(false);};
    window.addEventListener('keydown',closeOnEscape);
    return ()=>{document.body.style.overflow=prevOverflow;window.removeEventListener('keydown',closeOnEscape);};
  },[mobileNavOpen]);

  const loadProfile = useCallback(async (userId:string) => {
    if (!supabase) return;
    setLoading(true);
    const [profileResult,capabilityResult] = await Promise.all([
      supabase.from('hx_admin_profiles')
        .select('user_id,email,full_name,role,status,created_at')
        .eq('user_id',userId)
        .maybeSingle(),
      supabase.rpc('hx_my_admin_capabilities')
    ]);

    if (profileResult.error) {
      setProfile(null);
      setCapabilities(null);
      setProfileError(true);
    } else {
      const nextProfile = (profileResult.data as AdminProfile|null) || null;
      const capabilityPayload = capabilityResult.data as {roles?:unknown;permissions?:unknown;permission_scopes?:unknown}|null;
      const returnedRoles = stringList(capabilityPayload?.roles);
      setProfile(nextProfile);
      setCapabilities({
        roles:returnedRoles.length ? returnedRoles : (nextProfile ? [nextProfile.role] : []),
        permissions:stringList(capabilityPayload?.permissions),
        permissionScopes:permissionScopeList(capabilityPayload?.permission_scopes),
        verified:!capabilityResult.error
      });
      setProfileError(false);
    }
    setLoading(false);
  },[]);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    const client = supabase;

    client.auth.getSession().then(({data,error:sessionError}) => {
      if (!active) return;
      if (sessionError) setError(sessionError.message);
      setSession(data.session);
      if (data.session) void loadProfile(data.session.user.id);
      else setLoading(false);
    });

    const {data:{subscription}} = client.auth.onAuthStateChange((_event,nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setNotice('');
      setError('');
      if (!nextSession) {
        setProfile(null);
        setCapabilities(null);
        setAudit([]);
        setLoading(false);
      } else {
        window.setTimeout(() => { if (active) void loadProfile(nextSession.user.id); },0);
      }
    });

    return () => { active = false; subscription.unsubscribe(); };
  },[loadProfile]);

  useEffect(()=>{
    const client=supabase;
    const avatarPath=session?.user.user_metadata?.avatar_path;
    if(!client||!session||typeof avatarPath!=='string'||!avatarPath){
      setAvatarUrl(null);
      return;
    }
    let active=true;
    const loadAvatar=async()=>{
      try{
        const {data,error}=await client.storage.from(ADMIN_AVATAR_BUCKET).createSignedUrl(avatarPath,86400);
        if(!active)return;
        setAvatarUrl(error?null:(data?.signedUrl||null));
        if(error&&/bucket not found/i.test(error.message)){
          setAvatarFeedback(fr
            ?'Stockage des photos absent dans Supabase. Exécutez supabase/manual/HX_AVATAR_STORAGE_SETUP.sql dans le projet HorizonXpert.'
            :'Avatar storage is missing in Supabase. Run supabase/manual/HX_AVATAR_STORAGE_SETUP.sql in the HorizonXpert project.');
        }
      }catch{
        if(active)setAvatarUrl(null);
      }
    };
    void loadAvatar();
    return ()=>{active=false;};
  },[session?.user.id,session?.user.user_metadata?.avatar_path,fr]);

  // Always retain the primary role from the active administrator profile.
  // The capability RPC may return only delegated roles in some deployments;
  // dropping the primary role can hide Super Admin-only controls in the UI.
  const effectiveRoles = Array.from(new Set([
    ...(profile ? [profile.role] : []),
    ...(capabilities?.roles ?? [])
  ]));
  const hasRole = (...roles:AdminRole[]) => roles.some(role=>effectiveRoles.includes(role));
  const hasPermission = (permission:string) => !!capabilities && (capabilities.permissions.includes(permission) || capabilities.permissionScopes.some(scope=>scope.code===permission));
  const hasProjectCapability = (permission:string) => !!capabilities && (capabilities.permissions.includes(permission) || capabilities.permissionScopes.some(scope=>scope.code===permission && ['global','continent','country','region','pole','ecosystem','project'].includes(scope.scope_type)));
  const canReadDirectory = !!profile && (hasPermission('admin.users.view') || (!capabilities?.verified && hasRole('super_admin')));
  const isCentralAdmin = !!profile && (profile.role==='super_admin'||profile.role==='admin_general');
  const canReadAudit = !!profile && (hasPermission('admin.audit.view') || (!capabilities?.verified && hasRole('super_admin','admin_general','auditor')));
  const canReadSecurity = !!profile && (profile.role === 'super_admin' || hasPermission('admin.security.read'));
  const canManageIntegrations = !!profile && (hasPermission('integrations.manage') || (!capabilities?.verified && hasRole('super_admin','admin_general','admin_technical')));
  const canReadIntegrations = !!profile && (hasPermission('integrations.read') || hasPermission('integrations.manage') || (!capabilities?.verified && hasRole('super_admin','admin_general','admin_technical','auditor')));
  const canReadProjects = !!profile && (hasProjectCapability('projects.view') || hasProjectCapability('finance.view') || (!capabilities?.verified && hasRole('super_admin','admin_general','admin_projects','admin_finance','admin_investors','auditor')));
  const canManageProjects = !!profile && (hasProjectCapability('projects.manage') || (!capabilities?.verified && hasRole('super_admin','admin_general','admin_projects')));
  const canManageFinance = !!profile && (hasProjectCapability('finance.manage') || (!capabilities?.verified && hasRole('super_admin','admin_general','admin_finance')));
  const canReadFinance = !!profile && (hasProjectCapability('finance.view') || (!capabilities?.verified && hasRole('super_admin','admin_general','admin_projects','admin_finance','admin_investors','auditor')));
  const canDeleteProjectRecords = !!profile && (hasProjectCapability('projects.delete') || (!capabilities?.verified && hasRole('super_admin')));
  const canReadModules = !!profile && (profile.role==='super_admin' || hasPermission('modules.view') || (!capabilities?.verified && hasRole('admin_general','admin_technical')));
  const canManageModules = !!profile && (profile.role==='super_admin' || hasPermission('modules.manage'));
  const canReadModuleContent = !!profile && (profile.role==='super_admin' || hasPermission('content.manage'));
  const canManageModuleContent = !!profile && (profile.role==='super_admin' || hasPermission('content.manage'));
  const canReadPublicContent = canReadModuleContent;
  const canManagePublicContent = canManageModuleContent;
  const canReadCommercialRequests = !!profile && profile.role==='super_admin' && profile.status==='active';
  const canReadEcosystems = !!profile && (hasPermission('ecosystems.view') || (!capabilities?.verified && hasRole('super_admin','admin_general','admin_technical')));
  const canManageEcosystems = !!profile && (hasPermission('ecosystems.manage') || (!capabilities?.verified && hasRole('super_admin')));
  const knownRoles = ADMIN_ROLE_PRIORITY.filter(role=>effectiveRoles.includes(role));
  const dashboardRole = ADMIN_ROLE_PRIORITY.find(role=>knownRoles.includes(role)) || profile?.role || 'admin_general';

  const loadAdminData = useCallback(async () => {
    if (!supabase || !profile) return;
    setDataLoading(true);
    if (canReadModules || canReadEcosystems) {
      const [polesResult,modulesResult] = await Promise.all([
        supabase.from('hx_strategic_poles').select('code',{count:'exact',head:true}),
        supabase.from('hx_module_registry').select('id',{count:'exact',head:true})
      ]);
      setPortfolioStats({
        poles:polesResult.error ? null : (polesResult.count ?? 0),
        modules:modulesResult.error ? null : (modulesResult.count ?? 0)
      });
    } else {
      setPortfolioStats({poles:null,modules:null});
    }
    if (canReadAudit) {
      const {data} = await supabase.from('hx_admin_audit_logs')
        .select('id,actor_user_id,action,entity_type,entity_id,details,created_at')
        .order('created_at',{ascending:false}).limit(30);
      setAudit((data as AuditEntry[]|null) || []);
    } else setAudit([]);
    setDataLoading(false);
  },[profile,canReadDirectory,canReadAudit,canReadModules,canReadEcosystems]);

  useEffect(() => { if (profile?.status === 'active') void loadAdminData(); },[profile,loadAdminData]);

  async function signInWithGoogle() {
    if (!supabase) {
      setError('Client Supabase non configuré. Vérifiez .env.local.');
      return;
    }

    setBusy(true);
    setError('');
    setNotice('');

    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/admin`
        }
      });

      if (oauthError) {
        setError('Connexion Google impossible : ' + oauthError.message);
        setBusy(false);
      }
    } catch (oauthFailure) {
      setError(oauthFailure instanceof Error ? oauthFailure.message : 'Erreur de connexion Google.');
      setBusy(false);
    }
  }
  async function signIn(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!supabase) {
      setError('Client Supabase non configuré. Vérifiez .env.local.');
      return;
    }
    if(captchaSiteKey&&!captchaToken){
      setError('Veuillez valider le contrôle anti-robot avant de vous connecter.');
      return;
    }

    setBusy(true);
    setError('');
    setNotice('');

    try {
      const {error:authError} = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
        options:captchaToken?{captchaToken}:undefined
      });

      if (authError) {
        setError('Erreur Supabase : ' + authError.message);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Erreur inconnue.');
    } finally {
      setBusy(false);
      setCaptchaToken('');
      setCaptchaResetKey(value=>value+1);
    }
  }

  async function resetPassword() {
    if (!supabase || !email.trim()) { setError(t.resetError); return; }
    if(captchaSiteKey&&!captchaToken){
      setError('Veuillez valider le contrôle anti-robot avant de demander la réinitialisation.');
      return;
    }
    setBusy(true); setError(''); setNotice('');
    try {
      const {error:resetError}=await supabase.auth.resetPasswordForEmail(email.trim(),{
        redirectTo:`${window.location.origin}/admin`,
        captchaToken:captchaToken||undefined
      });
      if (resetError) setError(t.resetError); else setNotice(t.resetSent);
    } catch {
      setError(t.resetError);
    } finally {
      setBusy(false);
      setCaptchaToken('');
      setCaptchaResetKey(value=>value+1);
    }
  }

  async function handleAvatarChange(event:ChangeEvent<HTMLInputElement>){
    const file=event.target.files?.[0];
    event.target.value='';
    const client=supabase;
    if(!file||!client||!session)return;
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){
      setAvatarFeedback(fr?'Format accepté : JPG, PNG ou WebP.':'Accepted formats: JPG, PNG or WebP.');
      return;
    }
    if(file.size>3*1024*1024){
      setAvatarFeedback(fr?'La photo ne doit pas dépasser 3 Mo.':'Photo must be 3 MB or smaller.');
      return;
    }
    setAvatarBusy(true);setAvatarFeedback('');
    const extension=file.type==='image/png'?'png':file.type==='image/webp'?'webp':'jpg';
    const path=`${session.user.id}/avatar.${extension}`;
    try{
      const {error:uploadError}=await client.storage.from(ADMIN_AVATAR_BUCKET).upload(path,file,{
        cacheControl:'3600',upsert:true,contentType:file.type
      });
      if(uploadError){
        const missingBucket=/bucket not found/i.test(uploadError.message);
        const feedback=missingBucket
          ?(fr?'Le stockage des photos n’existe pas encore dans Supabase. Exécutez supabase/manual/HX_AVATAR_STORAGE_SETUP.sql dans le projet HorizonXpert.':'Avatar storage does not exist in Supabase yet. Run supabase/manual/HX_AVATAR_STORAGE_SETUP.sql in the HorizonXpert project.')
          :(fr?`Téléversement impossible : ${uploadError.message}`:`Upload failed: ${uploadError.message}`);
        setAvatarFeedback(feedback);
        return;
      }
      const {data:updateData,error:updateError}=await client.auth.updateUser({data:{avatar_path:path}});
      if(updateError){
        setAvatarFeedback(fr?'Photo téléversée, mais profil non actualisé.':'Photo uploaded, but profile metadata could not be updated.');
        return;
      }
      const {data:signedData,error:signedError}=await client.storage.from(ADMIN_AVATAR_BUCKET).createSignedUrl(path,86400);
      setAvatarUrl(signedError?null:(signedData?.signedUrl||null));
      if(updateData.user)setSession(current=>current?{...current,user:updateData.user}:current);
      setAvatarFeedback(signedError
        ?(fr?'Photo enregistrée. Rechargez la page pour actualiser son aperçu.':'Photo saved. Reload the page to refresh its preview.')
        :(fr?'Photo de profil mise à jour.':'Profile photo updated.'));
    }catch(uploadFailure){
      const message=uploadFailure instanceof Error?uploadFailure.message:(fr?'Erreur inconnue.':'Unknown error.');
      setAvatarFeedback(fr?`Téléversement impossible : ${message}`:`Upload failed: ${message}`);
    }finally{
      setAvatarBusy(false);
    }
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setProfile(null); setCapabilities(null); setSession(null); setAudit([]); setTab('overview');
    const params=new URLSearchParams(window.location.search);params.delete('tab');params.delete('hx_google_oauth');
    const query=params.toString();window.history.replaceState({},'',`${window.location.pathname}${query?`?${query}`:''}${window.location.hash}`);
    setMobileNavOpen(false);
  }

  if (!supabaseConfigured) {
    return <section className="hx-admin-page" dir={rtl?'rtl':'ltr'}><div className="hx-admin-shell">
      <div className="hx-admin-brand"><span className="hx-admin-brand-mark"><ShieldCheck/></span><div><span>{t.eyebrow}</span><strong>{t.title}</strong></div></div>
      <div className="hx-admin-notice"><Cloud size={30}/><h1>{t.configTitle}</h1><p>{t.configText}</p>
        <ol><li>{t.setupStep1}</li><li>{t.setupStep2}</li><li>{t.setupStep3}</li></ol>
        <div className="hx-admin-code"><code>{t.configUrl}</code><code>{t.configKey}</code></div>
        <p className="hx-admin-security"><ShieldCheck size={17}/>{t.securityNote}</p>
        {supabaseConfigurationError==='invalid'&&<p className="hx-admin-error">Supabase configuration could not be initialized. Check the URL and public key.</p>}
      </div>
    </div></section>;
  }

  if (loading) return <section className="hx-admin-page" dir={rtl?'rtl':'ltr'}><div className="hx-admin-loading"><LoaderCircle className="hx-spin"/><span>{t.loading}</span></div></section>;

  if (!session) {
    return <section className="hx-admin-page" dir={rtl?'rtl':'ltr'}><div className="hx-admin-shell">
      <div className="hx-admin-brand"><span className="hx-admin-brand-mark"><ShieldCheck/></span><div><span>{t.eyebrow}</span><strong>{t.title}</strong></div></div>
      <div className="hx-admin-login">
        <div className="hx-admin-login-side"><span className="hx-admin-kicker">HORIZONXPERT / {t.eyebrow}</span><h1>{t.loginTitle}</h1><p>{t.loginText}</p><div className="hx-admin-login-shield"><ShieldCheck size={46}/><span>{t.connected}</span></div></div>
        <form onSubmit={signIn} className="hx-admin-login-form">
          <label htmlFor="hx-admin-email">{t.email}</label><input id="hx-admin-email" type="email" value={email} onChange={event=>setEmail(event.target.value)} autoComplete="username" required maxLength={254}/>
          <label htmlFor="hx-admin-password">{t.password}</label><input id="hx-admin-password" type="password" value={password} onChange={event=>setPassword(event.target.value)} autoComplete="current-password" required minLength={6}/>
          {captchaSiteKey
            ? <CloudflareTurnstile siteKey={captchaSiteKey} onToken={setCaptchaToken} onError={()=>setError("Le contrôle anti-robot est indisponible. Réessayez.")} resetKey={captchaResetKey}/>
            : <p className="hx-admin-captcha-notice" role="status"><ShieldCheck size={15}/> Protection CAPTCHA non configurée. Ajoutez VITE_SUPABASE_CAPTCHA_SITE_KEY et activez Turnstile dans Supabase Auth.</p>}
          {error&&<p className="hx-admin-error" role="alert">{error}</p>}{notice&&<p className="hx-admin-success" role="status">{notice}</p>}
          <button className="hx-admin-primary" type="submit" disabled={busy}>{busy?<LoaderCircle className="hx-spin" size={17}/>:<KeyRound size={17}/>} {t.signIn}</button>
          <div className="hx-admin-login-divider" aria-hidden="true">
            <span>{fr ? 'OU' : 'OR'}</span>
          </div>
          <button
            className="hx-admin-google-button"
            type="button"
            onClick={() => void signInWithGoogle()}
            disabled={busy}
          >
            {busy
              ? <LoaderCircle className="hx-spin" size={17}/>
              : 
<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
}
            {fr ? 'Continuer avec Google' : 'Continue with Google'}
          </button>
          <button className="hx-admin-link-button" type="button" onClick={()=>void resetPassword()} disabled={busy}>{t.forgotPassword}</button>
        </form>
      </div>
      <p className="hx-admin-footnote"><ShieldCheck size={15}/>{t.securityNote}</p>
    </div></section>;
  }

  if (profileError) {
    return <section className="hx-admin-page" dir={rtl?'rtl':'ltr'}><div className="hx-admin-shell"><div className="hx-admin-notice"><Database size={30}/><h1>{t.profileError}</h1><p>{t.setupStep2}</p><button className="hx-admin-secondary" onClick={()=>void signOut()}><LogOut size={16}/>{t.signOut}</button></div></div></section>;
  }

  if (!profile) {
    return <section className="hx-admin-page" dir={rtl?'rtl':'ltr'}><div className="hx-admin-shell"><div className="hx-admin-notice"><Users size={30}/><h1>{t.noProfileTitle}</h1><p>{t.noProfileText}</p><p className="hx-admin-muted">{session.user.email}</p><button className="hx-admin-secondary" onClick={()=>void signOut()}><LogOut size={16}/>{t.signOut}</button></div></div></section>;
  }

  if (profile.status !== 'active') {
    return <section className="hx-admin-page" dir={rtl?'rtl':'ltr'}><div className="hx-admin-shell"><div className="hx-admin-notice"><ShieldCheck size={30}/><h1>{t.suspendedTitle}</h1><p>{t.suspendedText}</p><button className="hx-admin-secondary" onClick={()=>void signOut()}><LogOut size={16}/>{t.signOut}</button></div></div></section>;
  }

  const navigationGroups:NavigationGroup[] = [
    {
      label: locale === 'fr' ? 'Gouvernance 3 Niveaux (N1 & N2)' : '3-Level Governance (L1 & L2)',
      items: [
        { id: 'corporate-l1', label: locale === 'fr' ? 'Niveau 1 · Console Corporate' : 'Level 1 · Corporate Console', icon: ShieldCheck, visible: true },
        { id: 'portal-l2', label: locale === 'fr' ? 'Niveau 2 · Admin Portail' : 'Level 2 · Portal Admin', icon: Globe2, visible: true },
        { id: 'crowdfunding-studio', label: locale === 'fr' ? 'Studio Crowdfunding & Pitch IA' : 'Crowdfunding & AI Pitch Studio', icon: Globe2, visible: true },
      ],
    },
    {
      label:shell.workspace,
      items:[
        {id:'overview',label:t.overview,icon:LayoutDashboard,visible:true},
        {id:'analytics',label:fr?'Visites & Audience Live':'Live Traffic & Audience',icon:BarChart3,visible:true},
        {id:'seo-geo',label:fr?'Studio SEO, Mots-clés & GEO':'SEO, Keywords & GEO Studio',icon:Globe2,visible:true},
        {id:'v4-governance',label:fr?'Gouvernance V4 & Data Room':'V4 Governance & Data Room',icon:ShieldCheck,visible:true},
        {id:'projects',label:t.projects,icon:FolderKanban,visible:canReadProjects},
        {id:'crowdfunding',label:'Crowdfunding',icon:Wallet,visible:canReadProjects||canReadPublicContent},
        {id:'crm',label:shell.crm,icon:Building2,visible:canReadCommercialRequests||canReadDirectory},
        {id:'finance',label:shell.finance,icon:BarChart3,visible:canReadFinance||canReadProjects},
        {id:'ai-center',label:t.ai,icon:Bot,visible:true},
        {id:'commercial-ops',label:fr?'Devis PDF, Sourcing & Logistique':'PDF Quotes, Sourcing & Logistics',icon:ShoppingCart,visible:true},
        {id:'capital-vault',label:fr?'Data Room, NDA & Paiements':'Data Room, NDA & Payments',icon:KeyRound,visible:true},
        {id:'partners-hub',label:fr?'Partenaires & Hub Holding':'Partners & Holding Hub',icon:Globe2,visible:true},
        {id:'monitoring',label:fr?'Suivi & Redevabilité':'Project Monitoring',icon:Activity,visible:true},
      ]
    },
    {
      label:shell.extensions,
      items:[
        {id:'commercial-requests',label:fr?'Demandes commerciales':'Commercial requests',icon:ShoppingCart,visible:canReadCommercialRequests},
        {id:'public-content',label:fr?'Pages publiques & CMS':'Public pages & CMS',icon:Megaphone,visible:canReadPublicContent},
        {id:'modules',label:t.modules,icon:Boxes,visible:canReadModules},
        {id:'module-content',label:fr?'Dossiers des modules':'Module dossiers',icon:Boxes,visible:canReadModuleContent},
        {id:'ecosystems',label:t.ecosystems,icon:Network,visible:canReadEcosystems},
        {id:'integrations',label:shell.integrations,icon:Plug,visible:canReadIntegrations},
      ]
    },
    {
      label:shell.administration,
      items:[
        {id:'users',label:t.users,icon:Users,visible:canReadDirectory},
        {id:'audit',label:t.audit,icon:Activity,visible:canReadAudit},
        {id:'security',label:fr?'Sécurité & protection':'Security & protection',icon:ShieldCheck,visible:canReadSecurity},
      ]
    }
  ];
  const normalizedSearch=navSearch.trim().toLocaleLowerCase();
  const filteredGroups=navigationGroups.map(group=>({
    ...group,
    items:group.items.filter(item=>item.visible&&item.label.toLocaleLowerCase().includes(normalizedSearch))
  })).filter(group=>group.items.length>0);
  const activeTitle:Record<Tab,string>={
    'crowdfunding-studio': 'Studio Crowdfunding, PDF & Pitch IA',
    'corporate-l1': 'Console Corporate · Niveau 1',
    'portal-l2': 'Admin Portail · Niveau 2',
    overview:t.overview,analytics:fr?'Visites & Audience Live':'Live Traffic & Audience','seo-geo':fr?'Studio SEO, Mots-clés & GEO':'SEO, Keywords & GEO Studio','v4-governance':fr?'Gouvernance V4 & Data Room':'V4 Governance & Data Room',crm:shell.crm,finance:shell.finance,'ai-center':t.ai,'commercial-ops':fr?'Devis PDF, Sourcing & Logistique':'PDF Quotes, Sourcing & Logistics','capital-vault':fr?'Data Room, NDA & Paiements':'Data Room, NDA & Payments','partners-hub':fr?'Partenaires & Hub Holding':'Partners & Holding Hub','monitoring':fr?'Suivi & Redevabilité':'Project Monitoring',users:t.users,audit:t.audit,ecosystems:t.ecosystems,modules:t.modules,'module-content':fr?'Dossiers des modules':'Module dossiers','public-content':fr?'Catalogue public & contenus':'Public catalogue & content',crowdfunding:'Crowdfunding','commercial-requests':fr?'Demandes commerciales':'Commercial requests',projects:t.projects,security:fr?'Sécurité & protection':'Security & protection',integrations:shell.integrations
  };

  function navigateTo(next:Tab) {
    if(!ADMIN_TABS.includes(next)) return;
    setTab(next);
    const params=new URLSearchParams(window.location.search);
    if(params.get('tab')!==next){
      params.set('tab',next);
      window.history.pushState({hxAdminTab:next},'',`${window.location.pathname}?${params.toString()}${window.location.hash}`);
    }
    setMobileNavOpen(false);
    setNavSearch('');
    window.scrollTo({top:0,behavior:'instant' as ScrollBehavior});
  }

  return <section className="hx-admin-page hx-admin-app" dir={rtl?'rtl':'ltr'}>
    <a className="hx-admin-skip-link" href="#hx-admin-content">{shell.skip}</a>
    <div className={`hx-admin-workspace${mobileNavOpen?' is-nav-open':''}`}>
      {mobileNavOpen&&<button type="button" className="hx-admin-sidebar-overlay" onClick={()=>setMobileNavOpen(false)} aria-label={fr?'Fermer le menu':'Close menu'}/>}
      <aside id="hx-admin-sidebar" className="hx-admin-sidebar" aria-label={fr?'Navigation administrative':'Administration navigation'}>
        <div className="hx-admin-sidebar-brand">
          <span className="hx-admin-sidebar-brand-identity">
            <img
              src="/horizonxpert-logo.webp?v=4.0.0"
              alt="HORIZONXPERT — Solutions Multisectorielles"
              className="hx-admin-sidebar-brand-logo"
              width="210"
              height="70"
              decoding="async"
            />
            <small className="hx-admin-sidebar-brand-caption">ENTERPRISE OS</small>
          </span>
          <button type="button" className="hx-admin-sidebar-close" onClick={()=>setMobileNavOpen(false)} aria-label={fr?'Fermer le menu':'Close menu'}><X size={19}/></button>
        </div>

        <label className="hx-admin-nav-search">
          <Search size={16}/>
          <input value={navSearch} onChange={event=>setNavSearch(event.target.value)} placeholder={shell.search} aria-label={shell.search}/>
          
        </label>

        <nav className="hx-admin-sidebar-nav">
          {filteredGroups.map(group=><div className="hx-admin-nav-group" key={group.label}>
            <span className="hx-admin-nav-heading">{group.label}</span>
            {group.items.map(item=>{
              const Icon=item.icon;
              return <button type="button" key={item.id} className={`hx-admin-nav-item${tab===item.id?' is-active':''}`} onClick={()=>navigateTo(item.id)} aria-current={tab===item.id?'page':undefined}>
                <Icon size={18}/><span>{item.label}</span>
              </button>;
            })}
          </div>)}

          {filteredGroups.length===0&&<p className="hx-admin-nav-empty">{shell.noMatch}</p>}
        </nav>

        <input ref={avatarInputRef} className="hx-admin-avatar-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleAvatarChange}/>
        <div className="hx-admin-sidebar-bottom">
          {avatarFeedback&&<p className="hx-admin-avatar-feedback" role="status">{avatarFeedback}</p>}
          <div className="hx-admin-sidebar-account">
            <button type="button" className="hx-admin-sidebar-avatar hx-admin-avatar-button" onClick={()=>avatarInputRef.current?.click()} disabled={avatarBusy} title={fr?"Changer la photo de profil":"Change profile photo"} aria-label={fr?"Changer la photo de profil":"Change profile photo"}>{avatarUrl?<img src={avatarUrl} alt=""/>:(profile.full_name||profile.email||'H').slice(0,1).toUpperCase()}<span className="hx-admin-avatar-edit"><Camera size={10}/></span></button>
            <span><strong>{profile.full_name||profile.email}</strong><small>{t.roleNames[dashboardRole]}</small></span>
          </div>
          <a href="/" className="hx-admin-public-link"><Globe2 size={15}/>{shell.publicSite}</a>
        </div>
      </aside>

      <div className="hx-admin-main">
        <header className="hx-admin-main-header">
          <div className="hx-admin-header-left">
            <button type="button" className="hx-admin-mobile-menu" onClick={()=>setMobileNavOpen(true)} aria-label={fr?'Ouvrir le menu':'Open menu'} aria-expanded={mobileNavOpen} aria-controls="hx-admin-sidebar"><Menu size={21}/></button>
            <img className="hx-admin-header-brand-icon" src="/horizonxpert-app-icon.png?v=4.0.0" alt="" width="28" height="28"/>
            <div className="hx-admin-header-context"><span>HORIZONXPERT / {t.centralAdministration}</span><h1>{activeTitle[tab]}</h1></div>
          </div>
          <div className="hx-admin-header-actions">
            <button type="button" className="hx-admin-header-refresh" onClick={()=>void loadAdminData()} disabled={dataLoading}>
              {dataLoading?<LoaderCircle className="hx-spin" size={16}/>:<RefreshCw size={16}/>}<span>{t.refresh}</span>
            </button>
            <div className="hx-admin-header-user"><button type="button" className="hx-admin-header-avatar hx-admin-avatar-button" onClick={()=>avatarInputRef.current?.click()} disabled={avatarBusy} title={fr?"Changer la photo de profil":"Change profile photo"} aria-label={fr?"Changer la photo de profil":"Change profile photo"}>{avatarUrl?<img src={avatarUrl} alt=""/>:(profile.full_name||profile.email||'H').slice(0,1).toUpperCase()}<span className="hx-admin-avatar-edit"><Camera size={9}/></span></button><span><strong>{profile.full_name||profile.email}</strong><small>{t.roleNames[dashboardRole]}</small></span></div>
            <button type="button" className="hx-admin-header-signout" onClick={()=>void signOut()} title={t.signOut} aria-label={t.signOut}><LogOut size={18}/><span>{t.signOut}</span></button>
          </div>
        </header>

        <nav className="hx-admin-mobile-quickbar" aria-label={fr?'Navigation rapide des modules':'Quick module navigation'}>
          <div className="hx-admin-quickbar-select-wrap">
            <select
              aria-label={fr?'Changer de module':'Switch module'}
              value={tab}
              onChange={e=>navigateTo(e.target.value as Tab)}
            >
              {navigationGroups.map(group=>{
                const vis=group.items.filter(i=>i.visible);
                if(!vis.length)return null;
                return <optgroup key={group.label} label={group.label}>
                  {vis.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}
                </optgroup>;
              })}
            </select>
          </div>
          <div className="hx-admin-quickbar-pills">
            {[
              {id:'overview' as Tab, label:fr?'Accueil':'Home'},
              {id:'analytics' as Tab, label:fr?'Visites Live':'Live Visits'},
              {id:'seo-geo' as Tab, label:'SEO & GEO'},
              {id:'public-content' as Tab, label:fr?'Pages CMS':'CMS Pages'},
              {id:'portal-l2' as Tab, label:fr?'Portail N2':'Portal L2'},
              {id:'projects' as Tab, label:fr?'Projets':'Projects'},
              {id:'crowdfunding' as Tab, label:'Crowdfunding'},
              {id:'commercial-requests' as Tab, label:fr?'Demandes':'Requests'},
              {id:'users' as Tab, label:fr?'Utilisateurs':'Users'},
            ].filter(p=>navigationGroups.some(g=>g.items.some(i=>i.id===p.id&&i.visible))).map(pill=>
              <button
                key={pill.id}
                type="button"
                className={tab===pill.id?'is-active':''}
                onClick={()=>navigateTo(pill.id)}
              >{pill.label}</button>
            )}
          </div>
        </nav>

        <main className="hx-admin-content" id="hx-admin-content">
          {tab==='analytics'&&<AdminTrafficAnalytics locale={locale}/>}
          {tab==='seo-geo'&&<AdminSeoGeoStudio locale={locale} userId={session.user.id} canManage={canManagePublicContent}/>}
          {tab==='overview'&&<><AdminTrafficAnalytics locale={locale} compact onOpenFull={()=>navigateTo('analytics')}/><AdminV2Dashboard
            userId={session.user.id}
            fullName={profile.full_name||''}
            email={profile.email||session.user.email||''}
            role={dashboardRole}
            roles={knownRoles.length ? knownRoles : [profile.role]}
            roleLabel={t.roleNames[dashboardRole]}
            locale={locale}
            createdAt={profile.created_at}
            avatarUrl={avatarUrl}
            poles={portfolioStats.poles}
            modules={portfolioStats.modules}
            auditCount={audit.length}
            recentAudit={audit.map(item=>({id:item.id,action:item.action,entity_type:item.entity_type,created_at:item.created_at}))}
            canReadDirectory={canReadDirectory}
            canReadAudit={canReadAudit}
            canReadProjects={canReadProjects}
            canReadModules={canReadModules}
            canReadEcosystems={canReadEcosystems}
            canReadSecurity={canReadSecurity}
            canReadIntegrations={canReadIntegrations}
            onNavigate={next=>navigateTo(next)}
          /></>}

          {tab==='corporate-l1'&&<HxCorporateConsoleLevel1 locale={locale} onOpenPortalTab={(nextTab) => navigateTo(nextTab as Tab)}/>}
          {tab==='portal-l2'&&<HxPortalAdminLevel2 locale={locale} onOpenPortalTab={(nextTab) => navigateTo(nextTab as Tab)}/>}
          {tab==='crowdfunding-studio'&&<HxCrowdfundingPitchEngine/>}
          {tab==='v4-governance'&&<AdminV4GovernancePanel locale={locale}/>}
          {tab==='crm'&&(canReadCommercialRequests||canReadDirectory)&&<AdminGroupCrmPanel locale={locale}/>}
          {tab==='finance'&&(canReadFinance||canReadProjects)&&<AdminFinanceBiPanel locale={locale}/>}
          {tab==='ai-center'&&<AdminAiCenterPanel locale={locale}/>}
          {tab==='commercial-ops'&&<AdminCommercialOpsSuite locale={locale}/>}
          {tab==='capital-vault'&&<AdminCapitalLegalVault locale={locale}/>}
          {tab==='partners-hub'&&<AdminEcosystemPartnersHub locale={locale}/>}
          {tab==='monitoring'&&<AdminProjectMonitoringPanel locale={locale}/>}
          {tab==='security'&&canReadSecurity&&<AdminSecurityCenter locale={locale}/>}
          {tab==='users'&&canReadDirectory&&<AdminUserManager locale={locale} canManageRoles={hasRole('super_admin')}/>}
          {tab==='ecosystems'&&canReadEcosystems&&<AdminEcosystemManager locale={locale} canManage={canManageEcosystems}/>}
          {tab==='modules'&&canReadModules&&<AdminModuleManager locale={locale} canManage={canManageModules}/> }
          {tab==='module-content'&&canReadModuleContent&&<AdminModuleContentManager locale={locale} canManage={canManageModuleContent}/> }
          {tab==='crowdfunding'&&(canReadProjects||canReadPublicContent)&&<AdminCrowdfundingManager locale={locale} canManage={canManageProjects||canManagePublicContent}/>}
          {tab==='public-content'&&canReadPublicContent&&<AdminPublicContentManager locale={locale} userId={session.user.id} canManage={canManagePublicContent}/>}
          {tab==='commercial-requests'&&canReadCommercialRequests&&<AdminCommercialRequests locale={locale}/>}
          {tab==='projects'&&canReadProjects&&<AdminProjectsManager locale={locale} canManage={canManageProjects} canDelete={canDeleteProjectRecords} canReadFinance={canReadFinance} canManageFinance={canManageFinance} permissionScopes={capabilities?.permissionScopes??[]}/>}
          {tab==='integrations'&&canReadIntegrations&&<AdminIntegrationHub locale={locale} userId={session.user.id} canManage={canManageIntegrations} canManageAccess={!!profile && profile.status === 'active' && hasRole('super_admin')}/>}
          {tab==='audit'&&<section className="hx-admin-data-panel"><div className="hx-admin-section-heading"><div><span className="hx-admin-kicker">HORIZONXPERT</span><h2>{t.audit}</h2></div><span className="hx-admin-count">{audit.length}</span></div>{audit.length===0?<p className="hx-admin-empty">{t.noAudit}</p>:<div className="hx-admin-audit-list">{audit.map(item=><article key={item.id}><span className="hx-admin-audit-icon"><Activity size={17}/></span><div><strong>{item.action}</strong><p>{item.entity_type}{item.entity_id?` · ${item.entity_id}`:''}</p><small>{dateLabel(item.created_at,locale)}</small></div><code>{item.actor_user_id?.slice(0,8)||'system'}</code></article>)}</div>}</section>}

          <footer className="hx-admin-footer"><span>HORIZONXPERT • {t.eyebrow}</span><span>{isCentralAdmin?t.centralAdministration:t.roleNames[dashboardRole]}</span></footer>
        </main>
      </div>
    </div>
  </section>;
}
