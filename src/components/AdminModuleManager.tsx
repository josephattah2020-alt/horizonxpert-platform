import {useCallback,useEffect,useMemo,useState} from 'react';
import {CheckCircle2,LoaderCircle,LockKeyhole,Power,RefreshCw,ShieldAlert} from 'lucide-react';
import {supabase} from '../lib/supabase';

type ModuleStatus = 'planned'|'in_development'|'testing'|'active'|'paused'|'archived';
type ModuleRow = {
  id:string;
  module_number:string;
  code:string;
  name:string;
  description:string;
  pole_code:string|null;
  is_transversal:boolean;
  status:ModuleStatus;
  is_enabled:boolean;
  is_public:boolean;
  dependencies:string[];
  translations:Record<string,{name?:string;description?:string}>;
};

const COPY = {
  fr:{
    title:'Registre des modules',
    intro:'Le registre central suit les modules du groupe. Leur activation est progressive, documentée et contrôlée.',
    refresh:'Actualiser',
    loading:'Chargement des modules…',
    noConnection:'Connexion Supabase indisponible.',
    empty:'Aucun module enregistré. Exécutez la migration HORIZONXPERT Phase 1.',
    readonly:'Lecture seule : seul le Super Administrateur peut modifier le statut ou l’activation.',
    status:'État de réalisation',
    enabled:'Activé',
    disabled:'Désactivé',
    activate:'Activer',
    deactivate:'Désactiver',
    cannotEnable:'Le module doit d’abord être déclaré « Actif » après ses tests et sa validation.',
    saved:'Modification enregistrée.',
    error:'La modification n’a pas pu être enregistrée.',
    missingDependencies:'Activation impossible. Dépendances non actives :',
    commonFunctions:'Fonctions communes',
    transversal:'Transversal',
    dependencies:'Dépendances',
    pole:'Pôle',
    gate:'Verrou de conformité',
    r3gate:'R3 Crowdfunding : préparation des campagnes et expressions d’intérêt uniquement. Aucun encaissement ni souscription n’est ouvert avant validation juridique, réglementaire et du prestataire.',
    statuses:{planned:'À construire',in_development:'En développement',testing:'En test',active:'Actif',paused:'En pause',archived:'Archivé'},
    poles:{P1:'Commerce & marchés',P2:'Industrie & infrastructures',P3:'Agriculture & économie verte',P4:'Ingénierie & numérique',P5:'Développement territorial & impact',P6:'Distribution, représentation commerciale & services multisectoriels'}
  },
  en:{
    title:'Module registry',
    intro:'The central registry tracks group modules. Activation is progressive, documented and controlled.',
    refresh:'Refresh',
    loading:'Loading modules…',
    noConnection:'Supabase connection unavailable.',
    empty:'No modules registered. Run the HORIZONXPERT Phase 1 migration.',
    readonly:'Read-only: only the Super Administrator can change module status or activation.',
    status:'Delivery status',
    enabled:'Enabled',
    disabled:'Disabled',
    activate:'Enable',
    deactivate:'Disable',
    cannotEnable:'The module must first be marked Active after testing and validation.',
    saved:'Change saved.',
    error:'The change could not be saved.',
    missingDependencies:'Cannot enable module. Dependencies are not active:',
    commonFunctions:'Common functions',
    transversal:'Transversal',
    dependencies:'Dependencies',
    pole:'Pole',
    gate:'Compliance gate',
    r3gate:'R3 Crowdfunding: campaign preparation and expressions of interest only. No collection or subscription is open until legal, regulatory and provider validation is complete.',
    statuses:{planned:'Planned',in_development:'In development',testing:'Testing',active:'Active',paused:'Paused',archived:'Archived'},
    poles:{P1:'Trade & markets',P2:'Industry & infrastructure',P3:'Agriculture & green economy',P4:'Engineering & digital',P5:'Territorial development & impact',P6:'Distribution, commercial representation & multisectoral services'}
  }
} as const;

