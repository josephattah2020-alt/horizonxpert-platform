import {useEffect,useState,type FormEvent} from 'react';
import {ArrowUpRight,Search,ShieldCheck} from 'lucide-react';
import {Link,useSearchParams} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {supabase} from '../lib/supabase';
import {REQUEST_COLUMNS,requestStatusLabels,type CommercialRequest} from '../lib/commercialRequests';

export default function RequestsPage(){
  const {locale}=useLanguage();const fr=locale==='fr';const [params]=useSearchParams();
  const [uid,setUid]=useState<string|null|undefined>(undefined);const [rows,setRows]=useState<CommercialRequest[]>([]);
  const [topic,setTopic]=useState((params.get('topic')||'').slice(0,160));const [message,setMessage]=useState('');const [error,setError]=useState('');const [notice,setNotice]=useState('');const [busy,setBusy]=useState(false);const [ready,setReady]=useState(false);
  const [trackRef,setTrackRef]=useState('');

  useEffect(()=>{const client=supabase;if(!client){setUid(null);setError(fr?'Connexion indisponible.':'Connection unavailable.');return;}let active=true;const {data:{subscription}}=client.auth.onAuthStateChange((_e,s)=>{if(active)setUid(s?.user.id||null);});return()=>{active=false;subscription.unsubscribe();};},[]);
  useEffect(()=>{const client=supabase;let active=true;setRows([]);setReady(false);setNotice('');if(uid&&client){void client.from('hx_commercial_requests').select(REQUEST_COLUMNS).eq('user_id',uid).order('created_at',{ascending:false}).limit(100).then(({data,error:e})=>{if(active){setError(e?e.message:'');setRows((data||[]) as CommercialRequest[]);setReady(!e);}});}return()=>{active=false;};},[uid]);

  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(!supabase||!uid||!ready||busy)return;
    setBusy(true);setError('');setNotice('');
    try{
      const {data,error:err}=await supabase.from('hx_commercial_requests').insert({user_id:uid,topic:topic.trim(),message:message.trim()}).select(REQUEST_COLUMNS).single();
      if(err)throw err;
      const row=data as CommercialRequest;
      setRows(old=>[row,...old]);
      setNotice((fr?'Demande enregistrée. Référence : ':'Request recorded. Reference: ')+row.id);
      setMessage('');
    }catch(e){setError((e as {message?:string}).message||'Erreur / Error');}
    finally{setBusy(false);}
  }

  const refQuery=trackRef.trim().toLowerCase();
  const isMtcnQuery=/^(mtcn|eqm)/i.test(trackRef.trim());
  const visibleRows=rows.filter(row=>row.user_id===uid && (!refQuery || row.id.toLowerCase().includes(refQuery) || row.topic.toLowerCase().includes(refQuery)));

  return <section className="section"><div className="container hx-request-page">
    <span className="eyebrow">HORIZONXPERT · TRACK &amp; TRUST DESK</span>
    <h1 className="page-title">{fr?'Suivi & demandes commerciales':'Track & business requests'}</h1>
    <p>{fr?'Présentez votre besoin, suivez votre référence de dossier ou vérifiez un code de commande EQUIPMALL / MTCN. Une demande ne constitue pas une commande ni une promesse de disponibilité.':'Describe your requirement, track your dossier reference or verify an EQUIPMALL / MTCN order code. A request is not an order or a promise of availability.'}</p>

    <div style={{background:'#f8fafc',border:'1px solid rgba(15,23,42,.12)',borderRadius:16,padding:16,marginBottom:22,display:'grid',gap:10}}>
      <div style={{display:'flex',alignItems:'center',gap:8,fontWeight:800,fontSize:13,color:'#071b5a'}}>
        <ShieldCheck size={16} color="#ea580c"/>
        <span>{fr?'TRACK & TRUST — RECHERCHER UNE RÉFÉRENCE OU UN CODE MTCN':'TRACK & TRUST — LOOK UP A REFERENCE OR MTCN CODE'}</span>
      </div>
      <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
        <div style={{flex:'1 1 220px',display:'flex',alignItems:'center',gap:8,background:'#fff',border:'1px solid #cbd5e1',borderRadius:10,padding:'0 12px'}}>
          <Search size={15} color="#64748b"/>
          <input value={trackRef} onChange={e=>setTrackRef(e.target.value)} placeholder={fr?'Ex : référence dossier, mot-clé ou MTCN-EQUIPMALL…':'e.g. dossier ref, keyword or EQUIPMALL MTCN…'} style={{flex:1,border:0,outline:'none',padding:'10px 0',fontSize:14,background:'transparent'}}/>
        </div>
        {isMtcnQuery && (
          <a href={`https://equipmall-superapp.phattah6.workers.dev/?mtcn=${encodeURIComponent(trackRef.trim())}`} target="_blank" rel="noopener noreferrer" className="button button-small">
            {fr?'Vérifier sur EQUIPMALL':'Verify on EQUIPMALL'}<ArrowUpRight size={15}/>
          </a>
        )}
      </div>
      {isMtcnQuery && <small style={{color:'#475569'}}>{fr?'Les codes MTCN / EQM sont vérifiés directement sur la plateforme sécurisée EQUIPMALL (base indépendante).':'MTCN / EQM codes are verified directly on the independent EQUIPMALL Escrow platform.'}</small>}
    </div>

    {error&&<p role="alert" className="form-error">{error}</p>}
    {uid===undefined?<p role="status">{fr?'Vérification de votre session…':'Checking session…'}</p>:!uid?<Link className="button" to="/account">{fr?'Se connecter ou créer un compte':'Sign in or create an account'}</Link>:<><form className="contact-form" onSubmit={submit}><h2>{fr?'Nouvelle demande':'New request'}</h2><label htmlFor="req-topic">{fr?'Objet':'Subject'}</label><input id="req-topic" required minLength={3} maxLength={160} value={topic} onChange={e=>setTopic(e.target.value)}/><label htmlFor="req-message">{fr?'Votre besoin : contexte, destination, quantité, délai souhaité':'Requirement: context, destination, quantity, timeline'}</label><textarea id="req-message" required minLength={20} maxLength={5000} rows={5} value={message} onChange={e=>setMessage(e.target.value)}/><p>{fr?'Ne transmettez pas de données sensibles ni de documents confidentiels dans ce formulaire.':'Do not submit sensitive data or confidential documents here.'}</p><button className="button" disabled={busy||!ready}>{busy?(fr?'Envoi…':'Sending…'):(fr?'Enregistrer la demande':'Submit request')}</button></form>{notice&&<p role="status">{notice}</p>}<h2>{fr?'Historique récent':'Recent history'}</h2>{ready&&!visibleRows.length&&<p>{refQuery?(fr?'Aucune demande ne correspond à cette référence.':'No request matches that reference.'):(fr?'Aucune demande enregistrée.':'No requests recorded.')}</p>}{visibleRows.map(row=><article className="hx-request-card" key={row.id}><strong>{row.topic}</strong><p>{requestStatusLabels[row.status]?.[fr?0:1]||row.status}</p><small>{row.id} · {new Date(row.created_at).toLocaleDateString(locale)}</small><p style={{whiteSpace:'pre-wrap'}}>{row.message}</p>{row.response&&<p style={{whiteSpace:'pre-wrap'}}><b>{fr?'Réponse : ':'Response: '}</b>{row.response}</p>}</article>)}</>}
  </div></section>;
}
