import {useEffect,useState,type FormEvent} from 'react';
import {Plus,RefreshCw,Trash2,Save} from 'lucide-react';
import {supabase} from '../lib/supabase';

type Row={
  id:string;tag:string;title_fr:string;title_en:string;
  desc_fr:string;desc_en:string;image_url:string;video_url:string;
  goal_xof:number;raised_xof:number;backers_count:number;days_left:number;status:string;
};

const EMPTY:Row={
  id:'',tag:'EQUIPMALL · PROJET',title_fr:'',title_en:'',
  desc_fr:'',desc_en:'',image_url:'',video_url:'',
  goal_xof:10000000,raised_xof:0,backers_count:0,days_left:45,status:'active'
};

export default function AdminCrowdfundingManager({locale,canManage}:{locale:string;canManage:boolean}){
  const fr=locale==='fr';
  const [rows,setRows]=useState<Row[]>([]);
  const [form,setForm]=useState<Row>(EMPTY);
  const [msg,setMsg]=useState('');
  const [busy,setBusy]=useState(false);

  async function load(){
    if(!supabase)return;
    setBusy(true);
    const {data,error}=await supabase.from('hx_crowdfunding_campaigns').select('*').order('created_at',{ascending:false});
    setBusy(false);
    if(error){setMsg(error.message);return;}
    setRows((data||[]) as Row[]);
  }
  useEffect(()=>{void load();},[]);

  async function save(e:FormEvent){
    e.preventDefault();
    if(!supabase||!form.id.trim()||!form.title_fr.trim())return;
    setBusy(true);setMsg('');
    const payload={
      id:form.id.trim().toLowerCase().replace(/[^a-z0-9-]+/g,'-'),
      tag:form.tag,title_fr:form.title_fr,title_en:form.title_en||form.title_fr,
      desc_fr:form.desc_fr,desc_en:form.desc_en||form.desc_fr,
      image_url:form.image_url,video_url:form.video_url,
      goal_xof:Number(form.goal_xof),raised_xof:Number(form.raised_xof),
      backers_count:Number(form.backers_count),days_left:Number(form.days_left),
      status:form.status
    };
    const {error}=await supabase.from('hx_crowdfunding_campaigns').upsert(payload,{onConflict:'id'});
    setBusy(false);
    if(error){setMsg(error.message);return;}
    setMsg(fr?'Campagne enregistrée.':'Campaign saved.');
    setForm(EMPTY);
    void load();
  }

  async function remove(id:string){
    if(!supabase||!window.confirm(fr?`Supprimer ${id} ?`:`Delete ${id}?`))return;
    const {error}=await supabase.from('hx_crowdfunding_campaigns').delete().eq('id',id);
    if(error){setMsg(error.message);return;}
    void load();
  }

  return (
    <section className="hx-admin-data-panel">
      <div className="hx-admin-section-heading">
        <div>
          <span className="hx-admin-kicker">CROWDFUNDING &amp; RÉGIE PUB</span>
          <h2>{fr?'Gestion des campagnes Crowdfunding':'Crowdfunding campaigns manager'}</h2>
          <p style={{fontSize:13,color:'#475569'}}>{fr?'Pour les espaces publicitaires (photo/vidéo), utilisez l’onglet « Catalogue public & contenus » (type : campaign).':'For ad placements (photo/video), use "Public catalogue & content" (type: campaign).'}</p>
        </div>
        <button type="button" className="button button-small" onClick={()=>void load()} disabled={busy}><RefreshCw size={14}/>{fr?'Actualiser':'Refresh'}</button>
      </div>
      {msg&&<p style={{padding:10,background:'#f8fafc',borderRadius:8,marginBottom:12}}>{msg}</p>}

      {canManage&&(
        <form onSubmit={save} style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(210px,1fr))',gap:10,marginBottom:22,background:'#f8fafc',padding:16,borderRadius:12}}>
          <input placeholder="ID / slug (ex: equipmall-stock)" value={form.id} onChange={e=>setForm({...form,id:e.target.value})} required/>
          <input placeholder="Badge / Tag" value={form.tag} onChange={e=>setForm({...form,tag:e.target.value})}/>
          <input placeholder="Titre FR" value={form.title_fr} onChange={e=>setForm({...form,title_fr:e.target.value})} required/>
          <input placeholder="Titre EN" value={form.title_en} onChange={e=>setForm({...form,title_en:e.target.value})}/>
          <input placeholder="URL Photo (https://...)" value={form.image_url} onChange={e=>setForm({...form,image_url:e.target.value})}/>
          <input placeholder="URL Vidéo MP4 (optionnel)" value={form.video_url} onChange={e=>setForm({...form,video_url:e.target.value})}/>
          <input type="number" placeholder="Objectif FCFA" value={form.goal_xof} onChange={e=>setForm({...form,goal_xof:Number(e.target.value)})}/>
          <input type="number" placeholder="Collecté FCFA" value={form.raised_xof} onChange={e=>setForm({...form,raised_xof:Number(e.target.value)})}/>
          <input type="number" placeholder="Contributeurs" value={form.backers_count} onChange={e=>setForm({...form,backers_count:Number(e.target.value)})}/>
          <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
            <option value="active">active</option><option value="funded">funded</option><option value="draft">draft</option><option value="closed">closed</option>
          </select>
          <textarea placeholder="Description FR" value={form.desc_fr} onChange={e=>setForm({...form,desc_fr:e.target.value})} style={{gridColumn:'1 / -1'}}/>
          <div style={{gridColumn:'1 / -1',display:'flex',gap:10}}>
            <button type="submit" className="button button-small" disabled={busy}><Save size={14}/>{fr?'Enregistrer':'Save'}</button>
            <button type="button" className="button button-small button-ghost" onClick={()=>setForm(EMPTY)}><Plus size={14}/>{fr?'Nouveau':'New'}</button>
          </div>
        </form>
      )}

      <div style={{display:'grid',gap:10}}>
        {rows.map(r=>(
          <article key={r.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,padding:14,border:'1px solid rgba(15,23,42,.1)',borderRadius:12,flexWrap:'wrap'}}>
            <div>
              <strong>{r.title_fr}</strong> <small>({r.status})</small>
              <div style={{fontSize:13,color:'#475569'}}>{Number(r.raised_xof).toLocaleString('fr-FR')} / {Number(r.goal_xof).toLocaleString('fr-FR')} FCFA · {r.backers_count} contrib.</div>
            </div>
            {canManage&&(
              <div style={{display:'flex',gap:8}}>
                <button type="button" className="button button-small button-ghost" onClick={()=>setForm(r)}>{fr?'Modifier':'Edit'}</button>
                <button type="button" className="button button-small" onClick={()=>void remove(r.id)}><Trash2 size={14}/></button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