export default function AdminModuleManager({locale,canManage}:{locale:string;canManage:boolean}) {
  const c = locale === 'fr' ? COPY.fr : COPY.en;
  const [items,setItems] = useState<ModuleRow[]>([]);
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState<string|null>(null);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');

  const load = useCallback(async()=>{
    if(!supabase){setError(c.noConnection);setLoading(false);return;}
    setLoading(true);setError('');
    const {data,error:queryError} = await supabase
      .from('hx_module_registry')
      .select('id,module_number,code,name,description,pole_code,is_transversal,status,is_enabled,is_public,dependencies,translations')
      .order('module_number',{ascending:true});
    if(queryError){setItems([]);setError(queryError.message);}
    else setItems((data||[]) as ModuleRow[]);
    setLoading(false);
  },[c.noConnection]);

  useEffect(()=>{void load();},[load]);

  const groups = useMemo(()=>{
    const result:Record<string,ModuleRow[]> = {};
    for(const item of items){
      const key = item.pole_code || 'TRANSVERSAL';
      (result[key] ||= []).push(item);
    }
    return result;
  },[items]);

  async function update(item:ModuleRow,patch:Partial<Pick<ModuleRow,'status'|'is_enabled'>>) {
    if(!supabase||!canManage||saving)return;
    if(patch.is_enabled===true && item.status!=='active'){
      setError(c.cannotEnable);return;
    }
    if(patch.is_enabled===true){
      const missing=item.dependencies.filter(code=>!items.some(dependency=>
        dependency.code===code && dependency.status==='active' && dependency.is_enabled
      ));
      if(missing.length){
        setError(`${c.missingDependencies} ${missing.join(', ')}`);
        return;
      }
    }
    setSaving(item.id);setError('');setNotice('');
    const payload = {...patch,updated_by:(await supabase.auth.getUser()).data.user?.id||null};
    const {data:updateData,error:updateError} = await supabase
      .from('hx_module_registry')
      .update(payload)
      .eq('id',item.id)
      .select('id')
      .maybeSingle();
    if(updateError){setError(updateError.message||c.error);}
    else if(!updateData){setError(c.error);}
    else {setNotice(c.saved);await load();}
    setSaving(null);
  }

  const localized = (item:ModuleRow) => {
    const lang = locale === 'fr' ? 'fr' : 'en';
    const copy = item.translations?.[lang];
    return {name:copy?.name||item.name,description:copy?.description||item.description};
  };

  return (
    <section className="hx-admin-data-panel hx-module-manager">
      <div className="hx-admin-section-heading">
        <div><span className="hx-admin-kicker">HORIZONXPERT / RELEASE GOVERNANCE</span><h2>{c.title}</h2></div>
        <span className="hx-admin-count">{items.length}</span>
      </div>
      <p className="hx-module-intro">{c.intro}</p>
      <div className="hx-module-toolbar">
        <span><CheckCircle2 size={15}/>{items.filter(item=>item.is_enabled).length} {c.enabled.toLowerCase()}</span>
        <button className="hx-module-refresh" onClick={()=>void load()} disabled={loading||!!saving}>
          {loading?<LoaderCircle className="hx-spin" size={15}/>:<RefreshCw size={15}/>} {c.refresh}
        </button>
      </div>
      {!canManage&&<p className="hx-module-readonly"><LockKeyhole size={15}/>{c.readonly}</p>}
      {error&&<p className="hx-admin-error" role="alert">{error}</p>}
      {notice&&<p className="hx-admin-success" role="status">{notice}</p>}
      {loading?<div className="hx-admin-loading"><LoaderCircle className="hx-spin"/><span>{c.loading}</span></div>:
        items.length===0?<p className="hx-admin-empty">{c.empty}</p>:
        <div className="hx-module-groups">
          {Object.entries(groups).map(([pole,modules])=>(
            <div className="hx-module-group" key={pole}>
              <div className="hx-module-group-heading">
                <span>{pole==='TRANSVERSAL'?c.transversal:`${c.pole} ${pole}`}</span>
                <strong>{pole==='TRANSVERSAL'?c.commonFunctions:(c.poles[pole as keyof typeof c.poles]||pole)}</strong>
              </div>
              <div className="hx-module-grid">
                {modules.map(item=>{
                  const text=localized(item);
                  const missingDependencies=item.dependencies.filter(code=>!items.some(dependency=>
                    dependency.code===code && dependency.status==='active' && dependency.is_enabled
                  ));
                  return (
                    <article className={`hx-module-card ${item.is_enabled?'is-enabled':''}`} key={item.id}>
                      <div className="hx-module-card-top">
                        <span className="hx-module-number">{item.module_number}</span>
                        <span className={`hx-module-status status-${item.status}`}>{c.statuses[item.status]}</span>
                      </div>
                      <h3>{text.name}</h3>
                      <p>{text.description}</p>
                      {item.code==='funding_impact'&&<div className="hx-module-gate"><ShieldAlert size={15}/><span>{c.r3gate}</span></div>}
                      {item.dependencies?.length>0&&<small className="hx-module-dependencies">{c.dependencies}: {item.dependencies.join(', ')}</small>}
                      <div className="hx-module-card-bottom">
                        <label className="hx-module-state">
                          <span>{item.is_enabled?c.enabled:c.disabled}</span>
                          <button
                            type="button"
                            className={`hx-module-toggle ${item.is_enabled?'on':''}`}
                            disabled={!canManage||item.status!=='active'||(!item.is_enabled&&missingDependencies.length>0)||saving===item.id}
                            onClick={()=>void update(item,{is_enabled:!item.is_enabled})}
                            aria-pressed={item.is_enabled}
                            aria-label={item.is_enabled?c.deactivate:c.activate}
                          >
                            {saving===item.id?<LoaderCircle className="hx-spin" size={15}/>:<Power size={15}/>}
                          </button>
                        </label>
                        <label className="hx-module-status-control">
                          <span>{c.status}</span>
                          <select value={item.status} disabled={!canManage||saving===item.id}
                            onChange={event=>{
                              const status=event.target.value as ModuleStatus;
                              void update(item,{status,is_enabled:status==='active'?item.is_enabled:false});
                            }}>
                            {Object.entries(c.statuses).map(([value,label])=><option value={value} key={value}>{label}</option>)}
                          </select>
                        </label>
                      </div>
                      {item.status!=='active'&&item.is_enabled===false&&<small className="hx-module-activation-note">{c.cannotEnable}</small>}
                      {!item.is_enabled&&missingDependencies.length>0&&<small className="hx-module-activation-note">{c.missingDependencies} {missingDependencies.join(', ')}</small>}
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      }
    </section>
  );
}
