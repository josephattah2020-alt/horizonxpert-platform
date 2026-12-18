import {ArrowUpRight,FileText,FolderLock,Handshake,Rocket,ShieldCheck,TrendingUp} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';

const DATA_ROOM=[
  {slug:'note-horizonxpert',titleFr:'Note Institutionnelle HORIZONXPERT',titleEn:'HORIZONXPERT Institutional Brief',meta:'PDF · RCCM TG-LFW-01-2025-A10-00914',descFr:'Gouvernance, pôles stratégiques, vision et cadre juridique au Togo.'},
  {slug:'dossier-equipmall',titleFr:'Dossier Technique & Marché EQUIPMALL',titleEn:'EQUIPMALL Technical & Market Dossier',meta:'Architecture V6 · 12 Langues',descFr:'Modèle marketplace B2B/B2C/B2G, catalogue et stratégie d’expansion.'},
  {slug:'modele-financier',titleFr:'Modèle Financier & Régie Publicitaire',titleEn:'Financial Model & Ad Network',meta:'Revenus · Sourcing · Pub · Crowdfunding',descFr:'Sources de revenus opérationnelles, projections et besoins d’allocation.'},
  {slug:'nda-engagement',titleFr:'Protocole NDA & Lettre d’Intention',titleEn:'NDA & Letter of Intent',meta:'Accès contrôlé',descFr:'Cadre de confidentialité pour partenaires financiers et industriels.'},
];

export default function InvestmentPage(){
  const {locale}=useLanguage();
  const fr=locale==='fr';

  return (
    <div className="hx-invest">
      <section className="hx-public-services-hero">
        <div className="container">
          <span className="eyebrow"><span className="orange-line"/>HORIZONXPERT · {fr?'MOBILISATION INVESTISSEURS & PARTENAIRES':'INVESTOR & PARTNER MOBILIZATION'}</span>
          <h1>{fr?'Outils d’investissement, Data Room et Crowdfunding autonome.':'Investment tools, Data Room & Autonomous Crowdfunding.'}</h1>
          <p>{fr?'Entreprise enregistrée au Togo en 2025, HORIZONXPERT structure le financement de son portefeuille (EQUIPMALL, NENYO) avec des parcours clairs pour investisseurs, partenaires techniques et contributeurs.':'Registered in Togo in 2025, HORIZONXPERT structures funding for EQUIPMALL and NENYO with clear tracks for investors, technical partners and backers.'}</p>
          <div className="hx-public-services-hero-actions">
            <Link className="button" to="/crowdfunding"><Rocket size={17}/>{fr?'Accéder au Crowdfunding':'Open Crowdfunding'}<ArrowUpRight size={17}/></Link>
            <Link className="button button-ghost" to="/requests?topic=Accès%20Data%20Room%20Investisseur"><FolderLock size={17}/>{fr?'Demander la Data Room':'Request Data Room'}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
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
