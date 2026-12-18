import {useCallback,useEffect,useMemo,useState,type FormEvent} from 'react';
import {ArrowLeft,CalendarDays,CheckCircle2,CircleAlert,ClipboardList,DollarSign,Eye,EyeOff,LoaderCircle,MapPin,Plus,RefreshCw,Save,ShieldCheck,Sparkles,Trash2,X} from 'lucide-react';
import {supabase} from '../lib/supabase';
import AdminProjectTerritoriesManager from './AdminProjectTerritoriesManager';
import '../project-workspace.css';

type ProjectRef = {id:string;code:string;name:string;currency_code?:string|null};
type MilestoneStatus = 'planned'|'in_progress'|'completed'|'blocked'|'cancelled';
type RiskStatus = 'open'|'mitigating'|'accepted'|'closed';
type RiskCategory = 'strategic'|'operational'|'financial'|'legal'|'regulatory'|'technical'|'environmental'|'social'|'reputational'|'other';
type Milestone = {
  id:string;project_id:string;title:string;description:string;status:MilestoneStatus;start_date:string|null;
  due_date:string|null;completed_at:string|null;progress_percent:number;acceptance_criteria:string;
  responsible_name:string;display_order:number;updated_at:string;
};
type Risk = {
  id:string;project_id:string;title:string;description:string;category:RiskCategory;likelihood:number;
  impact:number;mitigation:string;owner_name:string;status:RiskStatus;review_date:string|null;updated_at:string;
};
type Financial = {
  id?:string;project_id:string;currency_code:string;estimated_total:number;approved_budget:number;
  committed_funding:number;disbursed_funding:number;expenditure_to_date:number;funding_status:string;
  assumptions:string;notes:string;updated_at?:string;
};
type Tab = 'territories'|'milestones'|'risks'|'financials';

const MILESTONE_STATUS:Record<MilestoneStatus,{fr:string;en:string}> = {
  planned:{fr:'Planifié',en:'Planned'},in_progress:{fr:'En cours',en:'In progress'},
  completed:{fr:'Terminé',en:'Completed'},blocked:{fr:'Bloqué',en:'Blocked'},cancelled:{fr:'Annulé',en:'Cancelled'}
};
const RISK_STATUS:Record<RiskStatus,{fr:string;en:string}> = {
  open:{fr:'Ouvert',en:'Open'},mitigating:{fr:'Mesures en cours',en:'Mitigating'},
  accepted:{fr:'Accepté',en:'Accepted'},closed:{fr:'Clôturé',en:'Closed'}
};
const RISK_CATEGORIES:Record<RiskCategory,{fr:string;en:string}> = {
  strategic:{fr:'Stratégique',en:'Strategic'},operational:{fr:'Opérationnel',en:'Operational'},
  financial:{fr:'Financier',en:'Financial'},legal:{fr:'Juridique',en:'Legal'},
  regulatory:{fr:'Réglementaire',en:'Regulatory'},technical:{fr:'Technique',en:'Technical'},
  environmental:{fr:'Environnemental',en:'Environmental'},social:{fr:'Social',en:'Social'},
  reputational:{fr:'Réputationnel',en:'Reputational'},other:{fr:'Autre',en:'Other'}
};
const FUNDING_STATUS:Record<string,{fr:string;en:string}> = {
  not_assessed:{fr:'Non évalué',en:'Not assessed'},preparation:{fr:'En préparation',en:'In preparation'},
  pending_validation:{fr:'En attente de validation',en:'Pending validation'},
  approved:{fr:'Approuvé',en:'Approved'},partially_secured:{fr:'Partiellement sécurisé',en:'Partially secured'},
  fully_secured:{fr:'Entièrement sécurisé',en:'Fully secured'},closed:{fr:'Clôturé',en:'Closed'}
};
const EMPTY_MILESTONE = {title:'',description:'',status:'planned' as MilestoneStatus,start_date:'',due_date:'',progress_percent:'0',acceptance_criteria:'',responsible_name:''};
const EMPTY_RISK = {title:'',description:'',category:'operational' as RiskCategory,likelihood:'3',impact:'3',mitigation:'',owner_name:'',status:'open' as RiskStatus,review_date:''};
const EMPTY_FINANCIAL:Omit<Financial,'project_id'> = {currency_code:'XOF',estimated_total:0,approved_budget:0,committed_funding:0,disbursed_funding:0,expenditure_to_date:0,funding_status:'not_assessed',assumptions:'',notes:''};

// Demonstration fixtures are intentionally client-side only. They never enter Supabase.
const DEMO_MILESTONES:Record<'fr'|'en',Milestone[]> = {
  fr:[
    {id:'demo-m1',project_id:'demo',title:'Cadrage du besoin et validation du périmètre',description:'Exemple de jalon terminé : les besoins, les bénéficiaires et le périmètre fonctionnel sont documentés.',status:'completed',start_date:'2026-10-01',due_date:'2026-10-18',completed_at:'2026-10-18T12:00:00.000Z',progress_percent:100,acceptance_criteria:'Note de cadrage relue et validée par le comité projet.',responsible_name:'Chef de projet',display_order:1,updated_at:'2026-10-18T12:00:00.000Z'},
    {id:'demo-m2',project_id:'demo',title:'Étude de faisabilité technique et économique',description:'Exemple de jalon en cours : comparer les options, les coûts, les contraintes et les scénarios.',status:'in_progress',start_date:'2026-10-20',due_date:'2026-12-05',completed_at:null,progress_percent:65,acceptance_criteria:'Rapport de faisabilité et matrice de décision disponibles.',responsible_name:'Responsable études',display_order:2,updated_at:'2026-11-15T12:00:00.000Z'},
    {id:'demo-m3',project_id:'demo',title:'Validation du plan de mise en œuvre',description:'Exemple de jalon planifié, à démarrer après la revue de faisabilité.',status:'planned',start_date:'2026-12-08',due_date:'2027-01-10',completed_at:null,progress_percent:0,acceptance_criteria:'Plan d’action, responsabilités et calendrier approuvés.',responsible_name:'Direction du programme',display_order:3,updated_at:'2026-11-15T12:00:00.000Z'}
  ],
  en:[
    {id:'demo-m1',project_id:'demo',title:'Needs assessment and scope approval',description:'Completed milestone example: needs, beneficiaries and functional scope have been documented.',status:'completed',start_date:'2026-10-01',due_date:'2026-10-18',completed_at:'2026-10-18T12:00:00.000Z',progress_percent:100,acceptance_criteria:'Scoping note reviewed and approved by the project committee.',responsible_name:'Project manager',display_order:1,updated_at:'2026-10-18T12:00:00.000Z'},
    {id:'demo-m2',project_id:'demo',title:'Technical and economic feasibility study',description:'In-progress milestone example: compare options, costs, constraints and scenarios.',status:'in_progress',start_date:'2026-10-20',due_date:'2026-12-05',completed_at:null,progress_percent:65,acceptance_criteria:'Feasibility report and decision matrix are available.',responsible_name:'Studies lead',display_order:2,updated_at:'2026-11-15T12:00:00.000Z'},
    {id:'demo-m3',project_id:'demo',title:'Implementation plan approval',description:'Planned milestone example, to begin after the feasibility review.',status:'planned',start_date:'2026-12-08',due_date:'2027-01-10',completed_at:null,progress_percent:0,acceptance_criteria:'Action plan, responsibilities and schedule approved.',responsible_name:'Programme director',display_order:3,updated_at:'2026-11-15T12:00:00.000Z'}
  ]
};

