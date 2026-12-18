import {useEffect,useState,type ChangeEvent} from 'react';
import {Check,Eye,ImagePlus,LoaderCircle,Plus,Save,Trash2,Upload,X} from 'lucide-react';
import {supabase} from '../lib/supabase';
import {getModulePublicTitle} from '../lib/moduleTitles';
import '../admin-module-cms.css';

type Row=Record<string,any>;
const blank=(code:string,name:string)=>({module_code:code,slug:code,hero_title:name,hero_subtitle:'',hero_image_url:'',hero_image_alt:name,intro:'',strategic_summary:'',investor_summary:'',seo_title:name+' | HORIZONXPERT',seo_description:'',status:'draft',is_published:false,translations:{fr:{},en:{}}});
const freshSection=()=>({section_key:'section_'+Date.now(),section_type:'rich_text',title:'Nouvelle section',subtitle:'',body:{},translations:{fr:{title:'Nouvelle section',body:'',bullets:[]},en:{title:'New section',body:'',bullets:[]}},display_order:0,is_visible:true});
const freshKpi=()=>({metric_key:'metric_'+Date.now(),label:'Nouvel indicateur',value_label:'À consolider',unit:'',metric_status:'to_define',source_note:'',translations:{fr:{label:'Nouvel indicateur',value_label:'À consolider',source_note:''},en:{label:'New indicator',value_label:'To be consolidated',source_note:''}},display_order:0,is_visible:true});
const freshMedia=()=>({media_type:'image',title:'Nouveau visuel',asset_url:'',alt_text:'',caption:'',source_type:'uploaded',rights_note:'Vérifier les droits et la confidentialité avant stockage privé.',is_featured:false,is_public:false,display_order:0});
const freshFaq=()=>({question:'Nouvelle question',answer:'Réponse à compléter.',translations:{fr:{question:'Nouvelle question',answer:'Réponse à compléter.'},en:{question:'New question',answer:'Answer to be completed.'}},display_order:0,is_visible:true});
const freshChart=()=>({chart_key:'chart_'+Date.now(),title:'Nouveau schéma',subtitle:'',chart_type:'roadmap',data:[],dataTextFr:'[]',dataTextEn:'[]',data_status:'to_define',source_note:'',unit:'',translations:{fr:{title:'Nouveau schéma',subtitle:'',source_note:'',data:[]},en:{title:'New diagram',subtitle:'',source_note:'',data:[]}},display_order:0,is_visible:true});

