import {useEffect,useState,type ChangeEvent} from 'react';
import {Archive,Check,LoaderCircle,Plus,Save,Send,Image as ImageIcon} from 'lucide-react';
import {supabase} from '../lib/supabase';
import type {PublicContentItem,PublicContentStatus,PublicContentType} from '../lib/publicContent';
import '../admin-public-content.css';

type Row=PublicContentItem & {id:string;created_at?:string;updated_at?:string};
const typeLabels:Record<PublicContentType,{fr:string;en:string}>={
  service:{fr:'Offre / service',en:'Service offering'},
  banner:{fr:'Bannière / mise en avant',en:'Banner / spotlight'},
  announcement:{fr:'Actualité',en:'Announcement'},
  partner:{fr:'Partenaire confirmé',en:'Confirmed partner'},
  campaign:{fr:'Campagne publicitaire',en:'Advertising campaign'}
};
const emptyDraft=(type:PublicContentType='service'):Omit<Row,'id'>=>({
  content_type:type,slug:'',title:'',excerpt:'',body:'',image_url:'',image_alt:'',target_url:'/contact',target_label:'Contacter HORIZONXPERT',
  status:'draft',is_featured:false,sort_order:100,translations:{fr:{title:'',excerpt:'',body:'',image_alt:'',target_label:'Contacter HORIZONXPERT'},en:{title:'',excerpt:'',body:'',image_alt:'',target_label:'Contact HORIZONXPERT'}},metadata:{}
});

