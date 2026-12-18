import {useCallback,useEffect,useMemo,useState,type FormEvent} from 'react';
import {LoaderCircle,MapPin,Plus,RefreshCw,Save,ShieldCheck,Trash2,X} from 'lucide-react';
import {supabase} from '../lib/supabase';

type ScopeType='continent'|'country'|'region';
type DeploymentStatus='pilot'|'planned'|'active'|'completed'|'paused';
type Territory={
  id:string;project_id:string;scope_type:ScopeType;scope_id:string;
  continent_id:string|null;country_id:string|null;region_id:string|null;
  deployment_status:DeploymentStatus;phase_order:number;is_primary:boolean;notes:string;
  created_at:string;updated_at:string;
};
type Continent={id:string;code:string};
type Country={id:string;iso2:string};
type Region={id:string;code:string;name:string;name_fr:string;name_en:string;admin_level:number|null};
type FormState={scope_type:ScopeType;scope_id:string;deployment_status:DeploymentStatus;phase_order:string;is_primary:boolean;notes:string};

const EMPTY:FormState={scope_type:'region',scope_id:'',deployment_status:'planned',phase_order:'1',is_primary:false,notes:''};
const STATUS:Record<DeploymentStatus,{fr:string;en:string}>={
  pilot:{fr:'Projet pilote',en:'Pilot'},planned:{fr:'Planifié',en:'Planned'},
  active:{fr:'Actif',en:'Active'},completed:{fr:'Terminé',en:'Completed'},paused:{fr:'En pause',en:'Paused'}
};
const COPY={
  fr:{
    title:'Couverture territoriale & déploiement',intro:'Définissez les territoires concernés et l’ordre de déploiement du projet.',
    add:'Ajouter un territoire',edit:'Modifier le déploiement',save:'Enregistrer',cancel:'Annuler',refresh:'Actualiser',
    scope:'Type de territoire',continent:'Continent',country:'Pays',region:'Région / préfecture',territory:'Territoire',
    status:'État du déploiement',phase:'Ordre de phase',primaryField:'Territoire principal',notes:'Notes de déploiement',
    empty:'Aucun territoire associé à ce projet.',loading:'Chargement des territoires…',readOnly:'Lecture seule : vous ne disposez pas du droit de gérer les territoires de ce projet.',
    missing:'Le registre territorial ou la table des territoires du projet est indisponible. Vérifiez les tables hx_continents, hx_countries, hx_regions et hx_project_territories dans Supabase.',
    required:'Sélectionnez un territoire et indiquez un ordre de phase valide.',duplicate:'Ce territoire est déjà associé au projet.',primaryExists:'Un territoire principal est déjà défini. Modifiez d’abord son statut avant d’en choisir un autre.',
    saved:'Déploiement territorial enregistré.',deleted:'Territoire retiré du projet.',error:'Impossible d’enregistrer le déploiement territorial.',
    confirmDelete:'Retirer ce territoire du projet ?',noOptions:'Aucun territoire disponible pour ce type.',
    primaryLabel:'Principal',phaseLabel:'Phase',scopeLabel:'Périmètre',catalogError:'Les référentiels géographiques ne sont pas accessibles avec ce compte.'
  },
  en:{
    title:'Territorial coverage & deployment',intro:'Define the territories covered and the project rollout sequence.',
    add:'Add territory',edit:'Edit deployment',save:'Save',cancel:'Cancel',refresh:'Refresh',
    scope:'Territory type',continent:'Continent',country:'Country',region:'Region / prefecture',territory:'Territory',
    status:'Deployment status',phase:'Phase order',primaryField:'Primary territory',notes:'Deployment notes',
    empty:'No territory is linked to this project.',loading:'Loading territories…',readOnly:'Read-only: you do not have permission to manage this project’s territories.',
    missing:'The territorial registry or project-territory table is unavailable. Check hx_continents, hx_countries, hx_regions and hx_project_territories in Supabase.',
    required:'Select a territory and enter a valid phase order.',duplicate:'This territory is already linked to the project.',primaryExists:'A primary territory is already set. Change its status before selecting another.',
    saved:'Territorial deployment saved.',deleted:'Territory removed from the project.',error:'Could not save territorial deployment.',
    confirmDelete:'Remove this territory from the project?',noOptions:'No territories are available for this type.',
    primaryLabel:'Primary',phaseLabel:'Phase',scopeLabel:'Scope',catalogError:'Geographic reference data is not accessible to this account.'
  }
} as const;

