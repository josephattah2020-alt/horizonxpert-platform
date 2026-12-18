import {useEffect,useState,type FormEvent} from 'react';
import {Download,Flame,Home,Layers,Megaphone,Send,Sparkles,User,X} from 'lucide-react';
import {Link,useLocation} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {supabase} from '../lib/supabase';

export default function PortalAppChrome(){
  const {pathname}=useLocation();
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [open,setOpen]=useState(false);
  const [q,setQ]=useState('');
  const [busy,setBusy]=useState(false);
  const [reply,setReply]=useState(fr?'Posez votre question sur HORIZONXPERT, EQUIPMALL (925+ offres actives), EQUIPMALL EARN, nos 6 pôles stratégiques, la régie média ou le crowdfunding.':'Ask about HORIZONXPERT, EQUIPMALL (925+ live offers), EQUIPMALL EARN, our 6 strategic divisions, media network or crowdfunding.');
  const [pwaEvt,setPwaEvt]=useState<any>(null);
  const [pwaDismissed,setPwaDismissed]=useState(()=>{
    try{return sessionStorage.getItem('hx_pwa_dismissed')==='1';}catch{return false;}
  });

  useEffect(()=>{
    const h=(e:any)=>{e.preventDefault();setPwaEvt(e);};
    window.addEventListener('beforeinstallprompt',h);
    return()=>window.removeEventListener('beforeinstallprompt',h);
  },[]);

  function dismissPwa(){
    setPwaDismissed(true);
    try{sessionStorage.setItem('hx_pwa_dismissed','1');}catch{}
  }

  async function askAi(e:FormEvent){
    e.preventDefault();
    if(!q.trim())return;
    setBusy(true);
    let txt='';
    try{
      const r=await supabase?.functions.invoke('hx-ecosystem-gateway',{body:{action:'ai_assist',prompt:`Tu es le Concierge IA du groupe HORIZONXPERT (Lomé, Togo · RCCM TG-LFW-01-2025-A10-00914). EQUIPMALL est déjà opérationnel avec 925+ offres, paiement sécurisé MTCN et le programme affilié EQUIPMALL EARN. Réponds en 3 phrases claires et pro à : ${q}`}});
      txt=r?.data?.text||'';
    }catch{}
    setBusy(false);
    setReply(txt||(fr?`HORIZONXPERT opère 6 pôles stratégiques, la marketplace EQUIPMALL (925+ offres actives & boutiques affiliées EARN), sa Régie Média (/ads) et son espace Investisseurs (/invest). Pour « ${q} », ouvrez une demande sur /requests ou écrivez-nous sur WhatsApp au +228 92 36 67 89.`:`HORIZONXPERT operates 6 strategic divisions, the live EQUIPMALL marketplace (925+ offers & EARN affiliate shops), Media Network (/ads) and Investor Hub (/invest). For "${q}", submit a request on /requests or contact +228 92 36 67 89.`));
    setQ('');
  }
  const tabs=[
    {to:'/',l:fr?'Accueil':'Home',I:Home},
    {to:'/divisions',l:fr?'Secteurs':'Sectors',I:Layers},
    {to:'/crowdfunding',l:'Crowd',I:Flame},
    {to:'/ads',l:fr?'Régie':'Ads',I:Megaphone},
    {to:'/account',l:fr?'Espace':'Account',I:User}
  ];
  return(
    <>
      {pwaEvt&&!pwaDismissed&&(
        <div className="hx-pwa-install-pill" role="region" aria-label={fr?'Installation application':'App install'}>
          <button type="button" onClick={()=>{pwaEvt.prompt();setPwaEvt(null);}} className="hx-pwa-install-btn">
            <Download size={14}/>{fr?'Installer l’app':'Install app'}
          </button>
          <button type="button" onClick={dismissPwa} aria-label={fr?'Fermer':'Close'} className="hx-pwa-dismiss-btn">
            <X size={13}/>
          </button>
        </div>
      )}
      <button type="button" aria-label="Concierge IA" onClick={()=>setOpen(v=>!v)} style={{position:'fixed',right:14,bottom:76,zIndex:80,width:52,height:52,borderRadius:999,border:0,background:'linear-gradient(135deg,#ea580c,#0b1736)',color:'#fff',display:'grid',placeItems:'center',boxShadow:'0 10px 26px rgba(11,23,54,.35)',cursor:'pointer'}}>{open?<X size={22}/>:<Sparkles size={22}/>}</button>
      {open&&<div style={{position:'fixed',right:14,bottom:136,width:'min(350px,calc(100vw - 28px))',background:'#fff',border:'1px solid rgba(15,23,42,.15)',borderRadius:18,boxShadow:'0 18px 48px rgba(11,23,54,.28)',zIndex:85,overflow:'hidden'}}>
        <div style={{background:'#0b1736',color:'#fff',padding:'12px 14px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><strong style={{fontSize:14,display:'inline-flex',alignItems:'center',gap:6}}><Sparkles size={15} color="#fb923c"/>HORIZONXPERT AI</strong><button type="button" onClick={()=>setOpen(false)} style={{background:'transparent',border:0,color:'#fff',cursor:'pointer'}}><X size={18}/></button></div>
        <div style={{padding:14,fontSize:14,lineHeight:1.55,color:'#1e293b',maxHeight:210,overflowY:'auto'}}>{busy?(fr?'Analyse IA en cours…':'Thinking…'):reply}</div>
        <form onSubmit={askAi} style={{display:'flex',gap:6,padding:10,borderTop:'1px solid #e2e8f0'}}><input value={q} onChange={e=>setQ(e.target.value)} placeholder={fr?'Poser une question…':'Ask anything…'} style={{flex:1,border:'1px solid #cbd5e1',borderRadius:999,padding:'8px 12px',fontSize:14}}/><button type="submit" disabled={busy} style={{background:'#ea580c',color:'#fff',border:0,borderRadius:999,width:40,height:40,display:'grid',placeItems:'center',cursor:'pointer'}}><Send size={16}/></button></form>
      </div>}
      <nav aria-label="Navigation rapide" className="hx-bottom-dock">
        {tabs.map(({to,l,I})=>{const on=pathname===to||(to!=='/'&&pathname.startsWith(to));return(
          <Link key={to} to={to} className={on?'is-active':''}><I size={20}/><span>{l}</span></Link>
        );})}
      </nav>
    </>
  );
}