const DEMO_RISKS:Record<'fr'|'en',Risk[]> = {
  fr:[
    {id:'demo-r1',project_id:'demo',title:'Retard de validation d’un partenaire stratégique',description:'Exemple fictif : le calendrier dépend de la disponibilité et de la validation d’un partenaire externe.',category:'operational',likelihood:4,impact:4,mitigation:'Prévoir un partenaire alternatif, fixer une date limite de décision et suivre les engagements.',owner_name:'Responsable partenariats',status:'mitigating',review_date:'2026-12-05',updated_at:'2026-11-18T12:00:00.000Z'},
    {id:'demo-r2',project_id:'demo',title:'Écart entre le coût estimé et le coût réel',description:'Exemple fictif : certains coûts logistiques ou techniques peuvent évoluer pendant l’exécution.',category:'financial',likelihood:3,impact:4,mitigation:'Actualiser les devis, documenter les hypothèses et prévoir une réserve validée.',owner_name:'Responsable financier',status:'open',review_date:'2026-12-12',updated_at:'2026-11-18T12:00:00.000Z'},
    {id:'demo-r3',project_id:'demo',title:'Données de marché insuffisamment vérifiées',description:'Exemple fictif : des hypothèses commerciales peuvent être prises pour des résultats confirmés.',category:'strategic',likelihood:2,impact:4,mitigation:'Documenter les sources, réaliser des entretiens et distinguer estimations et données confirmées.',owner_name:'Responsable études',status:'open',review_date:'2026-12-15',updated_at:'2026-11-18T12:00:00.000Z'}
  ],
  en:[
    {id:'demo-r1',project_id:'demo',title:'Delay in strategic partner approval',description:'Fictional example: the schedule depends on the availability and approval of an external partner.',category:'operational',likelihood:4,impact:4,mitigation:'Identify an alternative partner, set a decision deadline and track commitments.',owner_name:'Partnerships lead',status:'mitigating',review_date:'2026-12-05',updated_at:'2026-11-18T12:00:00.000Z'},
    {id:'demo-r2',project_id:'demo',title:'Gap between estimated and actual costs',description:'Fictional example: logistics or technical costs may change during delivery.',category:'financial',likelihood:3,impact:4,mitigation:'Refresh quotations, document assumptions and plan an approved contingency.',owner_name:'Finance lead',status:'open',review_date:'2026-12-12',updated_at:'2026-11-18T12:00:00.000Z'},
    {id:'demo-r3',project_id:'demo',title:'Insufficiently verified market data',description:'Fictional example: commercial assumptions could be mistaken for confirmed results.',category:'strategic',likelihood:2,impact:4,mitigation:'Document sources, conduct interviews and separate estimates from verified data.',owner_name:'Studies lead',status:'open',review_date:'2026-12-15',updated_at:'2026-11-18T12:00:00.000Z'}
  ]
};

const DEMO_FINANCIALS:Record<'fr'|'en',Financial> = {
  fr:{project_id:'demo',currency_code:'XOF',estimated_total:48000000,approved_budget:30000000,committed_funding:20000000,disbursed_funding:8000000,expenditure_to_date:6500000,funding_status:'partially_secured',assumptions:'Exemple pédagogique fictif. Les montants illustrent uniquement la présentation du tableau de bord.',notes:'Ne correspond à aucun budget, engagement, décaissement ou financement réel.',updated_at:'2026-11-18T12:00:00.000Z'},
  en:{project_id:'demo',currency_code:'XOF',estimated_total:48000000,approved_budget:30000000,committed_funding:20000000,disbursed_funding:8000000,expenditure_to_date:6500000,funding_status:'partially_secured',assumptions:'Fictional teaching example. These amounts only illustrate the dashboard presentation.',notes:'Does not represent any real budget, commitment, disbursement or funding.',updated_at:'2026-11-18T12:00:00.000Z'}
};

function isMissingPhase3BSchema(error:{code?:string;message?:string}|null|undefined) {
  if(!error)return false;
  return ['42703','42P01','PGRST204','PGRST205'].includes(error.code||'') ||
    /column .* does not exist|relation .* does not exist|could not find the table|schema cache/i.test(error.message||'');
}

