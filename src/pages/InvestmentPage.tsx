import {useEffect,useState} from 'react';
import {ArrowUpRight,Download,FileText,FolderLock,Handshake,Layers,Rocket,ShieldCheck,TrendingUp} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {fetchEquipmallPublicMetrics,VERIFIED_EQUIPMALL_BASELINE,type EquipmallPublicMetrics} from '../lib/equipmallLiveBridge';

const DATA_ROOM=[
  {slug:'note-horizonxpert',titleFr:'Note Institutionnelle HORIZONXPERT',titleEn:'HORIZONXPERT Institutional Brief',meta:'PDF · RCCM TG-LFW-01-2025-A10-00914',descFr:'Gouvernance, 6 pôles stratégiques, vision et cadre juridique OHADA au Togo.'},
  {slug:'dossier-equipmall',titleFr:'Dossier Technique & Marché EQUIPMALL',titleEn:'EQUIPMALL Technical & Market Dossier',meta:'V12.8 Live · 925+ Offres · 12 Langues',descFr:'Marketplace B2B/B2C/B2G opérationnelle, Escrow MTCN et réseau de boutiques affiliées EQUIPMALL EARN.'},
  {slug:'modele-financier',titleFr:'Modèle Financier Multi-Flux',titleEn:'Multi-Stream Financial Model',meta:'Commissions · EARN · Sourcing · Régie Pub',descFr:'Sources de revenus opérationnelles, marges directes, commissions affiliées et régie média.'},
  {slug:'nda-engagement',titleFr:'Protocole NDA & Lettre d’Intention',titleEn:'NDA & Letter of Intent',meta:'Accès contrôlé',descFr:'Cadre de confidentialité pour partenaires financiers, bancaires et industriels.'},
];

