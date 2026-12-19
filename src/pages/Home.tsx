import {Link} from 'react-router-dom';
import {ArrowUpRight,ArrowDown,ArrowRight,Network,ShoppingCart,Factory,Sprout,Lightbulb,Building2,Truck,HandCoins,Handshake,UsersRound} from 'lucide-react';
import {useLanguage} from '../lib/Language';
import {divisions,imageUrl} from '../lib/content';
import PublicSearchForm from '../components/PublicSearchForm';
import EcosystemCards from '../components/EcosystemCards';
import PublicSpotlightCarousel from '../components/PublicSpotlightCarousel';
import {PublicServicesPreview} from '../components/PublicServices';
import PublicAdShowcase from '../components/PublicAdShowcase';
import EcosystemAnalytics from '../components/EcosystemAnalytics';
import ActivitiesShowcase from '../components/ActivitiesShowcase';
import MivavoSection from '../components/MivavoSection';
import {PublicAnnouncements,PublicCampaignStrip,PublicPartnerStrip} from '../components/PublicContentStreams';

const icons=[ShoppingCart,Factory,Sprout,Lightbulb,Building2,Truck];

export function DivisionCards() {
  const {t} = useLanguage();
  return (
    <div className="division-grid">
      {divisions.map((division,index)=>{
        const Icon=icons[index];
        return (
          <Link to={'/divisions/'+division.slug} className="division-card" key={division.slug}>
            <div className="division-image">
              <img src={imageUrl(division.image,640)} alt="" loading="lazy"/>
              <span className="division-number">0{index+1}</span>
              <span className="image-arrow"><ArrowUpRight size={19}/></span>
            </div>
            <div className="division-body">
              <Icon size={22}/>
              <h3>{t.divisionNames[index]}</h3>
              <p>{t.divisionDescriptions[index]}</p>
              <span className="text-link">{t.learn}<ArrowUpRight size={15}/></span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

const homeCopy = {
  fr: {
    hero:['Architecture d’écosystèmes.','Ingénierie & IA appliquée.','Croissance multisectorielle.'],
    heroAlt:'Port maritime, conteneurs et logistique internationale',
    intro:'Entreprise de commerce et de services multisectoriels enregistrée au Togo en 2025, HORIZONXPERT prépare le déploiement progressif de ses activités dans le négoce, la distribution, la représentation commerciale, l’approvisionnement et les services professionnels.',
    badge:'Entreprise enregistrée au Togo en 2025 · Phase de structuration',
    discover:'Explorer les écosystèmes',explore:'Découvrir nos activités',scroll:'EXPLORER HORIZONXPERT',
    pillars:['Commerce & marchés','Services multisectoriels','Plateformes numériques'],
    ecosystemLabel:'UN PORTAIL CENTRAL · PLUSIEURS ÉCOSYSTÈMES',
    ecosystemTitle:'Un portail unique synchronisant nos plateformes et pôles stratégiques.',
    ecosystemText:'Un point d’entrée pour comprendre les activités de HORIZONXPERT et découvrir ses écosystèmes indépendants, leurs périmètres et leur niveau de préparation.',
    ecosystemLink:'Explorer tous les écosystèmes',
    divisionLabel:'NOS SIX PÔLES D’ACTIVITÉ',
    divisionTitle:'Six pôles intégrés : négoce, industrie, agro-industrie, IA, finance et distribution.',
    divisionText:'Une entreprise multisectorielle structurée autour de six domaines complémentaires. Les activités seront ouvertes progressivement selon les ressources, les autorisations et les partenariats nécessaires.',
    allDivisions:'Explorer les six pôles',
    servicesTitle:'Des offres commerciales et des services pensés pour les marchés.',
    servicesText:'Découvrez les domaines d’intervention de HORIZONXPERT et présentez vos besoins pour une étude personnalisée.',
    servicesCta:'Explorer les offres et services',
    partnerLabel:'PARTENARIATS À MOBILISER',
    partnerTitle:'Co-investir, annoncer et déployer à l’échelle internationale.',
    partnerText:'HORIZONXPERT recherche des échanges structurés avec des investisseurs, institutions, fournisseurs, partenaires techniques et industriels afin de préparer ses activités et ses projets.',
    partnerCards:[
      ['Investisseurs & financeurs','Étudier les dossiers, les besoins documentés et les scénarios de financement.'],
      ['Partenaires techniques','Contribuer aux études, à l’ingénierie, à l’expertise et à l’assistance spécialisée.'],
      ['Fournisseurs & industriels','Explorer les capacités d’approvisionnement, de production, d’installation et de maintenance.'],
      ['Institutions & coopération','Identifier les programmes d’appui et les collaborations économiques et territoriales.']
    ],
    partnerNote:'La présence dans cette rubrique indique une catégorie de partenariat recherchée, et non un partenariat déjà conclu.',
    partnerCta:'Proposer un partenariat',
    visionLabel:'NOTRE APPROCHE',
    visionTitle:'Connecter capitaux, technologies et marchés à forte croissance.',
    visionText:'Notre ambition est de développer des activités commerciales et des services utiles, soutenus par des opérations maîtrisées et des plateformes numériques capables d’évoluer avec les besoins des marchés.',
    visionCta:'En savoir plus sur HORIZONXPERT'
  },
  en: {
    hero:['Multisector commerce.','Integrated services.','Connected ecosystems.'],
    heroAlt:'Maritime port, shipping containers and international logistics',
    intro:'A multisector commerce and services business registered in Togo in 2025, HORIZONXPERT is preparing the phased rollout of trading, distribution, commercial representation, procurement and professional services activities.',
    badge:'Business registered in Togo in 2025 · Structuring phase',
    discover:'Explore ecosystems',explore:'Discover our activities',scroll:'EXPLORE HORIZONXPERT',
    pillars:['Trade & markets','Multisector services','Digital platforms'],
    ecosystemLabel:'ONE CENTRAL PORTAL · MULTIPLE ECOSYSTEMS',
    ecosystemTitle:'Discover the group’s platforms and ventures.',
    ecosystemText:'A central entry point to understand HORIZONXPERT’s business activities and discover its independent ecosystems, scope and preparation status.',
    ecosystemLink:'Explore all ecosystems',
    divisionLabel:'OUR SIX BUSINESS DIVISIONS',
    divisionTitle:'Trade, industry, agriculture, engineering and services.',
    divisionText:'A multisector business structured around six complementary domains. Activities will open progressively according to the resources, authorizations and partnerships required.',
    allDivisions:'Explore all six divisions',
    servicesTitle:'Commercial offerings and services designed for real market needs.',
    servicesText:'Explore HORIZONXPERT areas of work and submit your requirements for individual assessment.',
    servicesCta:'Explore services and offerings',
    partnerLabel:'PARTNERSHIPS TO MOBILIZE',
    partnerTitle:'Prepare the launch with strong partners.',
    partnerText:'HORIZONXPERT is seeking structured discussions with investors, institutions, suppliers, technical and industrial partners to prepare its activities and projects.',
    partnerCards:[
      ['Investors & funders','Review project dossiers, documented requirements and financing scenarios.'],
      ['Technical partners','Contribute studies, engineering, expertise and specialist support.'],
      ['Suppliers & industry','Explore procurement, production, installation and maintenance capabilities.'],
      ['Institutions & cooperation','Identify support programmes and economic or territorial collaborations.']
    ],
    partnerNote:'These are partnership categories being sought, not a list of confirmed partners.',
    partnerCta:'Propose a partnership',
    visionLabel:'OUR APPROACH',
    visionTitle:'Connecting markets, expertise and solutions.',
    visionText:'Our ambition is to develop useful commercial activities and services, supported by disciplined operations and digital platforms that can evolve with market needs.',
    visionCta:'Learn more about HORIZONXPERT'
  }
};

export default function Home() {
  const {t,locale} = useLanguage();
  const fr = locale === 'fr';
  const copy = fr ? homeCopy.fr : locale === 'en' ? homeCopy.en : {
    ...homeCopy.en,
    hero:t.hero,heroAlt:t.heroAlt,intro:t.intro,badge:t.badge,discover:t.discover,explore:t.explore,scroll:t.scroll,
    pillars:t.pillars,divisionLabel:t.divisionLabel,divisionTitle:t.divisionTitle,divisionText:t.divisionText,allDivisions:t.allDivisions,
    visionLabel:t.vision,visionTitle:t.visionTitle,visionText:t.visionText,visionCta:t.groupCta
  };
  return (
    <>
      <div className="hx-home-searchbar"><div className="container"><div className="hx-home-pills"><a href="https://equipmall-superapp.phattah6.workers.dev/" target="_blank" rel="noreferrer" className="is-hot">EQUIPMALL ↗</a><Link to="/divisions">{fr?"Secteurs":"Sectors"}</Link><Link to="/solutions">{fr?"Services":"Services"}</Link><Link to="/crowdfunding">Crowdfunding</Link><Link to="/ads">{fr?"Régie Pub":"Ads"}</Link><Link to="/invest">{fr?"Investir":"Invest"}</Link></div></div></div>
      <section className="hero">
        <img className="hero-image" src={imageUrl('photo-1494412519320-aa613dfb7738',2200)} alt={copy.heroAlt} fetchPriority="high"/>
        <div className="hero-overlay"/>
        <div className="container hero-content">
          <div className="eyebrow light"><span className="orange-line"/>{t.eyebrow}</div>
          <h1>{copy.hero[0]}<br/>{copy.hero[1]}<br/><span>{copy.hero[2]}</span></h1>
          <p>{copy.intro}</p>
          <PublicSearchForm variant="hero"/>
          <div className="hero-buttons">
            <Link className="button" to="/ecosystems">{copy.discover}<ArrowUpRight size={18}/></Link>
            <Link className="button button-ghost" to="/divisions">{copy.explore}<ArrowRight size={17}/></Link>
          </div>
          <a className="scroll-cue" href="#divisions"><span><ArrowDown size={15}/></span>{copy.scroll}</a>
        </div>
        <div className="hero-note"><span className="phase-marker"/><strong>{copy.badge}</strong><span className="coordinates">LOMÉ • TOGO</span></div>
        <div className="hero-side">HORIZONXPERT — {fr?'COMMERCE & SERVICES MULTISECTORIELS':'MULTISECTOR COMMERCE & SERVICES'}</div>
      </section>

      <div className="pillar-bar">
        <div className="container">
          {[ShoppingCart,Handshake,Network].map((Icon,index)=>(
            <div className="pillar" key={index}>
              <Icon size={22}/><span>{copy.pillars[index]}</span>{index===0&&<span className="pillar-plus">+</span>}
            </div>
          ))}
        </div>
      </div>

      <PublicSpotlightCarousel/>
      <PublicCampaignStrip/>

      <PublicAdShowcase mode="banner"/>
      <section className="hx-ecosystem-preview">
        <div className="container">
          <div className="hx-ecosystem-preview-head">
            <div>
              <span className="eyebrow"><span className="orange-line"/>{copy.ecosystemLabel}</span>
              <h2>{copy.ecosystemTitle}</h2>
              <p>{copy.ecosystemText}</p>
            </div>
            <Link className="hx-ecosystem-preview-link" to="/ecosystems">{copy.ecosystemLink}<ArrowUpRight size={16}/></Link>
          </div>
          <EcosystemCards compact/>
        </div>
      </section>

      <section className="section divisions" id="divisions">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="orange-line"/>{copy.divisionLabel}</span>
              <h2>{copy.divisionTitle}</h2>
              <p>{copy.divisionText}</p>
            </div>
            <Link className="underlined-link" to="/divisions">{copy.allDivisions}<ArrowUpRight size={17}/></Link>
          </div>
          <DivisionCards/>

        </div>
      </section>

      <PublicServicesPreview/>
      <ActivitiesShowcase/>
      <EcosystemAnalytics/>
      <PublicAdShowcase/>
      <MivavoSection/>
      <PublicAnnouncements/>
      <PublicPartnerStrip/>

      <section className="hx-partnership-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="orange-line"/>{copy.partnerLabel}</span>
              <h2>{copy.partnerTitle}</h2>
              <p>{copy.partnerText}</p>
            </div>
          </div>
          <div className="hx-partnership-grid">
            {[
              {icon:HandCoins,index:0},
              {icon:Handshake,index:1},
              {icon:Factory,index:2},
              {icon:UsersRound,index:3}
            ].map(({icon:Icon,index})=><article key={index}><span className="hx-partnership-icon"><Icon size={22}/></span><h3>{copy.partnerCards[index][0]}</h3><p>{copy.partnerCards[index][1]}</p></article>)}
          </div>
          <div className="hx-partnership-cta">
            <p>{copy.partnerNote}</p>
            <Link className="button" to="/contact?topic=Partenariat%20strat%C3%A9gique%20et%20financement">{copy.partnerCta}<ArrowUpRight size={17}/></Link>
          </div>
        </div>
      </section>

      <section className="section vision">
        <div className="container vision-grid">
          <div><span className="eyebrow"><span className="orange-line"/>{copy.visionLabel}</span><h2>{copy.visionTitle}</h2></div>
          <div><p>{copy.visionText}</p><Link to="/about" className="underlined-link">{copy.visionCta}<ArrowUpRight size={17}/></Link></div>
        </div>
      </section>
    </>
  );
}
