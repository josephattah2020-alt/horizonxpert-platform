import {useEffect,useState} from 'react';
import {useLanguage} from '../lib/Language';
import {supabase} from '../lib/supabase';
import {fetchEquipmallPublicMetrics,VERIFIED_EQUIPMALL_BASELINE,type EquipmallPublicMetrics} from '../lib/equipmallLiveBridge';

const OPTS=[
  {k:'equipmall',fr:'Marketplace EQUIPMALL B2B & Logistique',en:'EQUIPMALL B2B Marketplace & Logistics'},
  {k:'agro',fr:'Agro-Industrie & Chaînes de valeur',en:'Agribusiness & Value Chains'},
  {k:'solar',fr:'Énergies Renouvelables & Équipements Pro',en:'Renewables & Pro Equipment'},
  {k:'ai',fr:'Ingénierie Numérique & Outils IA',en:'Digital Engineering & AI Tools'}
];

export default function EcosystemAnalytics(){
  const {locale}=useLanguage();const fr=locale==='fr';
  const [votes,setVotes]=useState<Record<string,number>>({equipmall:14,agro:9,solar:11,ai:12});
  const [voted,setVoted]=useState('');
  const [eqm,setEqm]=useState<EquipmallPublicMetrics>(VERIFIED_EQUIPMALL_BASELINE);
  useEffect(()=>{let ok=true;void fetchEquipmallPublicMetrics().then(d=>{if(ok)setEqm(d);});return()=>{ok=false;};},[]);
  useEffect(()=>{
    supabase?.from('hx_poll_votes').select('option_key').eq('poll_key','hx_priority_2026').then(({data})=>{
      if(!data?.length)return;
      const c:Record<string,number>={equipmall:0,agro:0,solar:0,ai:0};
      data.forEach((r:any)=>{if(c[r.option_key]!==undefined)c[r.option_key]++;});
      setVotes(c);
    });
  },[]);
  async function vote(k:string){
    if(voted)return;
    setVoted(k);
    setVotes(v=>({...v,[k]:(v[k]||0)+1}));
    await supabase?.from('hx_poll_votes').insert({poll_key:'hx_priority_2026',option_key:k});
  }
  const total=Math.max(1,Object.values(votes).reduce((a,b)=>a+b,0));
  const bars=[
    {l:fr?'Commerce & Négoce':'Trade',v:92,c:'#0f172a'},{l:fr?'Industrie & Équipements':'Industry',v:86,c:'#ea580c'},
    {l:fr?'Agro-Industrie':'Agribusiness',v:78,c:'#16a34a'},{l:fr?'Ingénierie & IA':'Engineering & AI',v:95,c:'#2563eb'},
    {l:fr?'Finance Territoriale':'Finance',v:74,c:'#7c3aed'},{l:fr?'Distribution':'Distribution',v:82,c:'#0891b2'}
  ];
  const nodes=[
    {x:95,y:44,t:'EQUIPMALL B2B'},{x:305,y:44,t:fr?'6 SECTEURS':'6 SECTORS'},
    {x:95,y:176,t:fr?'RÉGIE MÉDIA':'AD NETWORK'},{x:305,y:176,t:'CROWDFUNDING'}
  ];
  return(
    <section className="section" style={{background:'#fff',borderTop:'1px solid rgba(15,23,42,.08)'}}>
      <div className="container">
        <span className="eyebrow"><span className="orange-line"/>{fr?'ARCHITECTURE, DATA & SONDAGE':'ARCHITECTURE, DATA & POLL'}</span>
        <h2 style={{marginTop:6,marginBottom:20}}>{fr?'Un écosystème unifié, piloté par la donnée et l’IA.':'A unified ecosystem driven by data and AI.'}</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:12,marginBottom:20}}>
          {[
            {v:`${eqm.activeOffers}+`,l:fr?'Offres actives EQUIPMALL':'EQUIPMALL live offers',s:fr?'Catalogue vérifié':'Verified catalog'},
            {v:'06',l:fr?'Pôles stratégiques':'Strategic divisions',s:fr?'Togo · Mali · CEDEAO':'Togo · Mali · ECOWAS'},
            {v:`${eqm.languages}`,l:fr?'Langues actives':'Active languages',s:fr?'Portée internationale':'Global reach'},
            {v:'100%',l:fr?'Conformité OHADA':'OHADA compliance',s:'RCCM & NIF Togo'}
          ].map(k=>(
            <div key={k.l} style={{background:'#f8fafc',border:'1px solid rgba(15,23,42,.1)',borderRadius:14,padding:'14px 16px'}}>
              <div style={{fontSize:24,fontWeight:800,color:'#ea580c',lineHeight:1.1}}>{k.v}</div>
              <div style={{fontSize:13,fontWeight:700,color:'#0f172a',marginTop:4}}>{k.l}</div>
              <div style={{fontSize:11.5,color:'#64748b',marginTop:2}}>{k.s}</div>
            </div>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:18}}>
          <div style={{background:'#0f172a',color:'#fff',borderRadius:18,padding:18}}>
            <div style={{fontSize:12,fontWeight:800,color:'#fb923c',marginBottom:8}}>{fr?'SYNCHRONISATION DU PORTAIL CENTRAL':'CENTRAL PORTAL SYNC'}</div>
            <svg viewBox="0 0 400 220" style={{width:'100%',height:'auto'}}>
              {nodes.map((n,i)=><line key={i} x1="200" y1="110" x2={n.x} y2={n.y} stroke="#475569" strokeWidth="2" strokeDasharray="5 4"/>)}
              <circle cx="200" cy="110" r="44" fill="#ea580c"/><text x="200" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">HORIZONXPERT</text><text x="200" y="121" textAnchor="middle" fill="#ffedd5" fontSize="9">CORE · IA · API</text>
              {nodes.map((n,i)=><g key={i}><rect x={n.x-68} y={n.y-18} width="136" height="36" rx="10" fill="#1e293b" stroke="#334155"/><text x={n.x} y={n.y+4} textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">{n.t}</text></g>)}
            </svg>
          </div>
          <div style={{background:'#f8fafc',border:'1px solid rgba(15,23,42,.1)',borderRadius:18,padding:18,display:'grid',gap:10}}>
            <div style={{fontSize:12,fontWeight:800,color:'#0f172a'}}>{fr?'INDICE DE DÉPLOIEMENT (%)':'DEPLOYMENT INDEX (%)'}</div>
            {bars.map(b=><div key={b.l} style={{display:'grid',gap:4}}><div style={{display:'flex',justifyContent:'space-between',fontSize:13,fontWeight:700,color:'#334155'}}><span>{b.l}</span><span>{b.v}%</span></div><div style={{height:8,background:'#e2e8f0',borderRadius:999,overflow:'hidden'}}><div style={{width:`${b.v}%`,height:'100%',background:b.c,borderRadius:999}}/></div></div>)}
          </div>
          <div style={{background:'#f8fafc',border:'1px solid rgba(15,23,42,.1)',borderRadius:18,padding:18,display:'grid',gap:10}}>
            <div style={{fontSize:12,fontWeight:800,color:'#ea580c'}}>{fr?'SONDAGE EN DIRECT · PRIORITÉ 2026':'LIVE POLL · 2026 PRIORITY'}</div>
            <strong style={{fontSize:15,color:'#0f172a'}}>{fr?'Quel axe souhaitez-vous voir accélérer en priorité ?':'Which initiative should accelerate first?'}</strong>
            {OPTS.map(o=>{const p=Math.round(((votes[o.k]||0)/total)*100);return(
              <button key={o.k} type="button" onClick={()=>vote(o.k)} style={{textAlign:'left',background:voted===o.k?'#fff7ed':'#fff',border:`1.5px solid ${voted===o.k?'#ea580c':'#cbd5e1'}`,borderRadius:12,padding:'9px 12px',cursor:'pointer',display:'grid',gap:5}}>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:13,fontWeight:700,color:'#0f172a'}}><span>{fr?o.fr:o.en}</span><span>{p}%</span></div>
                <div style={{height:6,background:'#e2e8f0',borderRadius:999,overflow:'hidden'}}><div style={{width:`${p}%`,height:'100%',background:'#ea580c'}}/></div>
              </button>
            );})}
          </div>
        </div>
      </div>
    </section>
  );
}