export default function AdminModuleContentManager({locale,canManage=true}:{locale:string;canManage:boolean}){
 const fr=locale==='fr';
 const [modules,setModules]=useState<Row[]>([]);
 const [selected,setSelected]=useState('');
 const [page,setPage]=useState<Row|null>(null);
 const [sections,setSections]=useState<Row[]>([]);
 const [kpis,setKpis]=useState<Row[]>([]);
 const [media,setMedia]=useState<Row[]>([]);
 const [faqs,setFaqs]=useState<Row[]>([]);
 const [charts,setCharts]=useState<Row[]>([]);
 const [revisions,setRevisions]=useState<Row[]>([]);
 const [tab,setTab]=useState('page');
 const [loading,setLoading]=useState(true);
 const [saving,setSaving]=useState(false);
 const [uploading,setUploading]=useState(false);
 const [error,setError]=useState('');
 const [notice,setNotice]=useState('');
 const [previewOpen,setPreviewOpen]=useState(false);

 useEffect(()=>{
  let alive=true;
  async function loadModules(){
   if(!supabase){setError('Supabase indisponible');setLoading(false);return;}
   const db:any=supabase;
   const {data,error:e}=await db.from('hx_module_registry').select('module_number,code,name,status,is_enabled,is_public').order('module_number');
   if(!alive)return;
   if(e){setError(e.message);setLoading(false);return;}
   setModules(data||[]);if(data?.length)setSelected(data[0].code);setLoading(false);
  }
  void loadModules();return()=>{alive=false;};
 },[]);

 useEffect(()=>{
  if(!selected||!supabase)return;
  let alive=true;
  async function loadContent(){
   setLoading(true);setError('');setNotice('');
   const mod=modules.find(m=>m.code===selected);
   const db:any=supabase;
   const {data:p,error:e}=await db.from('hx_module_pages').select('*').eq('module_code',selected).maybeSingle();
   if(!alive)return;
   if(e){setError(e.message);setLoading(false);return;}
   if(!p){setPage(blank(selected,getModulePublicTitle(selected,locale,mod?.name||selected)));setSections([]);setKpis([]);setMedia([]);setFaqs([]);setCharts([]);setRevisions([]);setLoading(false);return;}
   setPage(p);
   const [s,k,m,f,c,v]=await Promise.all([
    db.from('hx_module_sections').select('*').eq('page_id',p.id).order('display_order'),
    db.from('hx_module_kpis').select('*').eq('page_id',p.id).order('display_order'),
    db.from('hx_module_media').select('*').eq('page_id',p.id).order('display_order'),
    db.from('hx_module_faqs').select('*').eq('page_id',p.id).order('display_order'),
    db.from('hx_module_charts').select('*').eq('page_id',p.id).order('display_order'),
    db.from('hx_module_page_revisions').select('id,version_no,change_summary,created_at,snapshot').eq('page_id',p.id).order('version_no',{ascending:false})
   ]);
   if(!alive)return;
   setSections((s.data||[]).map((x:Row)=>({...x,translations:{
    fr:{title:x.translations?.fr?.title||x.title,body:x.translations?.fr?.body||x.body?.fr||'',bullets:x.translations?.fr?.bullets||[]},
    en:{title:x.translations?.en?.title||x.title,body:x.translations?.en?.body||x.body?.en||'',bullets:x.translations?.en?.bullets||[]}
   }})));
   setKpis((k.data||[]).map((x:Row)=>({...x,translations:{
    fr:{label:x.translations?.fr?.label||x.label,value_label:x.translations?.fr?.value_label||x.value_label,source_note:x.translations?.fr?.source_note||x.source_note||''},
    en:{label:x.translations?.en?.label||x.label,value_label:x.translations?.en?.value_label||x.value_label,source_note:x.translations?.en?.source_note||''}
   }})));setMedia((m.data||[]).map((x:Row)=>({...x,is_public:false})));
   setFaqs((f.data||[]).map((x:Row)=>({...x,translations:{
    fr:{question:x.translations?.fr?.question||x.question,answer:x.translations?.fr?.answer||x.answer},
    en:{question:x.translations?.en?.question||x.question,answer:x.translations?.en?.answer||x.answer}
   }})));
   setCharts((c.data||[]).map((x:Row)=>({...x,
    translations:{
     fr:{title:x.translations?.fr?.title||x.title,subtitle:x.translations?.fr?.subtitle||x.subtitle,source_note:x.translations?.fr?.source_note||x.source_note||'',data:x.translations?.fr?.data??x.data??[]},
     en:{title:x.translations?.en?.title||x.title,subtitle:x.translations?.en?.subtitle||x.subtitle,source_note:x.translations?.en?.source_note||'',data:x.translations?.en?.data??x.data??[]}
    },
    dataTextFr:JSON.stringify(x.translations?.fr?.data??x.data??[],null,2),
    dataTextEn:JSON.stringify(x.translations?.en?.data??x.data??[],null,2)
   })));
   setRevisions((v.data||[]) as Row[]);
   const childError=s.error||k.error||m.error||f.error||c.error||v.error;
   if(childError)setError(childError.message);
   setLoading(false);
  }
  void loadContent();return()=>{alive=false;};
 },[selected,modules]);

 const setPageLang=(language:'fr'|'en',key:string,value:string)=>setPage(p=>p?({...p,translations:{...p.translations,[language]:{...(p.translations?.[language]||{}),[key]:value}}}):p);
 const setSectionLang=(i:number,language:'fr'|'en',key:'title'|'body',value:string)=>setSections(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,[language]:{...x.translations[language],[key]:value}}}):x));
 const setFaqLang=(i:number,language:'fr'|'en',key:'question'|'answer',value:string)=>setFaqs(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,[language]:{...x.translations[language],[key]:value}}}):x));

 async function upload(event:ChangeEvent<HTMLInputElement>,hero:boolean){
  const file=event.target.files?.[0];if(!file||!supabase||!selected)return;
  if(!['image/jpeg','image/png','image/webp','image/avif','application/pdf'].includes(file.type)){setError('Format autorisé : JPEG, PNG, WEBP, AVIF ou PDF.');return;}
  setUploading(true);setError('');
  const db:any=supabase;
  const path=selected+'/'+Date.now()+'-'+file.name.replace(/[^a-zA-Z0-9._-]/g,'-');
  const {error:e}=await db.storage.from('hx-module-media').upload(path,file,{upsert:false,contentType:file.type});
  if(e){setError(e.message);setUploading(false);return;}
  const storagePath='storage://hx-module-media/'+path;
  if(hero){setPage(p=>p?({...p,hero_image_url:storagePath,hero_image_alt:file.name}):p);}
  setMedia(a=>[...a,{...freshMedia(),media_type:file.type==='application/pdf'?'document':'image',title:file.name,asset_url:storagePath,alt_text:file.name,caption:'Fichier privé importé — accès réservé aux administrateurs autorisés.'}]);
  setNotice(fr?'Fichier importé. Enregistre pour sauvegarder ses métadonnées.':'File uploaded. Save to store its metadata.');
  setUploading(false);event.target.value='';
 }

 async function save(){
  if(!supabase||!page||!selected||!canManage)return;
  setSaving(true);setError('');setNotice('');
  const db:any=supabase;
  let chartPayload:Row[];
  try{chartPayload=charts.map(({dataTextFr,dataTextEn,...x})=>{
   const frData=JSON.parse(dataTextFr||'[]');
   const enData=JSON.parse(dataTextEn||dataTextFr||'[]');
   return {...x,title:x.translations?.fr?.title||x.title,subtitle:x.translations?.fr?.subtitle||x.subtitle,source_note:x.translations?.fr?.source_note||x.source_note,data:frData,translations:{
    ...x.translations,
    fr:{...x.translations?.fr,data:frData},
    en:{...x.translations?.en,data:enData}
   }};
  });}
  catch{setError(fr?'JSON de graphique invalide.':'Invalid chart JSON.');setSaving(false);return;}
  const pageTranslations=page.translations||{};
  const pagePayload={slug:page.slug,
   hero_title:pageTranslations.fr?.hero_title||page.hero_title,
   hero_subtitle:pageTranslations.fr?.hero_subtitle||page.hero_subtitle,
   hero_image_url:page.hero_image_url,hero_image_alt:page.hero_image_alt,
   intro:pageTranslations.fr?.intro||page.intro,
   strategic_summary:pageTranslations.fr?.strategic_summary||page.strategic_summary,
   investor_summary:pageTranslations.fr?.investor_summary||page.investor_summary,
   seo_title:pageTranslations.fr?.seo_title||page.seo_title,
   seo_description:pageTranslations.fr?.seo_description||page.seo_description,
   status:page.is_published?'published':'draft',is_published:page.is_published,translations:pageTranslations};
  const sectionPayload=sections.map((x,i)=>({...x,title:x.translations?.fr?.title||x.title,body:{fr:x.translations?.fr?.body||'',en:x.translations?.en?.body||''},display_order:i}));
  const kpiPayload=kpis.map((x,i)=>({...x,
   label:x.translations?.fr?.label||x.label,
   value_label:x.translations?.fr?.value_label||x.value_label,
   source_note:x.translations?.fr?.source_note||x.source_note,
   display_order:i
  }));
  const mediaPayload=media.filter(x=>x.asset_url).map((x,i)=>({...x,is_public:false,display_order:i}));
  const faqPayload=faqs.map((x,i)=>({...x,question:x.translations?.fr?.question||x.question,answer:x.translations?.fr?.answer||x.answer,display_order:i}));
  const {error:e}=await db.rpc('hx_save_module_page',{p_module_code:selected,p_page:pagePayload,p_sections:sectionPayload,p_kpis:kpiPayload,p_media:mediaPayload,p_faqs:faqPayload,p_charts:chartPayload.map((x,i)=>({...x,display_order:i})),p_change_summary:'Mise à jour CMS interne V2.4.19'});
  if(e){setError(e.message);setSaving(false);return;}
  setNotice(fr?'Contenu enregistré.':'Content saved.');
  const {data:p}=await db.from('hx_module_pages').select('*').eq('module_code',selected).maybeSingle();
  if(p){setPage(p);const {data:v}=await db.from('hx_module_page_revisions').select('id,version_no,change_summary,created_at,snapshot').eq('page_id',p.id).order('version_no',{ascending:false});setRevisions(v||[]);}
  setSaving(false);
 }

 if(loading&&modules.length===0)return <section className="hx-cms-admin-panel"><LoaderCircle className="hx-cms-admin-spin"/> Chargement…</section>;
 if(!canManage)return <section className="hx-cms-admin-panel">Accès en lecture seule.</section>;
 const mod=modules.find(m=>m.code===selected);

 return <section className="hx-cms-admin-panel">
  <div className="hx-cms-admin-heading"><div><span>HORIZONXPERT / ESPACE INTERNE</span><h2>{fr?'Dossiers internes des modules':'Internal module dossiers'}</h2><p>{fr?'Pages, sections, indicateurs, médias, graphiques et FAQ réservés à la gestion interne. Ces contenus ne sont plus publiés sur le site public.':'Pages, sections, indicators, media, charts and FAQs for internal management. These contents are no longer published on the public website.'}</p></div><b>{modules.length} modules</b></div>
  {error&&<p className="hx-cms-admin-error">{error}</p>}{notice&&<p className="hx-cms-admin-success"><Check size={15}/>{notice}</p>}
  <div className="hx-cms-admin-toolbar"><label>{fr?'Module':'Module'}<select value={selected} onChange={e=>setSelected(e.target.value)}>{modules.map(m=><option key={m.code} value={m.code}>{m.module_number} — {getModulePublicTitle(m.code,locale,m.name)}</option>)}</select></label><div><button type="button" onClick={()=>setPreviewOpen(true)} disabled={!page}><Eye size={15}/>{fr?'Aperçu interne':'Internal preview'}</button><button type="button" className="hx-cms-admin-save" onClick={()=>void save()} disabled={saving||loading}>{saving?<LoaderCircle className="hx-cms-admin-spin"/>:<Save size={15}/>} {fr?'Enregistrer':'Save'}</button></div></div>
  <div className="hx-cms-admin-module-status"><strong>{mod?.module_number} — {getModulePublicTitle(mod?.code||'',locale,mod?.name||'')}</strong><span>{fr?'État métier':'Operational status'} : {mod?.status}</span><span>{page?.is_published?(fr?'Validé en interne':'Internally approved'):(fr?'Brouillon':'Draft')}</span></div>
  <nav className="hx-cms-admin-tabs">{[['page',fr?'Page':'Page'],['sections','Sections'],['kpis','KPI'],['media',fr?'Médias':'Media'],['charts',fr?'Graphiques':'Charts'],['faqs','FAQ'],['history',fr?'Historique':'History']].map(([k,v])=><button type="button" key={k} className={tab===k?'active':''} onClick={()=>setTab(k)}>{v}</button>)}</nav>
  {loading||!page?<div className="hx-cms-admin-loading"><LoaderCircle className="hx-cms-admin-spin"/>Chargement…</div>:<>
   {tab==='page'&&<div className="hx-cms-admin-grid">
    <label>Titre FR<input value={page.translations?.fr?.hero_title??page.hero_title} onChange={e=>setPageLang('fr','hero_title',e.target.value)}/></label>
    <label>Title EN<input value={page.translations?.en?.hero_title??''} onChange={e=>setPageLang('en','hero_title',e.target.value)}/></label>
    <label className="wide">Sous-titre FR<textarea rows={2} value={page.translations?.fr?.hero_subtitle??page.hero_subtitle} onChange={e=>setPageLang('fr','hero_subtitle',e.target.value)}/></label>
    <label className="wide">Subtitle EN<textarea rows={2} value={page.translations?.en?.hero_subtitle??''} onChange={e=>setPageLang('en','hero_subtitle',e.target.value)}/></label>
    <label className="wide">Introduction FR<textarea rows={4} value={page.translations?.fr?.intro??page.intro} onChange={e=>setPageLang('fr','intro',e.target.value)}/></label>
    <label className="wide">Introduction EN<textarea rows={4} value={page.translations?.en?.intro??''} onChange={e=>setPageLang('en','intro',e.target.value)}/></label>
    <label className="wide">Résumé stratégique FR<textarea rows={3} value={page.translations?.fr?.strategic_summary??page.strategic_summary} onChange={e=>setPageLang('fr','strategic_summary',e.target.value)}/></label>
    <label className="wide">Strategic summary EN<textarea rows={3} value={page.translations?.en?.strategic_summary??''} onChange={e=>setPageLang('en','strategic_summary',e.target.value)}/></label>
    <label className="wide">Présentation bailleurs / investisseurs FR<textarea rows={4} value={page.translations?.fr?.investor_summary??page.investor_summary} onChange={e=>setPageLang('fr','investor_summary',e.target.value)}/></label>
    <label className="wide">Funder / investor brief EN<textarea rows={4} value={page.translations?.en?.investor_summary??''} onChange={e=>setPageLang('en','investor_summary',e.target.value)}/></label>
    <label className="wide">Image principale URL<input value={page.hero_image_url||''} onChange={e=>setPage(p=>p?({...p,hero_image_url:e.target.value}):p)}/></label>
    <label className="wide hx-cms-upload-label"><span><ImagePlus size={16}/>Importer une image principale</span><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>void upload(e,true)} disabled={uploading}/>{uploading&&'Import…'}</label>
    <label>Alt image<input value={page.hero_image_alt||''} onChange={e=>setPage(p=>p?({...p,hero_image_alt:e.target.value}):p)}/></label>
    <label>Slug URL<input value={page.slug||''} onChange={e=>setPage(p=>p?({...p,slug:e.target.value}):p)}/></label>
    <label className="wide">SEO title FR<input value={page.translations?.fr?.seo_title??page.seo_title??''} onChange={e=>setPageLang('fr','seo_title',e.target.value)}/></label>
    <label className="wide">SEO title EN<input value={page.translations?.en?.seo_title??''} onChange={e=>setPageLang('en','seo_title',e.target.value)}/></label>
    <label className="wide">SEO description FR<textarea rows={2} value={page.translations?.fr?.seo_description??page.seo_description??''} onChange={e=>setPageLang('fr','seo_description',e.target.value)}/></label>
    <label className="wide">SEO description EN<textarea rows={2} value={page.translations?.en?.seo_description??''} onChange={e=>setPageLang('en','seo_description',e.target.value)}/></label>
    <label className="hx-cms-publish-toggle"><input type="checkbox" checked={!!page.is_published} onChange={e=>setPage(p=>p?({...p,is_published:e.target.checked}):p)}/>{fr?'Valider le dossier dans l’espace interne':'Approve dossier for internal use'}</label>
   </div>}
   {tab==='sections'&&<div className="hx-cms-admin-list"><div className="hx-cms-admin-list-heading"><div><h3>Sections éditoriales</h3><p>Modifier, ajouter ou supprimer les blocs de contenu.</p></div><button type="button" onClick={()=>setSections(a=>[...a,freshSection()])}><Plus size={15}/>Ajouter</button></div>
    {sections.map((s,i)=><article className="hx-cms-admin-item" key={s.section_key}><div className="hx-cms-admin-item-top"><strong>{s.section_key}</strong><button type="button" onClick={()=>setSections(a=>a.filter((_,j)=>j!==i))}><Trash2 size={15}/></button></div>
     <label>Type<select value={s.section_type} onChange={e=>setSections(a=>a.map((x,j)=>j===i?({...x,section_type:e.target.value}):x))}><option value="rich_text">Texte</option><option value="feature_grid">Fonctionnalités</option><option value="process">Processus</option><option value="impact">Impact</option><option value="investor">Investisseurs</option><option value="risk">Gouvernance / risques</option></select></label>
     <div className="hx-cms-admin-grid"><label>Titre FR<input value={s.translations?.fr?.title??s.title} onChange={e=>setSections(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,fr:{...x.translations?.fr,title:e.target.value}}}):x))}/></label><label>Title EN<input value={s.translations?.en?.title??''} onChange={e=>setSections(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,title:e.target.value}}}):x))}/></label>
     <label className="wide">Contenu FR<textarea rows={4} value={s.translations?.fr?.body??''} onChange={e=>setSections(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,fr:{...x.translations?.fr,body:e.target.value}}}):x))}/></label><label className="wide">Content EN<textarea rows={4} value={s.translations?.en?.body??''} onChange={e=>setSections(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,body:e.target.value}}}):x))}/></label></div>
     <label className="hx-cms-checkbox"><input type="checkbox" checked={s.is_visible} onChange={e=>setSections(a=>a.map((x,j)=>j===i?({...x,is_visible:e.target.checked}):x))}/>Afficher publiquement</label>
    </article>)}
   </div>}
   {tab==='kpis'&&<div className="hx-cms-admin-list"><div className="hx-cms-admin-list-heading"><div><h3>Indicateurs KPI</h3><p>Les valeurs doivent avoir une source, une période et un statut.</p></div><button type="button" onClick={()=>setKpis(a=>[...a,freshKpi()])}><Plus size={15}/>Ajouter KPI</button></div>
    {kpis.map((k,i)=><article className="hx-cms-admin-item" key={k.metric_key}><div className="hx-cms-admin-item-top"><strong>{k.metric_key}</strong><button type="button" onClick={()=>setKpis(a=>a.filter((_,j)=>j!==i))}><Trash2 size={15}/></button></div>
     <div className="hx-cms-admin-grid"><label>Libellé FR<input value={k.translations?.fr?.label??k.label} onChange={e=>setKpis(a=>a.map((x,j)=>j===i?({...x,label:e.target.value,translations:{...x.translations,fr:{...x.translations?.fr,label:e.target.value}}}):x))}/></label><label>Label EN<input value={k.translations?.en?.label??''} onChange={e=>setKpis(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,label:e.target.value}}}):x))}/></label>
     <label>Valeur FR<input value={k.translations?.fr?.value_label??k.value_label} onChange={e=>setKpis(a=>a.map((x,j)=>j===i?({...x,value_label:e.target.value,translations:{...x.translations,fr:{...x.translations?.fr,value_label:e.target.value}}}):x))}/></label><label>Value EN<input value={k.translations?.en?.value_label??''} onChange={e=>setKpis(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,value_label:e.target.value}}}):x))}/></label>
     <label>Unité<input value={k.unit} onChange={e=>setKpis(a=>a.map((x,j)=>j===i?({...x,unit:e.target.value}):x))}/></label>
     <label>Statut<select value={k.metric_status} onChange={e=>setKpis(a=>a.map((x,j)=>j===i?({...x,metric_status:e.target.value}):x))}><option value="to_define">À consolider</option><option value="verified">Vérifié</option><option value="target">Objectif</option><option value="illustrative">Illustratif</option></select></label>
     <label className="wide">Source / méthode FR<textarea rows={2} value={k.translations?.fr?.source_note??k.source_note} onChange={e=>setKpis(a=>a.map((x,j)=>j===i?({...x,source_note:e.target.value,translations:{...x.translations,fr:{...x.translations?.fr,source_note:e.target.value}}}):x))}/></label><label className="wide">Source / method EN<textarea rows={2} value={k.translations?.en?.source_note??''} onChange={e=>setKpis(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,source_note:e.target.value}}}):x))}/></label></div>
    </article>)}
   </div>}
   {tab==='media'&&<div className="hx-cms-admin-list"><div className="hx-cms-admin-list-heading"><div><h3>Médiathèque interne</h3><p>Importer des visuels, schémas et documents dans un stockage privé.</p></div><label className="hx-cms-upload-button"><Upload size={15}/>Importer fichier<input type="file" accept="image/jpeg,image/png,image/webp,image/avif,application/pdf" onChange={e=>void upload(e,false)} disabled={uploading}/></label></div>
    {media.map((m,i)=><article className="hx-cms-admin-item" key={i}><div className="hx-cms-admin-item-top"><strong>{m.title}</strong><button type="button" onClick={()=>setMedia(a=>a.filter((_,j)=>j!==i))}><Trash2 size={15}/></button></div>
     <div className="hx-cms-admin-grid"><label>Titre<input value={m.title} onChange={e=>setMedia(a=>a.map((x,j)=>j===i?({...x,title:e.target.value}):x))}/></label><label>Type<select value={m.media_type} onChange={e=>setMedia(a=>a.map((x,j)=>j===i?({...x,media_type:e.target.value}):x))}><option value="image">Image</option><option value="diagram">Schéma</option><option value="document">Document</option><option value="video">Vidéo</option></select></label><label className="wide">{fr?'Chemin du stockage privé':'Private storage path'}<input value={m.asset_url} onChange={e=>setMedia(a=>a.map((x,j)=>j===i?({...x,asset_url:e.target.value}):x))}/></label><label className="wide">Texte alternatif<input value={m.alt_text} onChange={e=>setMedia(a=>a.map((x,j)=>j===i?({...x,alt_text:e.target.value}):x))}/></label><label className="wide">Légende<textarea rows={2} value={m.caption} onChange={e=>setMedia(a=>a.map((x,j)=>j===i?({...x,caption:e.target.value}):x))}/></label><label className="wide">Droits<input value={m.rights_note} onChange={e=>setMedia(a=>a.map((x,j)=>j===i?({...x,rights_note:e.target.value}):x))}/></label><label className="hx-cms-checkbox"><input type="checkbox" checked={false} disabled/>{fr?'Média réservé à l’espace interne':'Internal-only media'}</label></div>
    </article>)}
   </div>}
   {tab==='charts'&&<div className="hx-cms-admin-list"><div className="hx-cms-admin-list-heading"><div><h3>Graphiques et schémas</h3><p>Le statut des données est affiché sur la page publique.</p></div><button type="button" onClick={()=>setCharts(a=>[...a,freshChart()])}><Plus size={15}/>Ajouter graphique</button></div>
    {charts.map((c,i)=><article className="hx-cms-admin-item" key={c.chart_key}><div className="hx-cms-admin-item-top"><strong>{c.chart_key}</strong><button type="button" onClick={()=>setCharts(a=>a.filter((_,j)=>j!==i))}><Trash2 size={15}/></button></div>
     <div className="hx-cms-admin-grid"><label>Titre FR<input value={c.translations?.fr?.title??c.title} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,title:e.target.value,translations:{...x.translations,fr:{...x.translations?.fr,title:e.target.value}}}):x))}/></label><label>Title EN<input value={c.translations?.en?.title??''} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,title:e.target.value}}}):x))}/></label><label className="wide">Sous-titre FR<input value={c.translations?.fr?.subtitle??c.subtitle} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,subtitle:e.target.value,translations:{...x.translations,fr:{...x.translations?.fr,subtitle:e.target.value}}}):x))}/></label><label className="wide">Subtitle EN<input value={c.translations?.en?.subtitle??''} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,subtitle:e.target.value}}}):x))}/></label><label>Type<select value={c.chart_type} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,chart_type:e.target.value}):x))}><option value="roadmap">Roadmap</option><option value="process">Processus</option><option value="bar">Barres</option><option value="line">Ligne</option><option value="donut">Donut</option></select></label><label>Statut<select value={c.data_status} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,data_status:e.target.value}):x))}><option value="to_define">À consolider</option><option value="verified">Vérifié</option><option value="target">Objectif</option><option value="illustrative">Illustratif</option></select></label><label>Unité<input value={c.unit} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,unit:e.target.value}):x))}/></label><label className="wide">Données FR (JSON)<textarea rows={5} value={c.dataTextFr??'[]'} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,dataTextFr:e.target.value}):x))}/></label><label className="wide">Data EN (JSON)<textarea rows={5} value={c.dataTextEn??'[]'} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,dataTextEn:e.target.value}):x))}/></label><label className="wide">Note source FR<textarea rows={2} value={c.translations?.fr?.source_note??c.source_note} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,source_note:e.target.value,translations:{...x.translations,fr:{...x.translations?.fr,source_note:e.target.value}}}):x))}/></label><label className="wide">Source note EN<textarea rows={2} value={c.translations?.en?.source_note??''} onChange={e=>setCharts(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,source_note:e.target.value}}}):x))}/></label></div>
    </article>)}
   </div>}
   {tab==='history'&&<div className="hx-cms-admin-list"><div className="hx-cms-admin-list-heading"><div><h3>{fr?'Historique des versions':'Version history'}</h3><p>{fr?'Chaque sauvegarde conserve un instantané de la version précédente.':'Each save stores a snapshot of the previous version.'}</p></div></div>
    {revisions.length===0?<p>{fr?'Aucune révision enregistrée pour le moment.':'No revisions have been recorded yet.'}</p>:revisions.map(v=><article className="hx-cms-admin-item" key={v.id}><div className="hx-cms-admin-item-top"><strong>Version {v.version_no}</strong><span>{new Date(v.created_at).toLocaleString(locale==='fr'?'fr-FR':'en-GB')}</span></div><p>{v.change_summary}</p><details><summary>{fr?'Voir l’instantané JSON':'View JSON snapshot'}</summary><pre className="hx-cms-revision-json">{JSON.stringify(v.snapshot,null,2)}</pre></details></article>)}
   </div>}
   {tab==='faqs'&&<div className="hx-cms-admin-list"><div className="hx-cms-admin-list-heading"><h3>Questions fréquentes</h3><button type="button" onClick={()=>setFaqs(a=>[...a,freshFaq()])}><Plus size={15}/>Ajouter FAQ</button></div>
    {faqs.map((f,i)=><article className="hx-cms-admin-item" key={i}><div className="hx-cms-admin-item-top"><strong>FAQ {i+1}</strong><button type="button" onClick={()=>setFaqs(a=>a.filter((_,j)=>j!==i))}><Trash2 size={15}/></button></div><div className="hx-cms-admin-grid"><label>Question FR<input value={f.translations?.fr?.question??f.question} onChange={e=>setFaqs(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,fr:{...x.translations?.fr,question:e.target.value}}}):x))}/></label><label>Question EN<input value={f.translations?.en?.question??''} onChange={e=>setFaqs(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,question:e.target.value}}}):x))}/></label><label className="wide">Réponse FR<textarea rows={3} value={f.translations?.fr?.answer??f.answer} onChange={e=>setFaqs(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,fr:{...x.translations?.fr,answer:e.target.value}}}):x))}/></label><label className="wide">Answer EN<textarea rows={3} value={f.translations?.en?.answer??''} onChange={e=>setFaqs(a=>a.map((x,j)=>j===i?({...x,translations:{...x.translations,en:{...x.translations?.en,answer:e.target.value}}}):x))}/></label></div></article>)}
   </div>}
   <div className="hx-cms-admin-bottom"><span>{fr?'Chaque sauvegarde conserve une révision précédente.':'Each save preserves the previous revision.'}</span><button type="button" className="hx-cms-admin-save" onClick={()=>void save()} disabled={saving}>{saving?<LoaderCircle className="hx-cms-admin-spin"/>:<Save size={15}/>}Enregistrer</button></div>
  </>}
  {previewOpen&&page&&<div className="hx-cms-private-preview-backdrop" role="presentation" onClick={()=>setPreviewOpen(false)}><section className="hx-cms-private-preview" role="dialog" aria-modal="true" aria-label={fr?'Aperçu interne du dossier':'Internal dossier preview'} onClick={event=>event.stopPropagation()}><header><div><span>{fr?'APERÇU INTERNE · NON PUBLIC':'INTERNAL PREVIEW · NOT PUBLIC'}</span><h2>{page.translations?.[fr?'fr':'en']?.hero_title||page.hero_title}</h2></div><button type="button" onClick={()=>setPreviewOpen(false)} aria-label={fr?'Fermer':'Close'}><X size={19}/></button></header><p>{page.translations?.[fr?'fr':'en']?.intro||page.intro||''}</p><div className="hx-cms-private-preview-stats"><span><strong>{sections.length}</strong>{fr?'sections':'sections'}</span><span><strong>{kpis.length}</strong>KPI</span><span><strong>{media.length}</strong>{fr?'médias':'media'}</span><span><strong>{charts.length}</strong>{fr?'graphiques':'charts'}</span><span><strong>{faqs.length}</strong>FAQ</span></div><div className="hx-cms-private-preview-note">{fr?'Ce dossier sert à la gouvernance et au pilotage interne. Il n’est pas accessible depuis le site public.':'This dossier supports internal governance and operations. It is not accessible from the public website.'}</div><button type="button" className="hx-cms-admin-save" onClick={()=>setPreviewOpen(false)}>{fr?'Fermer l’aperçu':'Close preview'}</button></section></div>}
 </section>;
}