const COPY = {
  fr:{back:'Retour au portefeuille',workspace:'Espace projet',territories:'Territoires & déploiement',milestones:'Jalons & livraison',risks:'Registre des risques',financials:'Budget & financement',refresh:'Actualiser',loading:'Chargement de l’espace projet…',
    noConnection:'Connexion Supabase indisponible.',schemaMissing:'Le schéma Phase 3B de Supabase n’est pas encore installé ou complet. Exécutez la migration 202611210001_hx_project_delivery_controls.sql dans le projet HORIZONXPERT, puis actualisez.',readOnly:'Les jalons et les risques sont en lecture seule pour votre rôle. Vos droits sur les données financières sont gérés séparément.',
    addMilestone:'Ajouter un jalon',editMilestone:'Modifier le jalon',save:'Enregistrer',cancel:'Annuler',delete:'Supprimer',title:'Intitulé',description:'Description',status:'Statut',start:'Date de début',due:'Échéance',progress:'Progression (%)',criteria:'Critères d’acceptation',responsible:'Responsable',
    noMilestones:'Aucun jalon enregistré.',milestoneSaved:'Jalon enregistré.',milestoneDeleted:'Jalon supprimé.',milestoneRequired:'L’intitulé du jalon est obligatoire.',
    addRisk:'Déclarer un risque',editRisk:'Modifier le risque',category:'Catégorie',likelihood:'Probabilité (1–5)',impact:'Impact (1–5)',mitigation:'Mesures de prévention ou d’atténuation',owner:'Responsable du suivi',review:'Date de revue',riskScore:'Criticité',riskOpen:'Risque ouvert',noRisks:'Aucun risque enregistré.',riskRequired:'Le titre du risque est obligatoire.',riskSaved:'Risque enregistré.',riskDeleted:'Risque supprimé.',
    budget:'Situation financière du projet',currency:'Devise ISO (3 lettres)',estimated:'Coût total estimé',approved:'Budget approuvé',committed:'Financement engagé',disbursed:'Financement décaissé',spent:'Dépenses réalisées',gap:'Besoin de financement indicatif',balance:'Solde budgétaire indicatif',fundingStatus:'État du financement',assumptions:'Hypothèses et méthode de calcul',notes:'Notes financières',saveFinancials:'Enregistrer la situation financière',financialSaved:'Situation financière enregistrée.',financialUnavailable:'Les données financières ne sont pas accessibles avec votre rôle.',financialReadOnly:'Lecture seule : seul le pôle financier et les administrateurs autorisés peuvent modifier ces montants.',noFinancial:'Aucune situation financière n’a encore été enregistrée. Les montants à zéro ne constituent pas une estimation.',
    invalidAmount:'Saisissez des montants positifs ou nuls.',invalidDates:'La date de début doit être antérieure ou égale à l’échéance.',invalidCurrency:'La devise doit être un code ISO de trois lettres.',scoreLow:'Faible',scoreMedium:'Modéré',scoreHigh:'Élevé',lastUpdated:'Dernière mise à jour',confirmDelete:'Confirmer la suppression de cet élément ?',error:'Une erreur est survenue.',demoShow:'Voir les exemples',demoHide:'Masquer les exemples',demoBannerTitle:'Mode démonstration',demoBannerText:'Les exemples affichés sont fictifs, restent dans cette interface et ne sont jamais enregistrés dans Supabase. Ils ne décrivent pas la situation réelle de ce projet.',demoMilestones:'Exemple de jalons',demoRisks:'Exemple de registre des risques',demoFinancials:'Exemple de situation financière',demoFictional:'DONNÉES FICTIVES',demoNotSaved:'Non enregistré dans la base de données.'},
  en:{back:'Back to portfolio',workspace:'Project workspace',territories:'Territories & deployment',milestones:'Milestones & delivery',risks:'Risk register',financials:'Budget & funding',refresh:'Refresh',loading:'Loading project workspace…',
    noConnection:'Supabase connection unavailable.',readOnly:'Milestones and risks are read-only for your role. Access to financial records is governed separately.',
    addMilestone:'Add milestone',editMilestone:'Edit milestone',save:'Save',cancel:'Cancel',delete:'Delete',title:'Title',description:'Description',status:'Status',start:'Start date',due:'Due date',progress:'Progress (%)',criteria:'Acceptance criteria',responsible:'Responsible person',
    noMilestones:'No milestones recorded.',milestoneSaved:'Milestone saved.',milestoneDeleted:'Milestone deleted.',milestoneRequired:'Milestone title is required.',
    addRisk:'Register a risk',editRisk:'Edit risk',category:'Category',likelihood:'Likelihood (1–5)',impact:'Impact (1–5)',mitigation:'Prevention or mitigation measures',owner:'Risk owner',review:'Review date',riskScore:'Risk rating',riskOpen:'Open risk',noRisks:'No risks recorded.',riskRequired:'Risk title is required.',riskSaved:'Risk saved.',riskDeleted:'Risk deleted.',
    budget:'Project financial position',currency:'ISO currency (3 letters)',estimated:'Estimated total cost',approved:'Approved budget',committed:'Committed funding',disbursed:'Disbursed funding',spent:'Expenditure to date',gap:'Indicative funding gap',balance:'Indicative budget balance',fundingStatus:'Funding status',assumptions:'Assumptions and calculation method',notes:'Financial notes',saveFinancials:'Save financial position',financialSaved:'Financial position saved.',financialUnavailable:'Financial data is not available to your role.',financialReadOnly:'Read-only: only finance and authorized administrators can change these amounts.',noFinancial:'No financial position has been recorded. Zero values are not an estimate.',
    invalidAmount:'Enter positive amounts or zero.',invalidDates:'The start date must be on or before the due date.',invalidCurrency:'Currency must be a three-letter ISO code.',scoreLow:'Low',scoreMedium:'Moderate',scoreHigh:'High',lastUpdated:'Last updated',confirmDelete:'Confirm deletion of this item?',error:'An error occurred.',schemaMissing:'The Phase 3B Supabase schema is not installed or is incomplete. Run 202611210001_hx_project_delivery_controls.sql in the HORIZONXPERT project, then refresh.',demoShow:'Show examples',demoHide:'Hide examples',demoBannerTitle:'Demonstration mode',demoBannerText:'The examples are fictional, remain in this interface and are never saved to Supabase. They do not describe this project’s real situation.',demoMilestones:'Milestone example',demoRisks:'Risk register example',demoFinancials:'Financial position example',demoFictional:'FICTIONAL DATA',demoNotSaved:'Not saved to the database.'}
} as const;

