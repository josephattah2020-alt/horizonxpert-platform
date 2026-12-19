import {useEffect,useState} from 'react';
import {ArrowUpRight,Megaphone,Play,Sparkles,X} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {supabase} from '../lib/supabase';
type Ad={id:string;slug:string;title:string;summary:string;image:string;videoUrl?:string;ctaLabel:string;ctaUrl:string;tag:string};
const U='https://images.unsplash.com/photo-';
const DEF:Ad[]=[
  {id:'1',slug:'equipmall-b2b',tag:'LEADERBOARD · EQUIPMALL',title:'EQUIPMALL — Centrale B2B CEDEAO',summary:'925+ offres actives : équipements pro, solaire, BTP et sourcing CEDEAO.',image:U+'1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',ctaLabel:'Ouvrir EQUIPMALL',ctaUrl:'https://equipmall-superapp.phattah6.workers.dev/'},
  {id:'2',slug:'hx-crowd',tag:'SPONSORISÉ · CROWDFUNDING',title:'Co-financez EQUIPMALL & NENYO',summary:'Paliers transparents et campagnes sociales.',image:U+'1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',ctaLabel:'Voir les projets',ctaUrl:'/crowdfunding'},
  {id:'3',slug:'hx-regie',tag:'SPOTLIGHT · RÉGIE MÉDIA',title:'Diffusez bannières et vidéos ici',summary:'Formats bannières, natifs et vidéo sur le portail HORIZONXPERT.',image:U+'1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80',ctaLabel:'Annoncer ici',ctaUrl:'/ads'}
];
export default function PublicAdShowcase({mode='full'}:{mode?:'banner'|'full'}){
  const {locale}=useLanguage();const fr=locale==='fr';
  const [cards,setCards]=useState<Ad[]>(DEF);const [vid,setVid]=useState<Ad|null>(null);
  useEffect(()=>{
    if(!supabase)return;let ok=true;
    supabase.from('hx_public_content_items').select('*').eq('content_type','campaign').eq('status','published').order('sort_order').limit(6)
      .then(({data})=>{if(!ok||!data?.length)return;setCards(data.map((r:any)=>({id:r.id,slug:r.slug,title:r.title||'',summary:r.excerpt||'',image:r.image_url||DEF[0].image,videoUrl:r.metadata?.video_url||'',ctaLabel:r.target_label||(fr?'Découvrir':'Explore'),ctaUrl:r.target_url||'/ads',tag:r.metadata?.badge||(fr?'SPONSORISÉ':'SPONSORED')})));});
    return()=>{ok=false;};
  },[fr]);
  const hit=(a:Ad)=>supabase?.from('hx_ad_events').insert({ad_slug:a.slug,ad_title:a.title,target_url:a.ctaUrl,placement:mode}).then(()=>{});
  const Cta=({a}:{a:Ad})=>{const s={display:'inline-flex',alignItems:'center',gap:5,padding:'8px 14px',borderRadius:999,background:'#ea580c',color:'#fff',fontWeight:700,fontSize:13,textDecoration:'none'};return a.ctaUrl.startsWith('http')?<a href={a.ctaUrl} target="_blank" rel="noreferrer" onClick={()=>hit(a)} style={s}>{a.ctaLabel}<ArrowUpRight size={14}/></a>:<Link to={a.ctaUrl} onClick={()=>hit(a)} style={s}>{a.ctaLabel}<ArrowUpRight size={14}/></Link>;};
  if(mode==='banner'){const lead=cards[0]||DEF[0];return(
    <section style={{background:'#f8fafc',borderBottom:'1px solid rgba(15,23,42,.08)',padding:'14px 0'}}>
      <div className="container" style={{display:'grid',gap:10}}>
        <div className="hx-no-scrollbar" style={{display:'flex',gap:8,overflowX:'auto',alignItems:'center',scrollbarWidth:'none'}}>
          <span style={{fontSize:11,fontWeight:800,color:'#ea580c',whiteSpace:'nowrap',display:'inline-flex',alignItems:'center',gap:4}}><Sparkles size={13}/>{fr?'ANNONCES':'LIVE ADS'}</span>
          {cards.map(c=><Link key={c.id} to={c.ctaUrl.startsWith('http')?'/ads':c.ctaUrl} onClick={()=>hit(c)} style={{whiteSpace:'nowrap',fontSize:12,fontWeight:600,color:'#0f172a',background:'#fff',border:'1px solid rgba(15,23,42,.1)',borderRadius:999,padding:'5px 12px',textDecoration:'none'}}>{c.tag} · {c.title.slice(0,36)}</Link>)}
        </div>
        <div style={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',gap:12,background:'#0f172a',color:'#fff',borderRadius:16,padding:'14px 16px'}}>
          <div style={{display:'flex',alignItems:'center',gap:12,flex:'1 1 250px'}}><img src={lead.image} alt={lead.title} style={{width:64,height:50,objectFit:'cover',borderRadius:10}}/><div><div style={{fontSize:11,fontWeight:800,color:'#fb923c'}}>{lead.tag}</div><div style={{fontSize:15,fontWeight:800}}>{lead.title}</div><div style={{fontSize:12,color:'#cbd5e1'}}>{lead.summary}</div></div></div>
          <div style={{display:'flex',alignItems:'center',gap:10}}><Cta a={lead}/><Link to="/ads" style={{fontSize:12,color:'#cbd5e1',textDecoration:'underline'}}>{fr?'Régie pub':'Ad network'}</Link></div>
        </div>
      </div>
    </section>);}
  return(
    <section className="section" style={{background:'#f8fafc'}}><div className="container">
      <div style={{display:'flex',flexWrap:'wrap',justifyContent:'space-between',alignItems:'flex-end',gap:12,marginBottom:18}}>
        <div><span className="eyebrow"><span className="orange-line"/>{fr?'RÉGIE MÉDIA · NATIF & VIDÉO':'MEDIA NETWORK · NATIVE & VIDEO'}</span><h2 style={{marginTop:6}}>{fr?'Espaces sponsorisés et campagnes à la une.':'Sponsored placements & featured campaigns.'}</h2></div>
        <Link className="button" to="/ads"><Megaphone size={15}/>{fr?'Annoncer sur le portail':'Advertise here'}</Link>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:16}}>
        {cards.map(ad=><article key={ad.id} style={{background:'#fff',border:'1px solid rgba(15,23,42,.1)',borderRadius:16,overflow:'hidden',display:'flex',flexDirection:'column'}}>
          <div style={{position:'relative',height:160}}><img src={ad.image} alt={ad.title} style={{width:'100%',height:'100%',objectFit:'cover'}}/><span style={{position:'absolute',top:10,left:10,background:'rgba(15,23,42,.85)',color:'#fff',fontSize:10,fontWeight:800,padding:'4px 9px',borderRadius:999}}>{ad.tag}</span>{ad.videoUrl&&<button type="button" onClick={()=>setVid(ad)} style={{position:'absolute',bottom:10,right:10,background:'#ea580c',color:'#fff',border:0,borderRadius:999,padding:'5px 10px',fontSize:12,fontWeight:700,display:'inline-flex',alignItems:'center',gap:4,cursor:'pointer'}}><Play size={12}/>Vidéo</button>}</div>
          <div style={{padding:15,display:'grid',gap:8,flex:1}}><h3 style={{fontSize:16,margin:0,color:'#0f172a'}}>{ad.title}</h3><p style={{fontSize:13,color:'#475569',margin:0}}>{ad.summary}</p><div style={{marginTop:'auto',paddingTop:6}}><Cta a={ad}/></div></div>
        </article>)}
      </div>
    </div>{vid&&<div onClick={()=>setVid(null)} style={{position:'fixed',inset:0,background:'rgba(15,23,42,.75)',zIndex:90,display:'grid',placeItems:'center',padding:16}}><div onClick={e=>e.stopPropagation()} style={{background:'#0f172a',color:'#fff',borderRadius:16,maxWidth:660,width:'100%',padding:16}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><strong>{vid.title}</strong><button type="button" onClick={()=>setVid(null)} style={{background:'transparent',border:0,color:'#fff',cursor:'pointer'}}><X size={20}/></button></div><video src={vid.videoUrl} controls autoPlay style={{width:'100%',borderRadius:10,maxHeight:360}}/></div></div>}</section>
  );
}
