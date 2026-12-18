import {useMemo,useState} from 'react';
import {ArrowUpRight,BarChart3,CheckCircle2,Megaphone,PlayCircle,Sparkles} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import PublicAdShowcase from '../components/PublicAdShowcase';

const FORMATS=[
  {id:'hero',nameFr:'Bannière Hero & Écosystème',nameEn:'Hero & Ecosystem Banner',priceXof:75000,reach:'15 000+ vues / sem.',descFr:'Visibilité prioritaire en haut du portail HorizonXpert et sur les pages pôles.',descEn:'Priority placement at the top of HorizonXpert and division pages.'},
  {id:'video',nameFr:'Capsule Vidéo Sponsorisée',nameEn:'Sponsored Video Spot',priceXof:120000,reach:'25 000+ vues / sem.',descFr:'Lecteur vidéo intégré avec vignette HD, description et lien direct.',descEn:'Embedded video player with HD poster, copy and direct link.'},
  {id:'equipmall',nameFr:'Carte Produit / Service EQUIPMALL',nameEn:'EQUIPMALL Featured Card',priceXof:55000,reach:'10 000+ acheteurs B2B',descFr:'Mise en avant croisée sur HorizonXpert et la marketplace EQUIPMALL.',descEn:'Cross-featured on HorizonXpert and EQUIPMALL marketplace.'},
  {id:'multichannel',nameFr:'Campagne Multicanal Complète',nameEn:'Full Multichannel Campaign',priceXof:195000,reach:'45 000+ contacts',descFr:'Portail + WhatsApp Business + E-mail Resend + Réseaux sociaux.',descEn:'Portal + WhatsApp Business + Resend Email + Social networks.'},
];

export default function AdsPage(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [selected,setSelected]=useState('video');
  const [weeks,setWeeks]=useState(2);
  const [withSocialBoost,setWithSocialBoost]=useState(true);

  const chosen=useMemo(()=>FORMATS.find(f=>f.id===selected)||FORMATS[0],[selected]);
  const totalXof=useMemo(()=>{
    const base=chosen.priceXof*weeks;
    return withSocialBoost?base+35000:base;
  },[chosen,weeks,withSocialBoost]);
  const totalEur=Math.round(totalXof/655.957);

  const reserveTopic=encodeURIComponent(
    `Régie Publicitaire — ${chosen.nameFr} (${weeks} sem., ${totalXof.toLocaleString('fr-FR')} FCFA)`
  );

  return (
    <div className="hx-ads-page">
      <section className="hx-public-services-hero">
        <div className="container">
          <span className="eyebrow"><span className="orange-line"/>{fr?'HORIZONXPERT · RÉGIE PUBLICITAIRE':'HORIZONXPERT · AD NETWORK'}</span>
          <h1>{fr?'Monétisez votre visibilité sur tout l’écosystème.':'Advertise across the entire digital ecosystem.'}</h1>
          <p>{fr?'Diffusez vos photos, vidéos et offres commerciales sur HorizonXpert, EQUIPMALL et nos canaux de diffusion ciblés.':'Showcase your photos, videos and commercial offers across HorizonXpert, EQUIPMALL and our targeted channels.'}</p>
          <div className="hx-public-services-hero-actions">
            <Link className="button" to={`/requests?topic=${reserveTopic}`}>
              <Megaphone size={17}/>{fr?'Réserver un espace':'Book ad space'}<ArrowUpRight size={17}/>
            </Link>
            <a className="button" style={{background:"#fff",color:"#0f172a",border:"1px solid rgba(15,23,42,.24)"}} href="#simulateur-pub">{fr?'Simuler un budget':'Estimate budget'}</a>
          </div>
        </div>
      </section>

      <PublicAdShowcase/>

      <section className="section" id="simulateur-pub">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow"><span className="orange-line"/>{fr?'FORMATS & TARIFS':'FORMATS & PRICING'}</span>
            <h2>{fr?'Choisissez votre format et simulez votre campagne.':'Choose your format and estimate your campaign.'}</h2>
          </div>

          <div className="hx-ad-formats-rail">
            {FORMATS.map(f=>(
              <article key={f.id} className={`hx-ad-format-card${selected===f.id?' is-selected':''}`} onClick={()=>setSelected(f.id)}>
                <div className="hx-ad-format-top">
                  <PlayCircle size={20}/>
                  <span>{f.reach}</span>
                </div>
                <h3>{fr?f.nameFr:f.nameEn}</h3>
                <p>{fr?f.descFr:f.descEn}</p>
                <strong>{f.priceXof.toLocaleString('fr-FR')} FCFA / sem.</strong>
              </article>
            ))}
          </div>

          <div className="hx-ad-calc">
            <div>
              <h3><BarChart3 size={18}/>{fr?'Simulateur de campagne publicitaire':'Campaign budget estimator'}</h3>
              <label>
                <span>{fr?'Durée de diffusion :':'Campaign duration:'} <strong>{weeks} {fr?'semaine(s)':'week(s)'}</strong></span>
                <input type="range" min={1} max={12} value={weeks} onChange={e=>setWeeks(Number(e.target.value))}/>
              </label>
              <label className="hx-ad-check">
                <input type="checkbox" checked={withSocialBoost} onChange={e=>setWithSocialBoost(e.target.checked)}/>
                <span><Sparkles size={15}/>{fr?'Ajouter le relais multicanal WhatsApp + Réseaux (+35 000 FCFA)':'Add WhatsApp + Social boost (+35,000 XOF)'}</span>
              </label>
            </div>
            <div className="hx-ad-calc-total">
              <span>{fr?'Budget estimé':'Estimated budget'}</span>
              <strong>{totalXof.toLocaleString('fr-FR')} FCFA</strong>
              <small>≈ {totalEur} €</small>
              <Link className="button" to={`/requests?topic=${reserveTopic}`}>
                <CheckCircle2 size={16}/>{fr?'Valider & réserver':'Confirm & book'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