function dateText(value:string|null,locale:string) {
  if(!value)return '—';
  try{return new Intl.DateTimeFormat(locale,{dateStyle:'medium'}).format(new Date(`${value}T00:00:00`));}catch{return value;}
}
function money(value:number,currency:string,locale:string) {
  try{return new Intl.NumberFormat(locale,{style:'currency',currency,maximumFractionDigits:0}).format(value||0);}
  catch{return `${new Intl.NumberFormat(locale,{maximumFractionDigits:0}).format(value||0)} ${currency}`;}
}

export default function AdminProjectWorkspace({
  project,locale,canReadTerritories,canManageTerritories,canManageMilestones,canManageRisks,canDelete,canReadFinance,canManageFinance,onBack
}:{project:ProjectRef;locale:string;canReadTerritories:boolean;canManageTerritories:boolean;canManageMilestones:boolean;canManageRisks:boolean;canDelete:boolean;canReadFinance:boolean;canManageFinance:boolean;onBack:()=>void}) {
  const fr=locale==='fr';
  const lang=fr?'fr':'en';
  const c=fr?COPY.fr:COPY.en;
  const demoFinancial=DEMO_FINANCIALS[lang];
  const [tab,setTab]=useState<Tab>('milestones');
  const [milestones,setMilestones]=useState<Milestone[]>([]);
  const [risks,setRisks]=useState<Risk[]>([]);
  const [financial,setFinancial]=useState<Financial|null>(null);
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [milestoneForm,setMilestoneForm]=useState({...EMPTY_MILESTONE});
  const [milestoneId,setMilestoneId]=useState<string|null>(null);
  const [showMilestoneForm,setShowMilestoneForm]=useState(false);
  const [riskForm,setRiskForm]=useState({...EMPTY_RISK});
  const [riskId,setRiskId]=useState<string|null>(null);
  const [showRiskForm,setShowRiskForm]=useState(false);
  const [financialForm,setFinancialForm]=useState({...EMPTY_FINANCIAL,currency_code:project.currency_code||'XOF'});
  const [showDemo,setShowDemo]=useState(false);

  const load=useCallback(async()=>{
    if(!supabase){setError(c.noConnection);setLoading(false);return;}
    setLoading(true);setError('');
    const [milestoneResult,riskResult] = await Promise.all([
      supabase.from('hx_project_milestones').select('id,project_id,title,description,status,start_date,due_date,completed_at,progress_percent,acceptance_criteria,responsible_name,display_order,updated_at').eq('project_id',project.id).order('display_order',{ascending:true}).order('due_date',{ascending:true}),
      supabase.from('hx_project_risks').select('id,project_id,title,description,category,likelihood,impact,mitigation,owner_name,status,review_date,updated_at').eq('project_id',project.id).order('updated_at',{ascending:false})
    ]);
    if(!milestoneResult.error)setMilestones((milestoneResult.data||[]) as Milestone[]);
    if(!riskResult.error)setRisks((riskResult.data||[]) as Risk[]);
    let financialError:{code?:string;message:string}|null=null;
    if(canReadFinance){
      const result=await supabase.from('hx_project_financials').select('id,project_id,currency_code,estimated_total,approved_budget,committed_funding,disbursed_funding,expenditure_to_date,funding_status,assumptions,notes,updated_at').eq('project_id',project.id).maybeSingle();
      financialError=result.error;
      if(!result.error&&result.data){
        const raw=result.data as Financial;
        const row:Financial={...raw,estimated_total:Number(raw.estimated_total),approved_budget:Number(raw.approved_budget),committed_funding:Number(raw.committed_funding),disbursed_funding:Number(raw.disbursed_funding),expenditure_to_date:Number(raw.expenditure_to_date)};
        setFinancial(row);
        setFinancialForm({currency_code:row.currency_code,estimated_total:row.estimated_total,approved_budget:row.approved_budget,committed_funding:row.committed_funding,disbursed_funding:row.disbursed_funding,expenditure_to_date:row.expenditure_to_date,funding_status:row.funding_status,assumptions:row.assumptions,notes:row.notes});
      } else if(!result.error){setFinancial(null);setFinancialForm({...EMPTY_FINANCIAL,currency_code:project.currency_code||'XOF'});}
    }
    const errors=[milestoneResult.error,riskResult.error,financialError].filter(Boolean) as {code?:string;message:string}[];
    if(errors.some(isMissingPhase3BSchema))setError(c.schemaMissing);
    else if(errors.length)setError(errors.map(item=>item.message).join(' · '));
    setLoading(false);
  },[project.id,project.currency_code,canReadFinance,c.noConnection,c.schemaMissing]);

  useEffect(()=>{void load();},[load]);

  const riskLevel=useMemo(()=>{
    const score=(risk:Risk)=>risk.likelihood*risk.impact;
    return {high:risks.filter(r=>score(r)>=13&&r.status!=='closed').length,medium:risks.filter(r=>score(r)>=6&&score(r)<13&&r.status!=='closed').length,open:risks.filter(r=>r.status==='open').length};
  },[risks]);
  const milestoneStats=useMemo(()=>{
    const total=milestones.length;
    const completed=milestones.filter(item=>item.status==='completed').length;
    const average=total?Math.round(milestones.reduce((sum,item)=>sum+item.progress_percent,0)/total):0;
    return {total,completed,average};
  },[milestones]);

  function resetMilestone(){setMilestoneId(null);setMilestoneForm({...EMPTY_MILESTONE});setShowMilestoneForm(false);}
  function editMilestone(item:Milestone){setMilestoneId(item.id);setMilestoneForm({title:item.title,description:item.description,status:item.status,start_date:item.start_date||'',due_date:item.due_date||'',progress_percent:String(item.progress_percent),acceptance_criteria:item.acceptance_criteria,responsible_name:item.responsible_name});setShowMilestoneForm(true);}
  async function saveMilestone(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(!supabase||!canManageMilestones||saving)return;
    const title=milestoneForm.title.trim();const progress=Number(milestoneForm.progress_percent);
    if(!title){setError(c.milestoneRequired);return;}
    if(!Number.isInteger(progress)||progress<0||progress>100){setError(c.invalidAmount);return;}
    if(milestoneForm.start_date&&milestoneForm.due_date&&milestoneForm.start_date>milestoneForm.due_date){setError(c.invalidDates);return;}
    setSaving(true);setError('');setNotice('');
    const user=(await supabase.auth.getUser()).data.user;
    const previousMilestone=milestoneId?milestones.find(item=>item.id===milestoneId):undefined;
    const payload={project_id:project.id,title,description:milestoneForm.description.trim(),status:milestoneForm.status,start_date:milestoneForm.start_date||null,due_date:milestoneForm.due_date||null,progress_percent:milestoneForm.status==='completed'?100:progress,completed_at:milestoneForm.status==='completed'?(previousMilestone?.completed_at||new Date().toISOString()):null,acceptance_criteria:milestoneForm.acceptance_criteria.trim(),responsible_name:milestoneForm.responsible_name.trim(),updated_by:user?.id||null};
    const result=milestoneId?await supabase.from('hx_project_milestones').update(payload).eq('id',milestoneId).select('id').maybeSingle():await supabase.from('hx_project_milestones').insert(payload).select('id').maybeSingle();
    if(result.error)setError(result.error.message);else if(!result.data)setError(c.error);else{resetMilestone();setNotice(c.milestoneSaved);await load();}
    setSaving(false);
  }
  async function deleteMilestone(id:string){if(!supabase||!canDelete||!window.confirm(c.confirmDelete))return;const {error:deleteError}=await supabase.from('hx_project_milestones').delete().eq('id',id);if(deleteError)setError(deleteError.message);else{setNotice(c.milestoneDeleted);await load();}}

  function resetRisk(){setRiskId(null);setRiskForm({...EMPTY_RISK});setShowRiskForm(false);}
  function editRisk(item:Risk){setRiskId(item.id);setRiskForm({title:item.title,description:item.description,category:item.category,likelihood:String(item.likelihood),impact:String(item.impact),mitigation:item.mitigation,owner_name:item.owner_name,status:item.status,review_date:item.review_date||''});setShowRiskForm(true);}
  async function saveRisk(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(!supabase||!canManageRisks||saving)return;
    const title=riskForm.title.trim();const likelihood=Number(riskForm.likelihood);const impact=Number(riskForm.impact);
    if(!title){setError(c.riskRequired);return;}
    if(!Number.isInteger(likelihood)||likelihood<1||likelihood>5||!Number.isInteger(impact)||impact<1||impact>5){setError(c.invalidAmount);return;}
    setSaving(true);setError('');setNotice('');const user=(await supabase.auth.getUser()).data.user;
    const payload={project_id:project.id,title,description:riskForm.description.trim(),category:riskForm.category,likelihood,impact,mitigation:riskForm.mitigation.trim(),owner_name:riskForm.owner_name.trim(),status:riskForm.status,review_date:riskForm.review_date||null,updated_by:user?.id||null};
    const result=riskId?await supabase.from('hx_project_risks').update(payload).eq('id',riskId).select('id').maybeSingle():await supabase.from('hx_project_risks').insert(payload).select('id').maybeSingle();
    if(result.error)setError(result.error.message);else if(!result.data)setError(c.error);else{resetRisk();setNotice(c.riskSaved);await load();}
    setSaving(false);
  }
  async function deleteRisk(id:string){if(!supabase||!canDelete||!window.confirm(c.confirmDelete))return;const {error:deleteError}=await supabase.from('hx_project_risks').delete().eq('id',id);if(deleteError)setError(deleteError.message);else{setNotice(c.riskDeleted);await load();}}

  async function saveFinancials(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(!supabase||!canManageFinance||saving)return;
    const currency=financialForm.currency_code.trim().toUpperCase();
    const fields=['estimated_total','approved_budget','committed_funding','disbursed_funding','expenditure_to_date'] as const;
    const amounts=Object.fromEntries(fields.map(key=>[key,Number(financialForm[key])])) as Record<typeof fields[number],number>;
    if(!/^[A-Z]{3}$/.test(currency)){setError(c.invalidCurrency);return;}
    if(fields.some(key=>!Number.isFinite(amounts[key])||amounts[key]<0)){setError(c.invalidAmount);return;}
    if(amounts.disbursed_funding>amounts.committed_funding){setError(fr?'Le montant décaissé ne peut dépasser le financement engagé.':'Disbursed funding cannot exceed committed funding.');return;}
    if(amounts.approved_budget>0&&amounts.expenditure_to_date>amounts.approved_budget){setError(fr?'Les dépenses dépassent le budget approuvé.':'Expenditure exceeds the approved budget.');return;}
    setSaving(true);setError('');setNotice('');const user=(await supabase.auth.getUser()).data.user;
    const payload={project_id:project.id,currency_code:currency,...amounts,funding_status:financialForm.funding_status,assumptions:financialForm.assumptions.trim(),notes:financialForm.notes.trim(),updated_by:user?.id||null};
    const {data,error:saveError}=await supabase.from('hx_project_financials').upsert(payload,{onConflict:'project_id'}).select('id').maybeSingle();
    if(saveError)setError(saveError.message);else if(!data)setError(c.error);else{setNotice(c.financialSaved);await load();}
    setSaving(false);
  }

  const fundingGap=financial?Math.max(0,financial.estimated_total-financial.committed_funding):Math.max(0,Number(financialForm.estimated_total)-Number(financialForm.committed_funding));
  const budgetBalance=financial?financial.approved_budget-financial.expenditure_to_date:Number(financialForm.approved_budget)-Number(financialForm.expenditure_to_date);

  return <section className="hx-admin-data-panel hx-project-workspace">
    <div className="hx-project-workspace-head">
      <button type="button" className="hx-project-back" onClick={onBack}><ArrowLeft size={16}/>{c.back}</button>
      <div className="hx-project-workspace-title"><span className="hx-admin-kicker">{project.code} / {c.workspace.toUpperCase()}</span><h2>{project.name}</h2></div>
      <div className="hx-project-workspace-actions">
        <button type="button" className={showDemo?'hx-project-demo-toggle is-active':'hx-project-demo-toggle'} onClick={()=>setShowDemo(value=>!value)} aria-pressed={showDemo}>{showDemo?<EyeOff size={15}/>:<Eye size={15}/>} {showDemo?c.demoHide:c.demoShow}</button>
        <button type="button" className="hx-module-refresh" onClick={()=>void load()} disabled={loading||saving}>{loading?<LoaderCircle className="hx-spin" size={15}/>:<RefreshCw size={15}/>} {c.refresh}</button>
      </div>
    </div>
    <div className="hx-project-workspace-tabs" role="tablist">
      {(canReadTerritories||canManageTerritories)&&<button type="button" role="tab" aria-selected={tab==='territories'} className={tab==='territories'?'is-active':''} onClick={()=>setTab('territories')}><MapPin size={15}/>{c.territories}</button>}
      <button type="button" role="tab" aria-selected={tab==='milestones'} className={tab==='milestones'?'is-active':''} onClick={()=>setTab('milestones')}><ClipboardList size={15}/>{c.milestones}<span>{milestones.length}</span></button>
      <button type="button" role="tab" aria-selected={tab==='risks'} className={tab==='risks'?'is-active':''} onClick={()=>setTab('risks')}><CircleAlert size={15}/>{c.risks}<span>{riskLevel.open}</span></button>
      {canReadFinance&&<button type="button" role="tab" aria-selected={tab==='financials'} className={tab==='financials'?'is-active':''} onClick={()=>setTab('financials')}><DollarSign size={15}/>{c.financials}</button>}
    </div>
    {showDemo&&<div className="hx-project-demo-banner"><span><Sparkles size={16}/>{c.demoBannerTitle}</span><p>{c.demoBannerText}</p><small>{c.demoNotSaved}</small></div>}
    {error&&<p className="hx-admin-error" role="alert">{error}</p>}{notice&&<p className="hx-admin-success" role="status">{notice}</p>}
    {!canManageTerritories&&!canManageMilestones&&!canManageRisks&&!canManageFinance&&<p className="hx-module-readonly"><ShieldCheck size={15}/>{c.readOnly}</p>}
    {loading?<div className="hx-admin-loading"><LoaderCircle className="hx-spin"/><span>{c.loading}</span></div>:<>
      {tab==='territories'&&(canReadTerritories||canManageTerritories)&&<AdminProjectTerritoriesManager projectId={project.id} locale={locale} canManage={canManageTerritories}/>}
      {tab==='milestones'&&<div className="hx-project-workspace-section">
        <div className="hx-project-workspace-toolbar"><div><strong>{c.milestones}</strong><small>{milestoneStats.completed} / {milestoneStats.total} {fr?'terminés':'completed'} · {milestoneStats.average}% {fr?'de progression moyenne':'average progress'}</small></div>{canManageMilestones&&<button className="hx-project-add" onClick={()=>{resetMilestone();setShowMilestoneForm(true);}}><Plus size={15}/>{c.addMilestone}</button>}</div>
        {showMilestoneForm&&canManageMilestones&&<form className="hx-project-detail-form" onSubmit={saveMilestone}>
          <div className="hx-project-form-heading"><strong>{milestoneId?c.editMilestone:c.addMilestone}</strong><button type="button" onClick={resetMilestone} aria-label={c.cancel}><X size={16}/></button></div>
          <div className="hx-project-detail-grid">
            <label className="wide">{c.title}<input value={milestoneForm.title} onChange={e=>setMilestoneForm({...milestoneForm,title:e.target.value})} required maxLength={180}/></label>
            <label>{c.status}<select value={milestoneForm.status} onChange={e=>setMilestoneForm({...milestoneForm,status:e.target.value as MilestoneStatus,progress_percent:e.target.value==='completed'?'100':milestoneForm.progress_percent})}>{Object.entries(MILESTONE_STATUS).map(([key,value])=><option key={key} value={key}>{value[lang]}</option>)}</select></label>
            <label>{c.progress}<input type="number" min="0" max="100" step="1" value={milestoneForm.progress_percent} onChange={e=>setMilestoneForm({...milestoneForm,progress_percent:e.target.value})}/></label>
            <label>{c.start}<input type="date" value={milestoneForm.start_date} onChange={e=>setMilestoneForm({...milestoneForm,start_date:e.target.value})}/></label>
            <label>{c.due}<input type="date" value={milestoneForm.due_date} onChange={e=>setMilestoneForm({...milestoneForm,due_date:e.target.value})}/></label>
            <label>{c.responsible}<input value={milestoneForm.responsible_name} onChange={e=>setMilestoneForm({...milestoneForm,responsible_name:e.target.value})} maxLength={150}/></label>
            <label className="wide">{c.description}<textarea rows={2} value={milestoneForm.description} onChange={e=>setMilestoneForm({...milestoneForm,description:e.target.value})}/></label>
            <label className="wide">{c.criteria}<textarea rows={2} value={milestoneForm.acceptance_criteria} onChange={e=>setMilestoneForm({...milestoneForm,acceptance_criteria:e.target.value})}/></label>
          </div>
          <div className="hx-project-form-actions"><button type="button" className="hx-module-refresh" onClick={resetMilestone}>{c.cancel}</button><button type="submit" className="hx-project-add" disabled={saving}>{saving?<LoaderCircle className="hx-spin" size={15}/>:<Save size={15}/>} {c.save}</button></div>
        </form>}
        {showDemo&&<div className="hx-project-demo-panel"><div className="hx-project-demo-heading"><div><strong>{c.demoMilestones}</strong><small>{c.demoFictional}</small></div><span>DEMO</span></div><div className="hx-project-detail-list">{DEMO_MILESTONES[lang].map(item=><article key={item.id}><div className="hx-project-detail-item-head"><strong>{item.title}</strong><span className={`hx-project-detail-status status-${item.status}`}>{MILESTONE_STATUS[item.status]?.[lang]||item.status}</span></div><p>{item.description}</p><div className="hx-project-progress"><span style={{width:`${item.progress_percent}%`}}/></div><div className="hx-project-detail-meta"><span>{item.progress_percent}%</span><span><CalendarDays size={13}/>{c.due}: {dateText(item.due_date,locale)}</span><span>{c.responsible}: {item.responsible_name}</span></div><small>{c.criteria}: {item.acceptance_criteria}</small></article>)}</div></div>}
        {milestones.length===0?<p className="hx-admin-empty">{c.noMilestones}</p>:<div className="hx-project-detail-list">{milestones.map(item=><article key={item.id}>
          <div className="hx-project-detail-item-head"><strong>{item.title}</strong><span className={`hx-project-detail-status status-${item.status}`}>{MILESTONE_STATUS[item.status]?.[lang]||item.status}</span></div>
          {item.description&&<p>{item.description}</p>}
          <div className="hx-project-progress"><span style={{width:`${Math.max(0,Math.min(100,item.progress_percent))}%`}}/></div>
          <div className="hx-project-detail-meta"><span>{item.progress_percent}%</span><span><CalendarDays size={13}/>{c.due}: {dateText(item.due_date,locale)}</span>{item.responsible_name&&<span>{c.responsible}: {item.responsible_name}</span>}</div>
          {item.acceptance_criteria&&<small>{c.criteria}: {item.acceptance_criteria}</small>}
          {(canManageMilestones||canDelete)&&<div className="hx-project-detail-actions">{canManageMilestones&&<button onClick={()=>editMilestone(item)}>{fr?'Modifier':'Edit'}</button>}{canDelete&&<button className="danger" onClick={()=>void deleteMilestone(item.id)}><Trash2 size={13}/>{c.delete}</button>}</div>}
        </article>)}</div>}
      </div>}

      {tab==='risks'&&<div className="hx-project-workspace-section">
        <div className="hx-project-risk-summary"><span><strong>{riskLevel.high}</strong>{fr?'élevés':'high'}</span><span><strong>{riskLevel.medium}</strong>{fr?'modérés':'moderate'}</span><span><strong>{riskLevel.open}</strong>{fr?'ouverts':'open'}</span></div>
        <div className="hx-project-workspace-toolbar"><div><strong>{c.risks}</strong><small>{fr?'Évaluation qualitative : probabilité × impact':'Qualitative rating: likelihood × impact'}</small></div>{canManageRisks&&<button className="hx-project-add" onClick={()=>{resetRisk();setShowRiskForm(true);}}><Plus size={15}/>{c.addRisk}</button>}</div>
        {showRiskForm&&canManageRisks&&<form className="hx-project-detail-form" onSubmit={saveRisk}>
          <div className="hx-project-form-heading"><strong>{riskId?c.editRisk:c.addRisk}</strong><button type="button" onClick={resetRisk} aria-label={c.cancel}><X size={16}/></button></div>
          <div className="hx-project-detail-grid">
            <label className="wide">{c.title}<input value={riskForm.title} onChange={e=>setRiskForm({...riskForm,title:e.target.value})} required maxLength={180}/></label>
            <label>{c.category}<select value={riskForm.category} onChange={e=>setRiskForm({...riskForm,category:e.target.value as RiskCategory})}>{Object.entries(RISK_CATEGORIES).map(([key,value])=><option key={key} value={key}>{value[lang]}</option>)}</select></label>
            <label>{c.status}<select value={riskForm.status} onChange={e=>setRiskForm({...riskForm,status:e.target.value as RiskStatus})}>{Object.entries(RISK_STATUS).map(([key,value])=><option key={key} value={key}>{value[lang]}</option>)}</select></label>
            <label>{c.likelihood}<select value={riskForm.likelihood} onChange={e=>setRiskForm({...riskForm,likelihood:e.target.value})}>{[1,2,3,4,5].map(n=><option value={n} key={n}>{n}</option>)}</select></label>
            <label>{c.impact}<select value={riskForm.impact} onChange={e=>setRiskForm({...riskForm,impact:e.target.value})}>{[1,2,3,4,5].map(n=><option value={n} key={n}>{n}</option>)}</select></label>
            <label>{c.owner}<input value={riskForm.owner_name} onChange={e=>setRiskForm({...riskForm,owner_name:e.target.value})} maxLength={150}/></label>
            <label>{c.review}<input type="date" value={riskForm.review_date} onChange={e=>setRiskForm({...riskForm,review_date:e.target.value})}/></label>
            <label className="wide">{c.description}<textarea rows={2} value={riskForm.description} onChange={e=>setRiskForm({...riskForm,description:e.target.value})}/></label>
            <label className="wide">{c.mitigation}<textarea rows={3} value={riskForm.mitigation} onChange={e=>setRiskForm({...riskForm,mitigation:e.target.value})}/></label>
          </div>
          <div className="hx-project-form-actions"><button type="button" className="hx-module-refresh" onClick={resetRisk}>{c.cancel}</button><button type="submit" className="hx-project-add" disabled={saving}>{saving?<LoaderCircle className="hx-spin" size={15}/>:<Save size={15}/>} {c.save}</button></div>
        </form>}
        {showDemo&&<div className="hx-project-demo-panel"><div className="hx-project-demo-heading"><div><strong>{c.demoRisks}</strong><small>{c.demoFictional}</small></div><span>DEMO</span></div><div className="hx-project-detail-list">{DEMO_RISKS[lang].map(item=>{const score=item.likelihood*item.impact;return <article key={item.id}><div className="hx-project-detail-item-head"><strong>{item.title}</strong><span className={`hx-project-risk-score ${score>=13?'high':score>=6?'medium':'low'}`}>{c.riskScore}: {score}/25</span></div><div className="hx-project-detail-meta"><span>{RISK_CATEGORIES[item.category]?.[lang]||item.category}</span><span>{RISK_STATUS[item.status]?.[lang]||item.status}</span><span>{c.review}: {dateText(item.review_date,locale)}</span></div><p>{item.description}</p><small>{c.mitigation}: {item.mitigation}</small><small>{c.owner}: {item.owner_name}</small></article>})}</div></div>}
        {risks.length===0?<p className="hx-admin-empty">{c.noRisks}</p>:<div className="hx-project-detail-list">{risks.map(item=>{const score=item.likelihood*item.impact;return <article key={item.id}>
          <div className="hx-project-detail-item-head"><strong>{item.title}</strong><span className={`hx-project-risk-score ${score>=13?'high':score>=6?'medium':'low'}`}>{c.riskScore}: {score}/25</span></div>
          <div className="hx-project-detail-meta"><span>{RISK_CATEGORIES[item.category]?.[lang]||item.category}</span><span>{RISK_STATUS[item.status]?.[lang]||item.status}</span><span>{c.review}: {dateText(item.review_date,locale)}</span></div>
          {item.description&&<p>{item.description}</p>}
          {item.mitigation&&<small>{c.mitigation}: {item.mitigation}</small>}
          {item.owner_name&&<small>{c.owner}: {item.owner_name}</small>}
          {(canManageRisks||canDelete)&&<div className="hx-project-detail-actions">{canManageRisks&&<button onClick={()=>editRisk(item)}>{fr?'Modifier':'Edit'}</button>}{canDelete&&<button className="danger" onClick={()=>void deleteRisk(item.id)}><Trash2 size={13}/>{c.delete}</button>}</div>}
        </article>})}</div>}
      </div>}

      {tab==='financials'&&canReadFinance&&<div className="hx-project-workspace-section">
        {showDemo&&<div className="hx-project-demo-panel hx-project-demo-financial"><div className="hx-project-demo-heading"><div><strong>{c.demoFinancials}</strong><small>{c.demoFictional}</small></div><span>DEMO</span></div><div className="hx-project-finance-cards"><article><span>{c.estimated}</span><strong>{money(demoFinancial.estimated_total,demoFinancial.currency_code,locale)}</strong></article><article><span>{c.approved}</span><strong>{money(demoFinancial.approved_budget,demoFinancial.currency_code,locale)}</strong></article><article><span>{c.committed}</span><strong>{money(demoFinancial.committed_funding,demoFinancial.currency_code,locale)}</strong></article><article><span>{c.disbursed}</span><strong>{money(demoFinancial.disbursed_funding,demoFinancial.currency_code,locale)}</strong></article><article><span>{c.spent}</span><strong>{money(demoFinancial.expenditure_to_date,demoFinancial.currency_code,locale)}</strong></article><article><span>{c.fundingStatus}</span><strong>{FUNDING_STATUS[demoFinancial.funding_status]?.[lang]||demoFinancial.funding_status}</strong></article></div><div className="hx-project-demo-financial-note"><span>{fr?'Besoin indicatif de financement':'Indicative funding gap'}: <strong>{money(demoFinancial.estimated_total-demoFinancial.committed_funding,demoFinancial.currency_code,locale)}</strong></span><span>{fr?'Solde budgétaire indicatif':'Indicative budget balance'}: <strong>{money(demoFinancial.approved_budget-demoFinancial.expenditure_to_date,demoFinancial.currency_code,locale)}</strong></span></div><p>{demoFinancial.assumptions} {demoFinancial.notes}</p></div>}
        <div className="hx-project-workspace-toolbar"><div><strong>{c.budget}</strong><small>{financial?`${c.lastUpdated} ${new Intl.DateTimeFormat(lang,{dateStyle:'medium'}).format(new Date(financial.updated_at||new Date().toISOString()))}`:c.noFinancial}</small></div></div>
        {!financial&&<p className="hx-project-finance-note"><ShieldCheck size={15}/>{c.noFinancial}</p>}
        {!canManageFinance&&<p className="hx-module-readonly"><ShieldCheck size={15}/>{c.financialReadOnly}</p>}
        <div className="hx-project-finance-cards">
          <article><span>{c.gap}</span><strong>{money(fundingGap,financialForm.currency_code,locale)}</strong></article>
          <article><span>{c.balance}</span><strong>{money(budgetBalance,financialForm.currency_code,locale)}</strong></article>
          <article><span>{c.fundingStatus}</span><strong>{(FUNDING_STATUS[financial?.funding_status||financialForm.funding_status]?.[lang]||financialForm.funding_status)}</strong></article>
        </div>
        <form className="hx-project-detail-form" onSubmit={saveFinancials}>
          <div className="hx-project-detail-grid">
            <label>{c.currency}<input value={financialForm.currency_code} onChange={e=>setFinancialForm({...financialForm,currency_code:e.target.value.toUpperCase()})} maxLength={3} disabled={!canManageFinance}/></label>
            <label>{c.fundingStatus}<select value={financialForm.funding_status} onChange={e=>setFinancialForm({...financialForm,funding_status:e.target.value})} disabled={!canManageFinance}>{Object.entries(FUNDING_STATUS).map(([key,value])=><option key={key} value={key}>{value[lang]}</option>)}</select></label>
            {(['estimated_total','approved_budget','committed_funding','disbursed_funding','expenditure_to_date'] as const).map((key,index)=><label key={key}>{[c.estimated,c.approved,c.committed,c.disbursed,c.spent][index]}<input type="number" min="0" step="0.01" value={String(financialForm[key])} onChange={e=>setFinancialForm({...financialForm,[key]:e.target.value===''?0:Number(e.target.value)})} disabled={!canManageFinance}/></label>)}
            <label className="wide">{c.assumptions}<textarea rows={3} value={financialForm.assumptions} onChange={e=>setFinancialForm({...financialForm,assumptions:e.target.value})} disabled={!canManageFinance}/></label>
            <label className="wide">{c.notes}<textarea rows={2} value={financialForm.notes} onChange={e=>setFinancialForm({...financialForm,notes:e.target.value})} disabled={!canManageFinance}/></label>
          </div>
          {canManageFinance&&<div className="hx-project-form-actions"><button type="submit" className="hx-project-add" disabled={saving}>{saving?<LoaderCircle className="hx-spin" size={15}/>:<Save size={15}/>} {c.saveFinancials}</button></div>}
        </form>
        <p className="hx-project-finance-disclaimer"><ShieldCheck size={14}/>{fr?'Les écarts affichés sont des calculs indicatifs à partir des montants saisis. Ils ne constituent ni une validation comptable ni une preuve de financement.':'Displayed gaps are indicative calculations based on entered amounts. They are not an accounting validation or proof of funding.'}</p>
      </div>}
    </>}
  </section>;
}