export default function InvestmentPage(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [eqm,setEqm]=useState<EquipmallPublicMetrics>(VERIFIED_EQUIPMALL_BASELINE);

  useEffect(()=>{
    let ok=true;
    void fetchEquipmallPublicMetrics().then(d=>{if(ok)setEqm(d);});
    return()=>{ok=false;};
  },[]);

  function printExecutiveBrief(){
    window.print();
  }

  return (
    <div className="hx-invest">
      <section className="hx-public-services-hero">
        <div className="container">
          <span className="eyebrow"><span className="orange-line"/>HORIZONXPERT · {fr?'DATA ROOM & MOBILISATION INVESTISSEURS':'DATA ROOM & INVESTOR MOBILIZATION'}</span>
          <h1>{fr?'Traction opérationnelle, Data Room et co-investissement.':'Operational traction, Data Room & co-investment.'}</h1>
          <p>{fr?'Entreprise immatriculée au Togo (RCCM & NIF), HORIZONXPERT déploie un écosystème multisectoriel porté par la marketplace EQUIPMALL déjà opérationnelle et un modèle de revenus diversifié.':'Registered in Togo (RCCM & NIF), HORIZONXPERT builds a multisector ecosystem anchored by the live EQUIPMALL marketplace and diversified revenue streams.'}</p>
          <div className="hx-public-services-hero-actions">
            <Link className="button" to="/crowdfunding"><Rocket size={17}/>{fr?'Accéder au Crowdfunding':'Open Crowdfunding'}<ArrowUpRight size={17}/></Link>
            <Link className="button button-ghost" to="/requests?topic=Accès%20Data%20Room%20Investisseur"><FolderLock size={17}/>{fr?'Demander la Data Room':'Request Data Room'}</Link>
            <button type="button" onClick={printExecutiveBrief} className="button button-ghost"><Download size={16}/>{fr?'Télécharger / Imprimer le Brief':'Download / Print Brief'}</button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(175px,1fr))',gap:14,marginBottom:32}}>
            {[
              {v:eqm.availability==='live'&&eqm.activeOffers!==null?`${eqm.activeOffers}`:(fr?'En déploiement':'In rollout'),l:fr?'Écosystème EQUIPMALL':'EQUIPMALL ecosystem',s:eqm.availability==='live'&&eqm.verifiedAt?`API live (${eqm.verifiedAt})`:(fr?'Plateforme distincte':'Independent platform')},
              {v:'4 Flux',l:fr?'Modèle de revenus':'Revenue streams',s:fr?'Vente directe · EARN · Sourcing · Pub':'Direct · EARN · Sourcing · Ads'},
              {v:eqm.pilotCountries.join(' & '),l:fr?'Ancrage opérationnel':'Operational footprint',s:fr?'Expansion CEDEAO / UEMOA':'ECOWAS / WAEMU expansion'},
              {v:'Togo',l:fr?'Entreprise immatriculée':'Registered entity',s:'RCCM TG-LFW-01-2025-A10-00914'}
            ].map(kpi=>(
              <div key={kpi.l} style={{background:'#071b5a',color:'#fff',borderRadius:16,padding:'18px 20px'}}>
                <div style={{fontSize:22,fontWeight:800,color:'#fb923c'}}>{kpi.v}</div>
                <div style={{fontSize:14,fontWeight:700,marginTop:4}}>{kpi.l}</div>
                <div style={{fontSize:12,color:'#cbd5e1',marginTop:2}}>{kpi.s}</div>
              </div>
            ))}
          </div>

          <div className="section-heading">
            <span className="eyebrow"><span className="orange-line"/>{fr?'MODÈLE ÉCONOMIQUE MULTI-FLUX':'MULTI-STREAM BUSINESS MODEL'}</span>
            <h2>{fr?'Quatre moteurs de croissance complémentaires.':'Four complementary growth engines.'}</h2>
          </div>
          <div className="hx-invest-grid" style={{marginBottom:36}}>
            {[
              {tFr:'1. Marketplace EQUIPMALL',tEn:'1. EQUIPMALL Marketplace',dFr:'Marge sur ventes directes + commissions contractuelles sur ventes partenaires sécurisées par Escrow MTCN.'},
              {tFr:'2. Réseau affilié EQUIPMALL EARN',tEn:'2. EQUIPMALL EARN Network',dFr:'Boutiques e-vendeurs autonomes générant du volume organique sans coût d’acquisition fixe.'},
              {tFr:'3. Sourcing B2B & Proforma OHADA',tEn:'3. B2B Sourcing & OHADA Proforma',dFr:'Approvisionnement industriel, solaire et BTP sur cahier des charges (Togo, Mali, Afrique de l’Ouest).'},
              {tFr:'4. Régie Média & Data',tEn:'4. Media Network & Data',dFr:'Monétisation d’espaces sponsorisés natifs et vidéo sur le portail HORIZONXPERT et ses écosystèmes.'}
            ].map(m=>(
              <article className="hx-request-card" key={m.tFr}>
                <span className="hx-invest-icon"><Layers size={19}/></span>
                <h3>{fr?m.tFr:m.tEn}</h3>
                <p>{m.dFr}</p>
              </article>
            ))}
          </div>

          <div className="section-heading">
            <span className="eyebrow"><span className="orange-line"/>{fr?'PORTEFEUILLE & DATA ROOM':'PORTFOLIO & DATA ROOM'}</span>
            <h2>{fr?'Documents clés & parcours de mobilisation.':'Key dossiers & mobilization tracks.'}</h2>
          </div>

          <div className="hx-invest-grid">
            {DATA_ROOM.map(doc=>(
              <article className="hx-request-card" key={doc.slug}>
                <span className="hx-invest-icon"><FileText size={20}/></span>
                <small>{doc.meta}</small>
                <h3>{fr?doc.titleFr:doc.titleEn}</h3>
                <p>{doc.descFr}</p>
                <Link to={`/requests?topic=${encodeURIComponent('Data Room : '+doc.titleFr)}`}>{fr?'Demander ce dossier':'Request dossier'} <ArrowUpRight size={14}/></Link>
              </article>
            ))}
          </div>

          <div className="section-heading" style={{marginTop:40}}>
            <span className="eyebrow"><span className="orange-line"/>{fr?'PARCOURS D’ENGAGEMENT':'ENGAGEMENT TRACKS'}</span>
            <h2>{fr?'Choisissez votre mode de participation.':'Choose your participation track.'}</h2>
          </div>

          <div className="hx-invest-grid">
            <article className="hx-request-card">
              <span className="hx-invest-icon"><TrendingUp size={20}/></span>
              <h3>{fr?'Co-Investisseur & Capital':'Co-Investor & Equity'}</h3>
              <p>{fr?'Participation directe au développement des actifs EQUIPMALL et HorizonXpert avec accès Data Room complète.':'Direct participation in EQUIPMALL and HorizonXpert assets with full Data Room access.'}</p>
              <Link to="/requests?topic=Investissement%20Capital%20et%20NDA">{fr?'Initier un échange NDA':'Start NDA discussion'} <ArrowUpRight size={14}/></Link>
            </article>
            <article className="hx-request-card">
              <span className="hx-invest-icon"><Handshake size={20}/></span>
              <h3>{fr?'Partenaire Industriel & Technique':'Industrial & Technical Partner'}</h3>
              <p>{fr?'Apport d’équipements, capacité logistique, représentation commerciale ou co-déploiement territorial.':'Equipment supply, logistics capacity, commercial representation or regional rollout.'}</p>
              <Link to="/requests?topic=Partenariat%20Industriel%20et%20Technique">{fr?'Proposer un partenariat':'Propose partnership'} <ArrowUpRight size={14}/></Link>
            </article>
            <article className="hx-request-card">
              <span className="hx-invest-icon"><ShieldCheck size={20}/></span>
              <h3>{fr?'Campagnes Crowdfunding EQUIPMALL':'EQUIPMALL Crowdfunding'}</h3>
              <p>{fr?'Soutien par paliers, précommandes et relais multicanaux pour financer les projets EQUIPMALL en toute autonomie.':'Tiered backing, pre-orders and multichannel campaigns to fund EQUIPMALL projects autonomously.'}</p>
              <Link to="/crowdfunding">{fr?'Voir les campagnes actives':'View active campaigns'} <ArrowUpRight size={14}/></Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