function missingSchema(error:{code?:string;message?:string}|null|undefined){
  if(!error)return false;
  return ['42P01','42703','PGRST204','PGRST205'].includes(error.code||'')||/does not exist|could not find the table|schema cache/i.test(error.message||'');
}

export default function AdminProjectTerritoriesManager({projectId,locale,canManage}:{projectId:string;locale:string;canManage:boolean}){
  const fr=locale==='fr';
  const t=fr?COPY.fr:COPY.en;
  const [items,setItems]=useState<Territory[]>([]);
  const [continents,setContinents]=useState<Continent[]>([]);
  const [countries,setCountries]=useState<Country[]>([]);
  const [regions,setRegions]=useState<Region[]>([]);
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [showForm,setShowForm]=useState(false);
  const [editingId,setEditingId]=useState<string|null>(null);
  const [form,setForm]=useState<FormState>({...EMPTY});
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');

  const load=useCallback(async()=>{
    if(!supabase){setError(t.missing);setLoading(false);return;}
    setLoading(true);setError('');
    const [territoryResult,continentResult,countryResult,regionResult]=await Promise.all([
      supabase.from('hx_project_territories')
        .select('id,project_id,scope_type,scope_id,continent_id,country_id,region_id,deployment_status,phase_order,is_primary,notes,created_at,updated_at')
        .eq('project_id',projectId).order('phase_order',{ascending:true}).order('created_at',{ascending:true}),
      supabase.from('hx_continents').select('id,code').order('code',{ascending:true}),
      supabase.from('hx_countries').select('id,iso2').order('iso2',{ascending:true}),
      supabase.from('hx_regions').select('id,code,name,name_fr,name_en,admin_level').order('code',{ascending:true})
    ]);
    const errors=[territoryResult.error,continentResult.error,countryResult.error,regionResult.error].filter(Boolean) as {code?:string;message:string}[];
    if(errors.length){
      setItems([]);setContinents([]);setCountries([]);setRegions([]);
      setError(errors.some(missingSchema)?t.missing:t.catalogError);
    }else{
      setItems((territoryResult.data||[]) as Territory[]);
      setContinents((continentResult.data||[]) as Continent[]);
      setCountries((countryResult.data||[]) as Country[]);
      setRegions((regionResult.data||[]) as Region[]);
    }
    setLoading(false);
  },[projectId,t.catalogError,t.missing]);

  useEffect(()=>{void load();},[load]);

  const regionById=useMemo(()=>new Map(regions.map(item=>[item.id,item])),[regions]);
  const countryById=useMemo(()=>new Map(countries.map(item=>[item.id,item])),[countries]);
  const continentById=useMemo(()=>new Map(continents.map(item=>[item.id,item])),[continents]);
  const options=useMemo(()=>{
    if(form.scope_type==='continent')return continents.map(item=>({id:item.id,label:item.code}));
    if(form.scope_type==='country')return countries.map(item=>({id:item.id,label:item.iso2}));
    return regions.map(item=>({id:item.id,label:`${fr?(item.name_fr||item.name):(item.name_en||item.name)} (${item.code})`}));
  },[form.scope_type,continents,countries,regions,fr]);

  function territoryName(item:Territory){
    if(item.scope_type==='region'){
      const region=item.region_id?regionById.get(item.region_id):undefined;
      return region?`${fr?(region.name_fr||region.name):(region.name_en||region.name)} (${region.code})`:item.scope_id;
    }
    if(item.scope_type==='country')return (item.country_id?countryById.get(item.country_id)?.iso2:undefined)||item.scope_id;
    return (item.continent_id?continentById.get(item.continent_id)?.code:undefined)||item.scope_id;
  }

  function reset(){setEditingId(null);setForm({...EMPTY,phase_order:String(Math.max(0,...items.map(item=>item.phase_order))+1)});setShowForm(false);setError('');}
  function startAdd(){reset();setShowForm(true);setNotice('');}
  function edit(item:Territory){
    const scopeId=item.scope_type==='continent'?item.continent_id:item.scope_type==='country'?item.country_id:item.region_id;
    setEditingId(item.id);
    setForm({scope_type:item.scope_type,scope_id:scopeId||'',deployment_status:item.deployment_status,phase_order:String(item.phase_order),is_primary:item.is_primary,notes:item.notes||''});
    setShowForm(true);setError('');setNotice('');
  }

  async function save(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(!supabase||saving)return;
    const phaseOrder=Number(form.phase_order);
    if(!form.scope_id||!Number.isInteger(phaseOrder)||phaseOrder<1){setError(t.required);return;}
    const duplicate=items.some(item=>item.id!==editingId&&item.scope_type===form.scope_type&&(
      (form.scope_type==='continent'&&item.continent_id===form.scope_id)||
      (form.scope_type==='country'&&item.country_id===form.scope_id)||
      (form.scope_type==='region'&&item.region_id===form.scope_id)
    ));
    if(!editingId&&duplicate){setError(t.duplicate);return;}
    const otherPrimary=items.some(item=>item.is_primary&&item.id!==editingId);
    if(form.is_primary&&otherPrimary){setError(t.primaryExists);return;}
    setSaving(true);setError('');setNotice('');
    try{
      let result;
      if(editingId){
        result=await supabase.from('hx_project_territories').update({
          deployment_status:form.deployment_status,phase_order:phaseOrder,is_primary:form.is_primary,notes:form.notes.trim()
        }).eq('id',editingId).eq('project_id',projectId).select('id').maybeSingle();
      }else{
        const user=(await supabase.auth.getUser()).data.user;
        if(!user)throw new Error(t.error);
        result=await supabase.from('hx_project_territories').insert({
          project_id:projectId,scope_type:form.scope_type,
          continent_id:form.scope_type==='continent'?form.scope_id:null,
          country_id:form.scope_type==='country'?form.scope_id:null,
          region_id:form.scope_type==='region'?form.scope_id:null,
          deployment_status:form.deployment_status,phase_order:phaseOrder,is_primary:form.is_primary,
          notes:form.notes.trim(),created_by:user.id
        }).select('id').maybeSingle();
      }
      if(result.error)throw result.error;
      if(!result.data)throw new Error(t.error);
      setShowForm(false);setEditingId(null);setForm({...EMPTY});setNotice(t.saved);
      await load();
    }catch(cause){setError(cause instanceof Error?cause.message:t.error);}
    finally{setSaving(false);}
  }

  async function remove(item:Territory){
    if(!supabase||saving||!window.confirm(t.confirmDelete))return;
    setSaving(true);setError('');setNotice('');
    const {error:deleteError}=await supabase.from('hx_project_territories').delete().eq('id',item.id).eq('project_id',projectId);
    if(deleteError)setError(deleteError.message);
    else{setNotice(t.deleted);await load();}
    setSaving(false);
  }

  const statusLabel=(status:DeploymentStatus)=>STATUS[status]?.[fr?'fr':'en']||status;
  const scopeLabel=(scope:ScopeType)=>scope==='continent'?t.continent:scope==='country'?t.country:t.region;

  return <section className="hx-project-workspace-section hx-project-territories">
    <div className="hx-project-workspace-toolbar">
      <div><strong>{t.title}</strong><small>{t.intro}</small></div>
      <div className="hx-project-territory-toolbar-actions">
        <button type="button" className="hx-module-refresh" onClick={()=>void load()} disabled={loading||saving}>{loading?<LoaderCircle className="hx-spin" size={14}/>:<RefreshCw size={14}/>} {t.refresh}</button>
        {canManage&&<button type="button" className="hx-project-add" onClick={startAdd}><Plus size={14}/>{t.add}</button>}
      </div>
    </div>
    {!canManage&&<p className="hx-module-readonly"><ShieldCheck size={15}/>{t.readOnly}</p>}
    {error&&<p className="hx-admin-error" role="alert">{error}</p>}
    {notice&&<p className="hx-admin-success" role="status">{notice}</p>}
    {showForm&&canManage&&<form className="hx-project-detail-form" onSubmit={save}>
      <div className="hx-project-form-heading"><strong>{editingId?t.edit:t.add}</strong><button type="button" onClick={reset} aria-label={t.cancel}><X size={16}/></button></div>
      <div className="hx-project-detail-grid">
        <label>{t.scope}<select value={form.scope_type} disabled={!!editingId} onChange={event=>setForm({...form,scope_type:event.target.value as ScopeType,scope_id:''})}><option value="continent">{t.continent}</option><option value="country">{t.country}</option><option value="region">{t.region}</option></select></label>
        <label>{t.territory}<select value={form.scope_id} onChange={event=>setForm({...form,scope_id:event.target.value})} required><option value="">—</option>{options.map(item=><option value={item.id} key={item.id}>{item.label}</option>)}</select>{options.length===0&&<small>{t.noOptions}</small>}</label>
        <label>{t.status}<select value={form.deployment_status} onChange={event=>setForm({...form,deployment_status:event.target.value as DeploymentStatus})}>{Object.entries(STATUS).map(([key,value])=><option value={key} key={key}>{value[fr?'fr':'en']}</option>)}</select></label>
        <label>{t.phase}<input type="number" min="1" step="1" value={form.phase_order} onChange={event=>setForm({...form,phase_order:event.target.value})} required/></label>
        <label className="hx-project-territory-primary"><span>{t.primaryField}</span><input type="checkbox" checked={form.is_primary} disabled={!form.is_primary&&items.some(item=>item.is_primary&&item.id!==editingId)} onChange={event=>setForm({...form,is_primary:event.target.checked})}/></label>
        <label className="wide">{t.notes}<textarea rows={2} value={form.notes} onChange={event=>setForm({...form,notes:event.target.value})}/></label>
      </div>
      <div className="hx-project-form-actions"><button type="button" className="hx-module-refresh" onClick={reset}>{t.cancel}</button><button type="submit" className="hx-project-add" disabled={saving||(!editingId&&options.length===0)}>{saving?<LoaderCircle className="hx-spin" size={14}/>:<Save size={14}/>} {t.save}</button></div>
    </form>}
    {loading?<div className="hx-admin-loading"><LoaderCircle className="hx-spin"/><span>{t.loading}</span></div>:
      items.length===0?<p className="hx-admin-empty">{t.empty}</p>:
      <div className="hx-project-territory-list">{items.map(item=><article className="hx-project-territory-card" key={item.id}>
        <div className="hx-project-territory-card-head"><div><span className="hx-project-territory-scope"><MapPin size={13}/>{scopeLabel(item.scope_type)}</span><h3>{territoryName(item)}</h3></div><span className={`hx-project-detail-status status-${item.deployment_status}`}>{statusLabel(item.deployment_status)}</span></div>
        <div className="hx-project-detail-meta"><span>{t.phaseLabel} {item.phase_order}</span>{item.is_primary&&<span className="hx-project-territory-primary-label">{t.primaryLabel}</span>}{item.scope_id&&<span>{t.scopeLabel}: {item.scope_id}</span>}</div>
        {item.notes&&<p>{item.notes}</p>}
        {canManage&&<div className="hx-project-detail-actions"><button type="button" onClick={()=>edit(item)}>{t.edit}</button><button type="button" className="danger" onClick={()=>void remove(item)} disabled={saving}><Trash2 size={13}/>{fr?'Retirer':'Remove'}</button></div>}
      </article>)}</div>
    }
  </section>;
}
