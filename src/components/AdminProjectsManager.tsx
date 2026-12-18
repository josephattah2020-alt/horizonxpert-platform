import {useCallback,useEffect,useState,type FormEvent} from 'react';
import {ClipboardList,LoaderCircle,Plus,RefreshCw,Save,ShieldCheck,X} from 'lucide-react';
import {supabase} from '../lib/supabase';
import AdminProjectWorkspace from './AdminProjectWorkspace';
import {canCreateProjectInScope,getProjectAccess,type HxPermissionScope,type HxProjectTerritory} from '../lib/hxProjectAccess';

type ProjectStatus = 'idea'|'scoping'|'prequalification'|'study'|'structuring'|'validation'|'preparation'|'in_development'|'execution'|'operation'|'paused'|'closed';
type Visibility = 'internal'|'partner'|'public';
type Project = {
  id:string;code:string;slug:string;name:string;owner_entity:string;ecosystem_slug:string|null;
  pole_code:string|null;project_type:string;description:string;objective:string;status:ProjectStatus;
  visibility:Visibility;country_code:string|null;currency_code:string;impact_summary:string;funding_mode:string;
  funding_status:string;priority:'low'|'normal'|'high'|'critical';start_date:string|null;target_date:string|null;
  project_manager_name:string;created_at:string;updated_at:string;territories?:HxProjectTerritory[];
};
type FormState = {
  code:string;slug:string;name:string;owner_entity:string;ecosystem_slug:string;pole_code:string;
  project_type:string;description:string;objective:string;status:ProjectStatus;visibility:Visibility;
  country_code:string;currency_code:string;impact_summary:string;priority:'low'|'normal'|'high'|'critical';
  start_date:string;target_date:string;project_manager_name:string;
};

