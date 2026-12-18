import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';

const U='https://images.unsplash.com/photo-';
const ACTS=[
  {n:'01',c:'#0f766e',t:'Commerce & Distribution',img:U+'1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',d:'Produits alimentaires & grand public, fourniture sur commande, négoce import-export et distribution multicanale.'},
  {n:'02',c:'#ea580c',t:'Équipements Pro, Machines & BTP',img:U+'1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',d:'Machines industrielles, engins BTP & agricoles, outillage, énergie solaire, télécoms et maintenance.'},
  {n:'03',c:'#15803d',t:'Agro-Industrie, Élevage & Aquaculture',img:U+'1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',d:'Production végétale, élevage, transformation agroalimentaire, intrants et exportation régionale.'},
  {n:'04',c:'#1d4ed8',t:'Conseil Stratégique & Structuration',img:U+'1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',d:'Études de faisabilité, business plans, montage de projets, appels d’offres et représentation commerciale.'},
  {n:'05',c:'#6d28d9',t:'Digital, E-Commerce & Plateformes IA',img:U+'1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',d:'Marketplaces (EQUIPMALL), applications web & mobiles, marketing digital et écosystèmes sur mesure.'},
  {n:'06',c:'#0369a1',t:'Logistique, Transit & Transport',img:U+'1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=80',d:'Fret maritime & aérien, transit douanier, entreposage sécurisé et livraison multi-pays.'},
  {n:'07',c:'#d97706',t:'Services de Proximité & Mobile Money',img:U+'1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',d:'Mixx by Yas, Moov Money, recharges, paiements marchands, transferts et services numériques.'},
  {n:'08',c:'#7e22ce',t:'Décoration, Aménagement & Événementiel',img:U+'1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',d:'Aménagement bureaux, hôtels et résidences, mobilier pro, sonorisation et organisation d’événements.'}
];
const STEPS=['01 Conseil & Orientation','02 Faisabilité & Budget','03 Achat & Sourcing','04 Planification','05 Mobilisation Ressources','06 Installation & Livraison','07 Maintenance & Suivi','08 Support & Formation'];

export default function ActivitiesShowcase(){
  const {locale}=useLanguage();const fr=locale==='fr';
  return(
    <section className="section" style={{background:'#fff',borderTop:'1px solid rgba(15,23,42,.08)'}}>
      <div className="container">
        <span className="eyebrow"><span className="orange-line"/>{fr?'TOGO · AFRIQUE · MONDE · NOS 8 ACTIVITÉS':'TOGO · AFRICA · WORLD · 8 ACTIVITIES'}</span>
        <h2 style={{marginTop:6,marginBottom:18}}>{fr?'Une vision, plusieurs solutions concrètes sur le terrain.':'One vision, multiple concrete field solutions.'}</h2>
        <div className="hx-acts-rail">
          {ACTS.map(a=>(
            <article key={a.n} style={{background:'#fff',border:'1px solid rgba(15,23,42,.1)',borderRadius:16,overflow:'hidden',display:'flex',flexDirection:'column'}}>
              <div style={{position:'relative',height:165}}>
                <img src={a.img} alt={a.t} loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                <span style={{position:'absolute',top:10,left:10,background:a.c,color:'#fff',fontWeight:800,fontSize:12,padding:'4px 10px',borderRadius:999}}>{a.n}</span>
              </div>
              <div style={{padding:15,display:'grid',gap:8,flex:1}}>
                <h3 style={{margin:0,color:'#0b1736'}}>{a.t}</h3>
                <p style={{margin:0,color:'#475569'}}>{a.d}</p>
                <Link to={`/requests?topic=${encodeURIComponent(a.t)}`} style={{marginTop:'auto',display:'inline-flex',alignItems:'center',gap:5,color:a.c,fontWeight:800,fontSize:14,textDecoration:'none'}}>
                  {fr?'Demander un devis':'Request quote'} <ArrowUpRight size={15}/>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div style={{marginTop:22,background:'#0b1736',color:'#fff',borderRadius:16,padding:16}}>
          <div style={{fontSize:12,fontWeight:800,color:'#fb923c',marginBottom:10}}>{fr?'CADRE D’ACCOMPAGNEMENT EN 8 ÉTAPES':'8-STEP ADVISORY FRAMEWORK'}</div>
          <div style={{display:'flex',gap:8,overflowX:'auto',paddingBottom:4}}>
            {STEPS.map(s=><span key={s} style={{whiteSpace:'nowrap',background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.15)',borderRadius:999,padding:'7px 13px',fontSize:13,fontWeight:700}}>{s}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