export default function AdminPublicContentManager({locale,userId,canManage=true}:{locale:string;userId:string;canManage:boolean}){
  const fr=locale==='fr';
  const [items,setItems]=useState<Row[]>([]);
  const [draft,setDraft]=useState<(Omit<Row,'id'> & {id?:string})|null>(null);
  const [newType,setNewType]=useState<PublicContentType>('service');
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [uploading,setUploading]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');

  async function load(){
    if(!supabase){setError(fr?'Supabase n’est pas configuré.':'Supabase is not configured.');setLoading(false);return;}
    setLoading(true);setError('');
    const {data,error:e}=await supabase.from('hx_public_content_items').select('*').order('sort_order',{ascending:true}).order('updated_at',{ascending:false});
    if(e){setError(fr?`Table de contenus publics indisponible : ${e.message}. Appliquez la migration V2.4.19 dans Supabase.`:`Public content table unavailable: ${e.message}. Apply the V2.4.19 migration in Supabase.`);setItems([]);setLoading(false);return;}
    setItems((data||[]) as Row[]);setLoading(false);
  }
  useEffect(()=>{void load();},[]);

  const choose=(item:Row)=>setDraft({...item,translations:item.translations||{fr:{},en:{}}});
  const update=(key:string,value:unknown)=>setDraft(current=>current?({...current,[key]:value}):current);
  const updateLang=(language:'fr'|'en',key:string,value:string)=>setDraft(current=>current?({...current,translations:{...(current.translations||{}),[language]:{...(current.translations?.[language]||{}),[key]:value}}}):current);


  async function uploadImage(event:ChangeEvent<HTMLInputElement>){
    const file=event.target.files?.[0];event.target.value='';
    if(!file||!supabase||!draft||!canManage)return;
    if(!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)){setError(fr?'Format accepté : JPEG, PNG, WebP ou AVIF.':'Accepted formats: JPEG, PNG, WebP or AVIF.');return;}
    if(file.size>8*1024*1024){setError(fr?'Image limitée à 8 Mo.':'Image limit is 8 MB.');return;}
    if(!window.confirm(fr?'Ce fichier sera immédiatement accessible publiquement, même si le contenu reste en brouillon. Confirmer ?':'This file will immediately be publicly accessible, even if its content remains a draft. Confirm?'))return;
    setUploading(true);setError('');
    const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'-');
    const safeSlug=(draft.slug||'draft').toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'')||'draft';
    const path=`${draft.content_type}/${safeSlug}/${Date.now()}-${safeName}`;
    const {error:e}=await supabase.storage.from('hx-public-media').upload(path,file,{upsert:false,contentType:file.type,cacheControl:'3600'});
    if(e){setError(e.message);setUploading(false);return;}
    const {data}=supabase.storage.from('hx-public-media').getPublicUrl(path);
    update('image_url',data.publicUrl);
    setNotice(fr?'Image importée dans un espace public. Ne téléversez aucun document confidentiel, même pour un brouillon.':'Image uploaded. Save the item to store its metadata.');
    setUploading(false);
  }

  async function save(){
    if(!supabase||!draft||!canManage)return;
    const slug=draft.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'');
    const titleFr=draft.translations?.fr?.title?.trim()||draft.title.trim();
    if(!slug||!titleFr){setError(fr?'Le slug et le titre français sont obligatoires.':'Slug and French title are required.');return;}
    setSaving(true);setError('');setNotice('');
    const status=draft.status as PublicContentStatus;
    const payload={
      content_type:draft.content_type,slug,title:titleFr,excerpt:draft.translations?.fr?.excerpt||draft.excerpt||'',body:draft.translations?.fr?.body||draft.body||'',
      image_url:draft.image_url||'',image_alt:draft.translations?.fr?.image_alt||draft.image_alt||'',target_url:draft.target_url||'',target_label:draft.translations?.fr?.target_label||draft.target_label||'',
      status,is_featured:!!draft.is_featured,sort_order:Number(draft.sort_order)||0,translations:draft.translations||{},metadata:draft.metadata||{},
      updated_by:userId,published_at:status==='published'?(draft.published_at||new Date().toISOString()):null
    };
    const result=draft.id
      ?await supabase.from('hx_public_content_items').update(payload).eq('id',draft.id).select('id').single()
      :await supabase.from('hx_public_content_items').insert({...payload,created_by:userId}).select('id').single();
    if(result.error){setError(result.error.message);setSaving(false);return;}
    setNotice(fr?'Contenu enregistré.':'Content saved.');
    setDraft(null);await load();setSaving(false);
  }

  async function archive(){
    if(!supabase||!draft?.id||!canManage)return;
    setSaving(true);setError('');
    const {error:e}=await supabase.from('hx_public_content_items').update({status:'archived',published_at:null,updated_by:userId}).eq('id',draft.id).select('id').single();
    if(e)setError(e.message);else{setNotice(fr?'Contenu archivé.':'Content archived.');setDraft(null);await load();}
    setSaving(false);
  }

  const types=Object.keys(typeLabels) as PublicContentType[];
  return <section className="hx-public-cms">
    <header className="hx-public-cms-heading"><div><span>HORIZONXPERT / CONTENT STUDIO</span><h2>{fr?'Catalogue et contenus publics':'Public catalogue & content'}</h2><p>{fr?'Gérer les offres, services, bannières, actualités, partenaires confirmés et campagnes. Les 19 modules administratifs restent dans leur espace interne.':'Manage services, offerings, banners, announcements, confirmed partners and campaigns. The 19 administrative modules remain in their private workspace.'}</p></div><b>{items.length} {fr?'éléments':'items'}</b></header>
    {error&&<p className="hx-public-cms-error" role="alert">{error}</p>}{notice&&<p className="hx-public-cms-success" role="status"><Check size={16}/>{notice}</p>}
    <div className="hx-public-cms-layout">
      <aside className="hx-public-cms-list">
        <div className="hx-public-cms-list-head"><strong>{fr?'Contenus':'Content items'}</strong><button type="button" onClick={()=>setDraft(emptyDraft(newType))} disabled={!canManage}><Plus size={15}/>{fr?'Nouveau':'New'}</button></div>
        <label className="hx-public-cms-type-picker">{fr?'Type à créer':'New item type'}<select value={newType} onChange={e=>setNewType(e.target.value as PublicContentType)}>{types.map(type=><option key={type} value={type}>{typeLabels[type][fr?'fr':'en']}</option>)}</select></label>
        {loading?<div className="hx-public-cms-loading"><LoaderCircle className="hx-public-cms-spin"/> {fr?'Chargement…':'Loading…'}</div>:items.map(item=><button type="button" className={`hx-public-cms-list-item${draft?.id===item.id?' active':''}`} key={item.id} onClick={()=>choose(item)}><span>{typeLabels[item.content_type]?.[fr?'fr':'en']||item.content_type} · {item.status}</span><strong>{item.translations?.[fr?'fr':'en']?.title||item.title}</strong><small>{item.slug}</small></button>)}
        {!loading&&items.length===0&&!error&&<p className="hx-public-cms-empty">{fr?'Aucun contenu enregistré.':'No content has been saved.'}</p>}
      </aside>
      <div className="hx-public-cms-editor">
        {!draft?<div className="hx-public-cms-placeholder"><ImageIcon size={30}/><h3>{fr?'Sélectionnez un contenu ou créez-en un.':'Select an item or create a new one.'}</h3><p>{fr?'Les éléments publiés sont visibles sur le site public selon leur type.':'Published items appear on the public website according to their type.'}</p></div>:<>
          <div className="hx-public-cms-editor-head"><div><span>{draft.id?'MODIFICATION':'NOUVEAU CONTENU'}</span><h3>{fr?'Édition du contenu':'Edit content'}</h3></div><span className={`hx-public-cms-status status-${draft.status}`}>{draft.status}</span></div>
          {!canManage&&<p className="hx-public-cms-readonly">{fr?'Accès en lecture seule.':'Read-only access.'}</p>}
          <div className="hx-public-cms-fields">
            <label>{fr?'Type de contenu':'Content type'}<select value={draft.content_type} onChange={e=>update('content_type',e.target.value)} disabled={!canManage}>{types.map(type=><option key={type} value={type}>{typeLabels[type][fr?'fr':'en']}</option>)}</select></label>
            <label>{fr?'Slug':'Slug'}<input value={draft.slug} onChange={e=>update('slug',e.target.value)} disabled={!canManage} placeholder="service-name"/></label>
            <label>{fr?'Titre français':'French title'}<input value={draft.translations?.fr?.title||draft.title} onChange={e=>updateLang('fr','title',e.target.value)} disabled={!canManage}/></label>
            <label>{fr?'Titre anglais':'English title'}<input value={draft.translations?.en?.title||''} onChange={e=>updateLang('en','title',e.target.value)} disabled={!canManage}/></label>
            <label className="wide">{fr?'Résumé français':'French summary'}<textarea rows={3} value={draft.translations?.fr?.excerpt||draft.excerpt} onChange={e=>updateLang('fr','excerpt',e.target.value)} disabled={!canManage}/></label>
            <label className="wide">{fr?'Résumé anglais':'English summary'}<textarea rows={3} value={draft.translations?.en?.excerpt||''} onChange={e=>updateLang('en','excerpt',e.target.value)} disabled={!canManage}/></label>
            <label className="wide">{fr?'Contenu détaillé français':'French detailed content'}<textarea rows={5} value={draft.translations?.fr?.body||draft.body} onChange={e=>updateLang('fr','body',e.target.value)} disabled={!canManage}/></label>
            <label className="wide">{fr?'Detailed content English':'English detailed content'}<textarea rows={5} value={draft.translations?.en?.body||''} onChange={e=>updateLang('en','body',e.target.value)} disabled={!canManage}/></label>
            <label className="wide">{fr?'URL de l’image':'Image URL'}<input value={draft.image_url} onChange={e=>update('image_url',e.target.value)} disabled={!canManage} placeholder="https://…"/></label>
            <label className="wide hx-public-cms-upload">{fr?'Importer une image publique':'Upload a public image'}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>void uploadImage(e)} disabled={!canManage||uploading}/><small>{uploading?(fr?'Import en cours…':'Uploading…'):(fr?'JPEG, PNG, WebP ou AVIF · 8 Mo maximum. Les images de ce catalogue sont publiques.':'JPEG, PNG, WebP or AVIF · 8 MB maximum. Catalogue images are public.')}</small></label>
            <label className="wide">{fr?'Source et droits d’utilisation':'Source and usage rights'}<input value={String(draft.metadata?.rights_note||'')} onChange={e=>update('metadata',{...(draft.metadata||{}),rights_note:e.target.value})} disabled={!canManage} placeholder={fr?'Source, licence ou autorisation…':'Source, licence or permission…'}/></label>
            <label className="wide">{fr?'Texte alternatif de l’image':'Image alt text'}<input value={draft.translations?.fr?.image_alt||draft.image_alt} onChange={e=>updateLang('fr','image_alt',e.target.value)} disabled={!canManage}/></label>
            <label>{fr?'URL de destination':'Destination URL'}<input value={draft.target_url} onChange={e=>update('target_url',e.target.value)} disabled={!canManage}/></label>
            <label>{fr?'Ordre d’affichage':'Display order'}<input type="number" value={draft.sort_order} onChange={e=>update('sort_order',e.target.value)} disabled={!canManage}/></label>
            <label>{fr?'Bouton français':'French CTA label'}<input value={draft.translations?.fr?.target_label||draft.target_label} onChange={e=>updateLang('fr','target_label',e.target.value)} disabled={!canManage}/></label>
            <label>{fr?'Bouton anglais':'English CTA label'}<input value={draft.translations?.en?.target_label||''} onChange={e=>updateLang('en','target_label',e.target.value)} disabled={!canManage}/></label>
            <label>{fr?'Statut':'Status'}<select value={draft.status} onChange={e=>update('status',e.target.value)} disabled={!canManage}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
            <label className="hx-public-cms-checkbox"><input type="checkbox" checked={!!draft.is_featured} onChange={e=>update('is_featured',e.target.checked)} disabled={!canManage}/>{fr?'Mettre en avant':'Feature this item'}</label>
          </div>
          <div className="hx-public-cms-actions">{draft.id&&<button type="button" className="archive" onClick={()=>void archive()} disabled={!canManage||saving||uploading}><Archive size={15}/>{fr?'Archiver':'Archive'}</button>}<button type="button" className="save" onClick={()=>void save()} disabled={!canManage||saving||uploading}>{saving?<LoaderCircle className="hx-public-cms-spin"/>:<Save size={15}/>} {fr?'Enregistrer':'Save'}{draft.status==='published'&&<Send size={14}/>}</button></div>
        </>}
      </div>
    </div>
    <p className="hx-public-cms-footnote">{fr?'Ne publiez un partenaire qu’après confirmation de la relation et autorisation d’utiliser son logo. Les campagnes publicitaires doivent correspondre à un annonceur et à un accord réels.':'Publish a partner only after the relationship is confirmed and logo use is authorized. Advertising campaigns must correspond to a real advertiser and agreement.'}</p>
  </section>;
}