const EMPTY:FormState = {
  code:'',slug:'',name:'',owner_entity:'HORIZONXPERT',ecosystem_slug:'',pole_code:'',
  project_type:'business_project',description:'',objective:'',status:'scoping',
  visibility:'internal',country_code:'',currency_code:'XOF',impact_summary:'',priority:'normal',
  start_date:'',target_date:'',project_manager_name:''
};
const STATUS:Record<ProjectStatus,{fr:string;en:string}> = {
  idea:{fr:'Idée',en:'Idea'},scoping:{fr:'Cadrage',en:'Scoping'},
  prequalification:{fr:'Préqualification',en:'Pre-qualification'},study:{fr:'Étude',en:'Study'},
  structuring:{fr:'Structuration',en:'Structuring'},validation:{fr:'Validation',en:'Validation'},
  preparation:{fr:'Préparation',en:'Preparation'},in_development:{fr:'En développement',en:'In development'},
  execution:{fr:'Exécution',en:'Execution'},operation:{fr:'En exploitation',en:'Operating'},
  paused:{fr:'En pause',en:'Paused'},closed:{fr:'Clôturé',en:'Closed'}
};
const COPY = {
  fr:{
    title:'Portefeuille de projets',intro:'Registre central des projets prioritaires et des futurs projets du groupe.',
    add:'Nouveau projet',edit:'Modifier',save:'Enregistrer',cancel:'Annuler',refresh:'Actualiser',
    loading:'Chargement du portefeuille…',empty:'Aucun projet enregistré.',noConnection:'Connexion Supabase indisponible.',schemaMissing:'Le schéma du portefeuille n’est pas à jour. Exécutez les migrations HORIZONXPERT Phase 1, Phase 3A et Phase 3B, notamment 202611210001_hx_project_delivery_controls.sql, puis actualisez.',
    readOnly:'Lecture seule : votre rôle ne permet pas de modifier les fiches projets.',
    code:'Code projet',slug:'Identifiant',name:'Nom du projet',owner:'Entité porteuse',
    ecosystem:'Écosystème associé',pole:'Pôle stratégique',type:'Type de projet',description:'Description vérifiable',
    objective:'Objectif et résultats attendus',status:'Étape du projet',visibility:'Visibilité',
    country:'Pays (code ISO)',currency:'Devise du projet (ISO)',priorityLabel:'Priorité',startDate:'Date de démarrage',targetDate:'Date cible',manager:'Responsable du projet',
    priorities:{low:'Basse',normal:'Normale',high:'Haute',critical:'Critique'},impact:'Impact attendu — à mesurer',required:'Le code, l’identifiant et le nom sont obligatoires.',
    invalid:'L’identifiant doit contenir uniquement des lettres minuscules, chiffres et tirets.',
    saved:'Fiche projet enregistrée.',error:'Impossible d’enregistrer la fiche.',
    funding:'Financement',fundingModes:{not_assessed:'Non évalué',internal:'Fonds internes',grant:'Subvention',sponsorship:'Sponsoring',crowdfunding:'Financement participatif',equity:'Participation au capital',debt:'Dette',mixed:'Financement mixte'},
    fundingStatuses:{not_assessed:'Non évalué',preparation:'En préparation',expression_of_interest:'Manifestations d’intérêt',pending_legal_validation:'En attente de validation juridique',approved:'Approuvé',open:'Ouvert',closed:'Clôturé'},
    r3:'R3 Crowdfunding est intégré à la feuille de route. Les fiches, pitchs et expressions d’intérêt pourront être préparés ; aucune collecte ni souscription n’est active.',
    internal:'Interne',partner:'Partenaires autorisés',public:'Public',publicPending:'La visibilité publique est enregistrée comme intention. Aucun circuit de publication publique n’est encore ouvert.',
    poleNames:{P1:'Commerce, négoce et marchés',P2:'Industrie, équipements et infrastructures',P3:'Agriculture et économie verte',P4:'Ingénierie, services et numérique',P5:'Développement territorial et impact',P6:'Distribution, représentation commerciale et services multisectoriels'},
    priority:'Projet prioritaire',created:'Mis à jour le',noAmount:'Aucun montant de financement n’est déclaré dans ce registre.',
    openWorkspace:'Ouvrir l’espace projet',
  },
  en:{
    title:'Project portfolio',intro:'Central register for priority projects and future group projects.',
    add:'New project',edit:'Edit',save:'Save',cancel:'Cancel',refresh:'Refresh',
    loading:'Loading portfolio…',empty:'No projects registered.',noConnection:'Supabase connection unavailable.',schemaMissing:'The portfolio schema is not up to date. Apply the HORIZONXPERT Phase 1, Phase 3A and Phase 3B migrations, including 202611210001_hx_project_delivery_controls.sql, then refresh.',
    readOnly:'Read-only: your role cannot edit project records.',
    code:'Project code',slug:'Identifier',name:'Project name',owner:'Owner entity',
    ecosystem:'Associated ecosystem',pole:'Strategic pole',type:'Project type',description:'Verifiable description',
    objective:'Objective and expected results',status:'Project stage',visibility:'Visibility',
    country:'Country (ISO code)',currency:'Project currency (ISO)',priorityLabel:'Priority',startDate:'Start date',targetDate:'Target date',manager:'Project manager',
    priorities:{low:'Low',normal:'Normal',high:'High',critical:'Critical'},impact:'Expected impact — to be measured',required:'Code, identifier and name are required.',
    invalid:'Identifier must contain lowercase letters, numbers and hyphens only.',
    saved:'Project record saved.',error:'Could not save the project record.',
    funding:'Funding',fundingModes:{not_assessed:'Not assessed',internal:'Internal funds',grant:'Grant',sponsorship:'Sponsorship',crowdfunding:'Crowdfunding',equity:'Equity',debt:'Debt',mixed:'Blended finance'},
    fundingStatuses:{not_assessed:'Not assessed',preparation:'In preparation',expression_of_interest:'Expressions of interest',pending_legal_validation:'Pending legal validation',approved:'Approved',open:'Open',closed:'Closed'},
    r3:'R3 Crowdfunding is part of the roadmap. Project pages, pitches and expressions of interest may be prepared; no collection or subscription is active.',
    internal:'Internal',partner:'Authorized partners',public:'Public',publicPending:'Public visibility is recorded as an intention. No public publishing workflow is open yet.',
    poleNames:{P1:'Trade, procurement and markets',P2:'Industry, equipment and infrastructure',P3:'Agriculture and green economy',P4:'Engineering, services and digital',P5:'Territorial development and impact',P6:'Distribution, commercial representation and multisectoral services'},
    priority:'Priority project',created:'Updated',noAmount:'No funding amount is declared in this register.',
    openWorkspace:'Open project workspace',
  }
} as const;

