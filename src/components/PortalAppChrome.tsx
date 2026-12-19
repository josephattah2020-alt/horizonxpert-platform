import {useEffect,useState,type FormEvent} from 'react';
import {ArrowUpRight,Download,Flame,Home,Layers,Megaphone,Send,Sparkles,User,X} from 'lucide-react';
import {Link,useLocation} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {supabase} from '../lib/supabase';

type AiCta = { label: string; to: string; external?: boolean };

export default function PortalAppChrome(){
  const {pathname}=useLocation();
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [open,setOpen]=useState(false);
  const [q,setQ]=useState('');
  const [busy,setBusy]=useState(false);
  const [cta,setCta]=useState<AiCta|null>(null);
  const [reply,setReply]=useState(fr?'Bonjour ! Choisissez un profil ci-dessous ou posez votre question sur HORIZONXPERT, EQUIPMALL (925+ offres), EQUIPMALL EARN ou la Data Room Investisseurs.':'Hello! Pick a track below or ask anything about HORIZONXPERT, EQUIPMALL (925+ offers), EQUIPMALL EARN or our Investor Data Room.');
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

  const quickIntents = [
    {
      label: fr ? 'Acheter / Devis EQUIPMALL' : 'Buy / EQUIPMALL Quote',
      answer: fr
        ? 'EQUIPMALL est déjà opérationnel avec 925+ offres (équipements pro, solaire, BTP, électroménager) et paiement sécurisé Escrow MTCN. Vous pouvez explorer le catalogue ou déposer un cahier des charges sur mesure.'
        : 'EQUIPMALL is live with 925+ offers (pro equipment, solar, construction, appliances) and secure MTCN Escrow. Explore the live catalog or submit a custom sourcing brief.',
      cta: { label: fr ? 'Ouvrir EQUIPMALL' : 'Open EQUIPMALL', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true }
    },
    {
      label: fr ? 'Devenir e-vendeur EARN' : 'Join EQUIPMALL EARN',
      answer: fr
        ? 'Avec EQUIPMALL EARN, créez votre boutique affiliée personnelle en quelques minutes, partagez vos produits sur WhatsApp et percevez des commissions automatiques versées par Mobile Money ou carte.'
        : 'With EQUIPMALL EARN, launch your own affiliate shop in minutes, share products on WhatsApp and earn automatic commissions via Mobile Money or card.',
      cta: { label: fr ? 'Activer ma boutique EARN' : 'Launch EARN shop', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true }
    },
    {
      label: fr ? 'Investir / Data Room' : 'Invest / Data Room',
      answer: fr
        ? 'HORIZONXPERT (RCCM Togo TG-LFW-01-2025-A10-00914) propose une Data Room structurée, un modèle économique à 4 flux de revenus et des parcours co-investisseurs sous NDA.'
        : 'HORIZONXPERT (Togo RCCM TG-LFW-01-2025-A10-00914) offers a structured Data Room, a 4-stream business model and NDA-backed co-investment tracks.',
      cta: { label: fr ? 'Accéder à la Data Room' : 'Open Data Room', to: '/invest' }
    },
    {
      label: fr ? 'Annoncer / Régie Pub' : 'Advertise / Media',
      answer: fr
        ? 'Diffusez vos bannières natives, campagnes sponsorisées et vidéos sur le portail HORIZONXPERT et touchez une audience B2B/B2C en Afrique de l’Ouest.'
        : 'Run native banners, sponsored placements and video ads across HORIZONXPERT to reach West African B2B/B2C decision-makers.',
      cta: { label: fr ? 'Voir les formats Régie Pub' : 'View Ad formats', to: '/ads' }
    }
  ];

  async function askAi(e:FormEvent){
    e.preventDefault();
    const query = q.trim();
    if(!query)return;
    setBusy(true);
    setCta(null);
    let txt='';
    try{
      const r=await supabase?.functions.invoke('hx-ecosystem-gateway',{body:{action:'ai_assist',prompt:`Tu es le Concierge IA du groupe HORIZONXPERT (Lomé, Togo · RCCM TG-LFW-01-2025-A10-00914). EQUIPMALL est déjà opérationnel avec 925+ offres, paiement sécurisé MTCN et le programme affilié EQUIPMALL EARN. Réponds en 3 phrases claires et pro à : ${query}`}});
      txt=r?.data?.text||'';
    }catch{}
    setBusy(false);
    const low = query.toLowerCase();
    if (/invest|capital|nda|data room|finance|crowd/.test(low)) {
      setCta({ label: fr ? 'Ouvrir l’espace Investisseurs' : 'Open Investor Hub', to: '/invest' });
    } else if (/pub|annonce|sponsor|vidéo|video|bannière/.test(low)) {
      setCta({ label: fr ? 'Ouvrir la Régie Pub' : 'Open Media Network', to: '/ads' });
    } else if (/equipmall|earn|boutique|acheter|prix|solaire|machine|produit/.test(low)) {
      setCta({ label: fr ? 'Explorer EQUIPMALL (925+ offres)' : 'Explore EQUIPMALL (925+ offers)', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true });
    } else {
      setCta({ label: fr ? 'Créer une demande suivie' : 'Submit a tracked request', to: `/requests?topic=${encodeURIComponent(query.slice(0,120))}` });
    }
    setReply(txt||(fr?`Merci pour votre question sur « ${query} ». HORIZONXPERT opère 6 pôles stratégiques, la marketplace EQUIPMALL (925+ offres actives & boutiques affiliées EARN) et sa Régie Média. Vous pouvez ouvrir une demande suivie directement ci-dessous ou écrire sur WhatsApp au +228 92 36 67 89.`:`Thanks for asking about "${query}". HORIZONXPERT operates 6 strategic divisions, the live EQUIPMALL marketplace (925+ offers & EARN shops) and our Media Network. Submit a tracked request below or message +228 92 36 67 89.`));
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
      {open&&<div style={{position:'fixed',right:14,bottom:136,width:'min(360px,calc(100vw - 28px))',background:'#fff',border:'1px solid rgba(15,23,42,.15)',borderRadius:18,boxShadow:'0 18px 48px rgba(11,23,54,.28)',zIndex:85,overflow:'hidden'}}>
        <div style={{background:'#0b1736',color:'#fff',padding:'12px 14px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><strong style={{fontSize:14,display:'inline-flex',alignItems:'center',gap:6}}><Sparkles size={15} color="#fb923c"/>HORIZONXPERT AI</strong><button type="button" onClick={()=>setOpen(false)} style={{background:'transparent',border:0,color:'#fff',cursor:'pointer'}}><X size={18}/></button></div>
        <div style={{padding:'10px 12px 0',display:'flex',flexWrap:'wrap',gap:6}}>
          {quickIntents.map(intent=>(
            <button key={intent.label} type="button" onClick={()=>{setReply(intent.answer);setCta(intent.cta);}} style={{fontSize:11.5,fontWeight:700,background:'#f1f5f9',color:'#0f172a',border:'1px solid #cbd5e1',borderRadius:999,padding:'5px 10px',cursor:'pointer'}}>{intent.label}</button>
          ))}
        </div>
        <div style={{padding:14,fontSize:14,lineHeight:1.55,color:'#1e293b',maxHeight:200,overflowY:'auto'}}>
          <div>{busy?(fr?'Analyse IA en cours…':'Thinking…'):reply}</div>
          {!busy&&cta&&(
            <div style={{marginTop:10}}>
              {cta.external?(
                <a href={cta.to} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:5,background:'#ea580c',color:'#fff',padding:'7px 12px',borderRadius:999,fontSize:12.5,fontWeight:700,textDecoration:'none'}}>{cta.label}<ArrowUpRight size={14}/></a>
              ):(
                <Link to={cta.to} onClick={()=>setOpen(false)} style={{display:'inline-flex',alignItems:'center',gap:5,background:'#0b1736',color:'#fff',padding:'7px 12px',borderRadius:999,fontSize:12.5,fontWeight:700,textDecoration:'none'}}>{cta.label}<ArrowUpRight size={14}/></Link>
              )}
            </div>
          )}
        </div>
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
