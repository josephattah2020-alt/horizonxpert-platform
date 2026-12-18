import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {useLanguage} from '../lib/Language';
import PublicAdShowcase from './PublicAdShowcase';

const MIVAVO=[
  {k:'M',t:'Mission',d:'Structurer, équiper et connecter les entreprises, institutions et projets à fort impact au Togo et en Afrique de l’Ouest.'},
  {k:'V',t:'Vision',d:'Devenir un groupe africain de référence intégrant commerce B2B/B2C (EQUIPMALL), ingénierie, agro-industrie et solutions digitales.'},
  {k:'V',t:'Valeurs & Éthique',d:'Intégrité, transparence contractuelle, excellence opérationnelle, conformité légale (RCCM / NIF) et impact durable.'},
  {k:'O',t:'Objectifs',d:'Accélérer l’accès aux équipements pro, professionnaliser les chaînes de valeur et mobiliser les financements participatifs.'},
];

export default function MivavoSection(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [open,setOpen]=useState(0);
  return(
    <section className="section" style={{background:'#f8fafc'}}>
      <div className="container" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:20,alignItems:'start'}}>
        <div>
          <span className="eyebrow"><span className="orange-line"/>{fr?'IDENTITÉ & GOUVERNANCE · MIVAVO':'IDENTITY & GOVERNANCE · MIVAVO'}</span>
          <h2 style={{marginTop:8,marginBottom:14}}>{fr?'Notre boussole stratégique':'Our strategic compass'}</h2>
          <div style={{display:'grid',gap:10}}>
            {MIVAVO.map((m,i)=>(
              <div key={m.t} style={{background:'#fff',border:'1px solid #e2e8f0',borderRadius:14,overflow:'hidden'}}>
                <button type="button" onClick={()=>setOpen(open===i?-1:i)} style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'13px 15px',background:'none',border:0,cursor:'pointer',textAlign:'left',color:'#0f172a',fontWeight:700}}>
                  <span><strong style={{color:'#ea580c',marginRight:8}}>{m.k}</strong>{m.t}</span>
                  <ChevronDown size={17} style={{transform:open===i?'rotate(180deg)':'none',transition:'.2s'}}/>
                </button>
                {open===i&&<p style={{margin:0,padding:'0 15px 14px',color:'#475569',fontSize:14,lineHeight:1.6}}>{m.d}</p>}
              </div>
            ))}
          </div>
        </div>
        <div><PublicAdShowcase mode="banner"/></div>
      </div>
    </section>
  );
}