function formatDate(value:string|null|undefined,locale:string) {
  if(!value)return '—';
  const date=new Date(`${value.slice(0,10)}T00:00:00`);
  if(Number.isNaN(date.getTime()))return value;
  return new Intl.DateTimeFormat(locale,{dateStyle:'medium'}).format(date);
}

function isMissingProjectSchema(error:{code?:string;message?:string}|null|undefined) {
  if(!error)return false;
  return ['42703','42P01','PGRST204','PGRST205'].includes(error.code||'') ||
    /column .* does not exist|relation .* does not exist|could not find the table|schema cache/i.test(error.message||'');
}

export default function AdminProjectsManager({locale,canManage,canDelete,canReadFinance,canManageFinance,permissionScopes}:{locale:string;canManage:boolean;canDelete:boolean;canReadFinance:boolean;canManageFinance:boolean;permissionScopes:HxPermissionScope[]}) {
  const c=locale==='fr'?COPY.fr:COPY.en;
  const lang=locale==='fr'?'fr':'en';
  const [items,setItems]=useState<Project[]>([]);
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [editingId,setEditingId]=useState<string|null>(null);
  const [form,setForm]=useState<FormState>({...EMPTY});
  const [showForm,setShowForm]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [selectedProject,setSelectedProject]=useState<Project|null>(null);
  const scopesAvailable=permissionScopes.length>0;
  const canCreateAnyProject=scopesAvailable
    ? permissionScopes.some(scope=>scope.code==='projects.manage'&&['global','country','pole','ecosystem'].includes(scope.scope_type))
    : canManage;
  const accessFor=(item:Project)=>{
    if(scopesAvailable)return getProjectAccess(permissionScopes,item);
    return {canRead:true,canReadTerritories:canManage,canManageTerritories:canManage,canManage,canDelete,canManageMilestones:canManage,canManageRisks:canManage,canReadFinance,canManageFinance};
  };
  const selectedAccess=selectedProject?accessFor(selectedProject):null;

  const load=useCallback(async()=>{
    if(!supabase){setError(c.noConnection);setLoading(false);return;}
    setLoading(true);setError('');
    const {data,error:queryError}=await supabase
      .from('hx_projects')
      .select('id,code,slug,name,owner_entity,ecosystem_slug,pole_code,project_type,description,objective,status,visibility,country_code,currency_code,impact_summary,funding_mode,funding_status,priority,start_date,target_date,project_manager_name,created_at,updated_at')
      .order('updated_at',{ascending:false});
    if(queryError){setItems([]);setError(isMissingProjectSchema(queryError)?c.schemaMissing:queryError.message);}
    else {
      const projects=(data||[]) as Project[];
      if(projects.length){
        const {data:territoryRows,error:territoryError}=await supabase
          .from('hx_project_territories')
          .select('project_id,scope_type,scope_id')
          .in('project_id',projects.map(item=>item.id));
        if(territoryError){
          setItems(projects.map(item=>({...item,territories:[]})));
          setError(lang==='fr'
            ? `Les périmètres territoriaux n’ont pas pu être chargés : ${territoryError.message}`
            : `Project territory scopes could not be loaded: ${territoryError.message}`);
        }else{
          const byProject=new Map<string,HxProjectTerritory[]>();
          for(const row of territoryRows||[]){
            const list=byProject.get(row.project_id)||[];
            list.push({scope_type:row.scope_type,scope_id:row.scope_id});
            byProject.set(row.project_id,list);
          }
          setItems(projects.map(item=>({...item,territories:byProject.get(item.id)||[]})));
        }
      }else setItems([]);
    }
    setLoading(false);
  },[c.noConnection,c.schemaMissing,lang]);

  useEffect(()=>{void load();},[load]);

  function reset(){
    setEditingId(null);setForm({...EMPTY});setShowForm(false);setError('');setNotice('');
  }

  function edit(item:Project){
    setEditingId(item.id);
    setForm({
      code:item.code,slug:item.slug,name:item.name,owner_entity:item.owner_entity||'HORIZONXPERT',
      ecosystem_slug:item.ecosystem_slug||'',pole_code:item.pole_code||'',project_type:item.project_type||'business_project',
      description:item.description||'',objective:item.objective||'',status:item.status,
      visibility:item.visibility,country_code:item.country_code||'',currency_code:item.currency_code||'XOF',
      impact_summary:item.impact_summary||'',priority:item.priority||'normal',start_date:item.start_date||'',
      target_date:item.target_date||'',project_manager_name:item.project_manager_name||''
    });
    setShowForm(true);setError('');setNotice('');
  }

  function openProjectWorkspace(item:Project){
    setSelectedProject(item);
    setError('');
    setNotice('');
  }

  async function save(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(!supabase||saving)return;
    const existingProject=editingId?items.find(item=>item.id===editingId):undefined;
    const authorized=editingId
      ? (existingProject ? accessFor(existingProject).canManage : false)
      : (scopesAvailable ? canCreateProjectInScope(permissionScopes,{country_code:form.country_code,pole_code:form.pole_code,ecosystem_slug:form.ecosystem_slug}) : canManage);
    if(!authorized){setError(c.readOnly);return;}
    const code=form.code.trim().toUpperCase();
    const slug=form.slug.trim().toLowerCase();
    const name=form.name.trim();
    const currency=form.currency_code.trim().toUpperCase();
    if(!code||!slug||!name){setError(c.required);return;}
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)){setError(c.invalid);return;}
    if(!/^[A-Z]{3}$/.test(currency)){setError(lang==='fr'?'La devise doit être un code ISO de trois lettres.':'Currency must be a three-letter ISO code.');return;}
    if(form.start_date&&form.target_date&&form.start_date>form.target_date){setError(lang==='fr'?'La date cible doit être postérieure ou égale à la date de démarrage.':'Target date must be on or after the start date.');return;}
    setSaving(true);setError('');setNotice('');
    const user=(await supabase.auth.getUser()).data.user;
    const payload={
      code,slug,name,owner_entity:form.owner_entity.trim()||'HORIZONXPERT',
      ecosystem_slug:form.ecosystem_slug.trim()||null,pole_code:form.pole_code||null,
      project_type:form.project_type.trim()||'business_project',
      description:form.description.trim(),objective:form.objective.trim(),status:form.status,
      visibility:form.visibility,country_code:form.country_code.trim().toUpperCase()||null,currency_code:currency,
      impact_summary:form.impact_summary.trim(),priority:form.priority,start_date:form.start_date||null,
      target_date:form.target_date||null,project_manager_name:form.project_manager_name.trim(),updated_by:user?.id||null
    };
    const result=editingId
      ? await supabase.from('hx_projects').update(payload).eq('id',editingId).select('id').maybeSingle()
      : await supabase.from('hx_projects').insert(payload).select('id').maybeSingle();
    if(result.error){setError(result.error.message||c.error);}
    else if(!result.data){setError(c.error);}
    else{reset();setNotice(c.saved);await load();}
    setSaving(false);
  }

  const labelStatus=(status:ProjectStatus)=>STATUS[status]?.[lang]||status;
  if(selectedProject){
    return <AdminProjectWorkspace project={selectedProject} locale={locale} canReadTerritories={selectedAccess?.canReadTerritories??canManage} canManageTerritories={selectedAccess?.canManageTerritories??canManage} canManageMilestones={selectedAccess?.canManageMilestones??canManage} canManageRisks={selectedAccess?.canManageRisks??canManage} canDelete={selectedAccess?.canDelete??canDelete} canReadFinance={selectedAccess?.canReadFinance??canReadFinance} canManageFinance={selectedAccess?.canManageFinance??canManageFinance} onBack={()=>setSelectedProject(null)}/>;
  }

  return (
    <section className="hx-admin-data-panel hx-project-manager">
        <div className="hx-admin-section-heading">
          <div><span className="hx-admin-kicker">HORIZONXPERT / PORTFOLIO & DELIVERY</span><h2>{c.title}</h2></div>
          <span className="hx-admin-count">{items.length}</span>
        </div>
        <p className="hx-module-intro">{c.intro}</p>
        <div className="hx-project-toolbar">
          <span><ClipboardList size={16}/>{items.length} {lang==='fr'?'dossier(s) suivi(s)':'record(s) tracked'}</span>
          <div>
            <button className="hx-module-refresh" onClick={()=>void load()} disabled={loading||saving}>
              {loading?<LoaderCircle className="hx-spin" size={15}/>:<RefreshCw size={15}/>} {c.refresh}
            </button>
            {canCreateAnyProject&&<button className="hx-project-add" onClick={()=>{reset();setShowForm(true);}}><Plus size={16}/>{c.add}</button>}
          </div>
        </div>
        {!canManage&&<p className="hx-module-readonly"><ShieldCheck size={15}/>{c.readOnly}</p>}
        <div className="hx-project-r3-note"><ShieldCheck size={17}/><span>{c.r3}</span></div>
        {error&&<p className="hx-admin-error" role="alert">{error}</p>}
        {notice&&<p className="hx-admin-success" role="status">{notice}</p>}

        {showForm&&canManage&&<form className="hx-project-form" onSubmit={save}>
          <div className="hx-project-form-heading"><strong>{editingId?c.edit:c.add}</strong><button type="button" onClick={reset} aria-label={c.cancel}><X size={17}/></button></div>
          <div className="hx-project-form-grid">
            <label>{c.code}<input value={form.code} onChange={e=>setForm({...form,code:e.target.value})} required maxLength={40}/></label>
            <label>{c.slug}<input value={form.slug} onChange={e=>setForm({...form,slug:e.target.value.toLowerCase().replace(/\s+/g,'-')})} required maxLength={80}/></label>
            <label>{c.name}<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required maxLength={160}/></label>
            <label>{c.owner}<input value={form.owner_entity} onChange={e=>setForm({...form,owner_entity:e.target.value})} maxLength={160}/></label>
            <label>{c.ecosystem}<input value={form.ecosystem_slug} onChange={e=>setForm({...form,ecosystem_slug:e.target.value})} placeholder="equipmall"/></label>
            <label>{c.pole}<select value={form.pole_code} onChange={e=>setForm({...form,pole_code:e.target.value})}><option value="">—</option>{Object.entries(c.poleNames).map(([code,name])=><option value={code} key={code}>{code} — {name}</option>)}</select></label>
            <label>{c.type}<input value={form.project_type} onChange={e=>setForm({...form,project_type:e.target.value})} maxLength={80}/></label>
            <label>{c.status}<select value={form.status} onChange={e=>setForm({...form,status:e.target.value as ProjectStatus})}>{Object.entries(STATUS).map(([value,names])=><option value={value} key={value}>{names[lang]}</option>)}</select></label>
            <label>{c.visibility}<select value={form.visibility} onChange={e=>setForm({...form,visibility:e.target.value as Visibility})}><option value="internal">{c.internal}</option><option value="partner">{c.partner}</option><option value="public" disabled>{c.public} — {lang==='fr'?'publication non disponible':'publishing unavailable'}</option></select></label>
            <label>{c.country}<input value={form.country_code} onChange={e=>setForm({...form,country_code:e.target.value.toUpperCase()})} maxLength={2} placeholder="TG"/></label>
            <label>{c.currency}<input value={form.currency_code} onChange={e=>setForm({...form,currency_code:e.target.value.toUpperCase()})} maxLength={3} placeholder="XOF" required/></label>
            <label>{c.priorityLabel}<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value as FormState['priority']})}>{Object.entries(c.priorities).map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label>
            <label>{c.startDate}<input type="date" value={form.start_date} onChange={e=>setForm({...form,start_date:e.target.value})}/></label>
            <label>{c.targetDate}<input type="date" value={form.target_date} onChange={e=>setForm({...form,target_date:e.target.value})}/></label>
            <label>{c.manager}<input value={form.project_manager_name} onChange={e=>setForm({...form,project_manager_name:e.target.value})} maxLength={160}/></label>
            <label className="wide">{c.description}<textarea rows={3} value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
            <label className="wide">{c.objective}<textarea rows={3} value={form.objective} onChange={e=>setForm({...form,objective:e.target.value})}/></label>
            <label className="wide">{c.impact}<textarea rows={2} value={form.impact_summary} onChange={e=>setForm({...form,impact_summary:e.target.value})}/></label>
          </div>
          <div className="hx-project-form-actions"><button type="button" className="hx-module-refresh" onClick={reset}>{c.cancel}</button><button type="submit" className="hx-project-add" disabled={saving}>{saving?<LoaderCircle className="hx-spin" size={15}/>:<Save size={15}/>} {c.save}</button></div>
        </form>}

        {loading?<div className="hx-admin-loading"><LoaderCircle className="hx-spin"/><span>{c.loading}</span></div>:
          items.length===0?<p className="hx-admin-empty">{c.empty}</p>:
          <div className="hx-project-grid">
            {items.map(item=>{
              const access=accessFor(item);
              const mode=c.fundingModes[item.funding_mode as keyof typeof c.fundingModes]||item.funding_mode;
              const fundingStatus=c.fundingStatuses[item.funding_status as keyof typeof c.fundingStatuses]||item.funding_status;
              return (
                <article className="hx-project-card" key={item.id}>
                  <div className="hx-project-card-top"><span className="hx-project-code">{item.code}</span><span className={`hx-project-stage stage-${item.status}`}>{labelStatus(item.status)}</span></div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="hx-project-meta">
                    <span>{item.pole_code?`${item.pole_code} · ${c.poleNames[item.pole_code as keyof typeof c.poleNames]||item.pole_code}`:c.priority}</span>
                    <span>{item.ecosystem_slug?`Ecosystem: ${item.ecosystem_slug}`:item.owner_entity}</span>
                    <span>{c.priorityLabel}: {c.priorities[item.priority]||item.priority}</span>
                    <span>{c.currency}: {item.currency_code}</span>
                    {item.project_manager_name&&<span>{c.manager}: {item.project_manager_name}</span>}
                    {(item.start_date||item.target_date)&&<span>{item.start_date?formatDate(item.start_date,lang):'—'} → {item.target_date?formatDate(item.target_date,lang):'—'}</span>}
                  </div>
                  <div className="hx-project-funding"><span>{c.funding}</span><strong>{mode} · {fundingStatus}</strong><small>{c.noAmount}</small></div>
                  {item.visibility==='public'&&<p className="hx-project-public-note"><ShieldCheck size={14}/>{c.publicPending}</p>}
                  <div className="hx-project-card-bottom">
                    <span>{c.created} {new Intl.DateTimeFormat(lang,{dateStyle:'medium'}).format(new Date(item.updated_at))}</span>
                    <div>{access.canManage&&<button onClick={()=>edit(item)}>{c.edit}</button>}{access.canRead&&<button onClick={()=>openProjectWorkspace(item)}>{c.openWorkspace}</button>}</div>
                  </div>
                </article>
              );
            })}
          </div>
        }

    </section>
  );
}
