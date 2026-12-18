import PublicAdShowcase from '../components/PublicAdShowcase';
import {useEffect} from 'react';
import {ArrowUpRight,Factory,Globe2,Lightbulb,Network,ShieldCheck,ShoppingCart,Sprout,Truck} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {divisions} from '../lib/content';
import EcosystemCards from '../components/EcosystemCards';
import '../ecosystem-directory.css';

const poleDetails = {
  fr: [
    ['Commerce & marchés','Négoce, sourcing, approvisionnement, import-export et distribution.'],
    ['Industrie & infrastructures','Équipements, machines, matériaux, énergie, installation et maintenance.'],
    ['Agriculture & économie verte','Production, élevage, transformation et chaînes de valeur agricoles.'],
    ['Ingénierie & numérique','Conseil, ingénierie, services professionnels et solutions numériques.'],
    ['Développement territorial & financement','Projets territoriaux, inclusion, études et financement responsable.'],
    ['Distribution & réseaux commerciaux','Représentation, agences, franchises et réseaux de distribution.'],
  ],
  en: [
    ['Trade & markets','Trading, sourcing, procurement, import-export and distribution.'],
    ['Industry & infrastructure','Equipment, machinery, materials, energy, installation and maintenance.'],
    ['Agriculture & green economy','Production, livestock, processing and agricultural value chains.'],
    ['Engineering & digital','Consulting, engineering, professional services and digital solutions.'],
    ['Territorial development & finance','Territorial projects, inclusion, studies and responsible project finance.'],
    ['Distribution & commercial networks','Representation, agencies, franchises and distribution networks.'],
  ],
};

const poleIcons = [ShoppingCart,Factory,Sprout,Lightbulb,Globe2,Truck];

export default function EcosystemHubPage() {
  const {locale} = useLanguage();
  const fr = locale === 'fr';
  const language = fr ? 'fr' : 'en';
  const copy = {
    fr: {
      eyebrow:'HORIZONXPERT / ÉCOSYSTÈMES NUMÉRIQUES',
      title:'Un groupe multisectoriel. Plusieurs plateformes. Une architecture connectée.',
      intro:'HORIZONXPERT développe des activités de commerce et de services multisectoriels et prépare un portefeuille de plateformes numériques indépendantes. Ce portail central permet de découvrir leurs périmètres, leurs statuts et leurs points d’entrée.',
      registered:'Enregistrée au Togo',
      poles:'Pôles stratégiques',
      portfolio:'Entités référencées',
      directory:'ÉCOSYSTÈMES & PROJETS',
      directoryTitle:'Explorer les plateformes et initiatives',
      directoryText:'Chaque entité conserve son identité, son administration, son infrastructure et sa gestion financière. Les statuts affichés décrivent le niveau de préparation connu, pas une disponibilité commerciale générale.',
      business:'ACTIVITÉS MULTISECTORIELLES',
      businessTitle:'Les six pôles de commerce et de services',
      businessText:'Les pôles structurent les activités et les capacités visées par l’entreprise. Leur déploiement s’effectuera progressivement selon les ressources, les autorisations et les partenariats disponibles.',
      explore:'Explorer le pôle',
      architecture:'ARCHITECTURE DU PORTEFEUILLE',
      architectureTitle:'Un portail central. Des plateformes autonomes. Des activités multisectorielles.',
      architectureText:'Le portail HORIZONXPERT présente l’entreprise et facilite la découverte de ses activités. EQUIPMALL et NENYO restent des initiatives distinctes, avec leurs propres périmètres, infrastructures, administrations et finances.',
      architectureCards:[['Portail central','Identité institutionnelle, activités commerciales, offres de services et relations avec les partenaires.'],['Écosystèmes indépendants','Plateformes et projets disposant de leur propre identité, de leur gouvernance et de leur trajectoire.'],['Opérations multisectorielles','Commerce, sourcing, distribution, services professionnels et projets déployés par étapes.']],
      governance:'PRINCIPE D’ARCHITECTURE',
      governanceTitle:'Des services communs, des écosystèmes autonomes.',
      governanceText:'Les services centraux peuvent faciliter la découverte, l’identité fédérée et les intégrations autorisées. EQUIPMALL et NENYO gardent leurs propres administrations, données, infrastructures et finances. Aucune connexion ou mutualisation n’est considérée comme opérationnelle avant sa validation technique et contractuelle.',
      investor:'FINANCEMENT & PARTENARIATS',
      investorTitle:'Construire les prochaines étapes avec des partenaires qualifiés.',
      investorText:'HORIZONXPERT prépare son lancement progressif et recherche des échanges avec investisseurs, bailleurs, institutions, fournisseurs et partenaires techniques. Les dossiers et besoins seront présentés avec leurs hypothèses et leur niveau de validation.',
      investorCta:'Echanger sur un partenariat',
    },
    en: {
      eyebrow:'HORIZONXPERT / DIGITAL ECOSYSTEMS',
      title:'One multisector business. Multiple platforms. A connected architecture.',
      intro:'HORIZONXPERT develops multisector commerce and services activities while structuring a portfolio of independent digital platforms. This central portal helps visitors explore their scope, status and entry points.',
      registered:'Registered in Togo',
      poles:'Strategic divisions',
      portfolio:'Listed entities',
      directory:'ECOSYSTEMS & PROJECTS',
      directoryTitle:'Explore platforms and ventures',
      directoryText:'Each entity retains its own identity, administration, infrastructure and financial management. Displayed statuses describe known preparation stages, not general commercial availability.',
      business:'MULTISECTOR ACTIVITIES',
      businessTitle:'Six commerce and services divisions',
      businessText:'The divisions structure the company’s intended activities and capabilities. Deployment will be phased according to available resources, authorizations and partnerships.',
      explore:'Explore division',
      architecture:'PORTFOLIO ARCHITECTURE',
      architectureTitle:'One central portal. Independent platforms. Multisector operations.',
      architectureText:'The HORIZONXPERT portal presents the company and helps visitors discover its activities. EQUIPMALL and NENYO remain distinct initiatives, each with its own scope, infrastructure, administration and finances.',
      architectureCards:[['Central portal','Institutional identity, commercial activities, service offerings and partner relations.'],['Independent ecosystems','Platforms and projects with their own identity, governance and development path.'],['Multisector operations','Trade, sourcing, distribution, professional services and phased project delivery.']],
      governance:'ARCHITECTURE PRINCIPLE',
      governanceTitle:'Shared services. Independent ecosystems.',
      governanceText:'Central services may support discovery, federated identity and authorized integrations. EQUIPMALL and NENYO retain their own administrations, data, infrastructure and finances. No connection or shared service is presented as operational before technical and contractual validation.',
      investor:'FUNDING & PARTNERSHIPS',
      investorTitle:'Build the next stages with qualified partners.',
      investorText:'HORIZONXPERT is preparing a phased launch and welcomes discussions with investors, funders, institutions, suppliers and technical partners. Dossiers and requirements will be presented with their assumptions and validation status.',
      investorCta:'Discuss a partnership',
    }
  }[language];

  useEffect(()=>{
    document.title = `${fr?'Écosystèmes numériques':'Digital ecosystems'} — HORIZONXPERT`;
  },[fr]);

  return (
    <div className="hx-ecosystem-hub-page">
      <section className="hx-ecosystem-hub-hero">
        <div className="container">
          <div className="hx-ecosystem-hub-kicker"><span/>{copy.eyebrow}</div>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          <div className="hx-ecosystem-hub-metrics">
            <span><strong>2025</strong>{copy.registered}</span>
            <span><strong>06</strong>{copy.poles}</span>
            <span><strong>03</strong>{copy.portfolio}</span>
          </div>
        </div>
      </section>
      <PublicAdShowcase mode="banner"/>

      <section className="hx-ecosystem-hub-section">
        <div className="container">
          <div className="hx-ecosystem-hub-heading">
            <div><span className="hx-ecosystem-hub-label">{copy.directory}</span><h2>{copy.directoryTitle}</h2></div>
            <p>{copy.directoryText}</p>
          </div>
          <EcosystemCards/>
        </div>
      </section>

      <section className="hx-ecosystem-hub-section hx-ecosystem-poles-section">
        <div className="container">
          <div className="hx-ecosystem-hub-heading">
            <div><span className="hx-ecosystem-hub-label">{copy.business}</span><h2>{copy.businessTitle}</h2></div>
            <p>{copy.businessText}</p>
          </div>
          <div className="hx-ecosystem-poles-grid">
            {divisions.map((division,index)=>{
              const Icon = poleIcons[index];
              return <Link to={`/divisions/${division.slug}`} className="hx-ecosystem-pole-card" key={division.slug}>
                <span className="hx-ecosystem-pole-icon"><Icon size={21}/></span>
                <span className="hx-ecosystem-pole-number">0{index+1}</span>
                <h3>{poleDetails[language][index][0]}</h3>
                <p>{poleDetails[language][index][1]}</p>
                <span className="hx-ecosystem-pole-link">{copy.explore}<ArrowUpRight size={15}/></span>
              </Link>;
            })}
          </div>
        </div>
      </section>

      <section className="hx-ecosystem-architecture">
        <div className="container">
          <div className="hx-ecosystem-hub-heading"><div><span className="hx-ecosystem-hub-label">{copy.architecture}</span><h2>{copy.architectureTitle}</h2></div><p>{copy.architectureText}</p></div>
          <div className="hx-ecosystem-architecture-grid">{copy.architectureCards.map((card,index)=><article key={card[0]}><span>0{index+1}</span><h3>{card[0]}</h3><p>{card[1]}</p></article>)}</div>
        </div>
      </section>

      <section className="hx-ecosystem-hub-section">
        <div className="container hx-ecosystem-principles-grid">
          <article className="hx-ecosystem-principle-card">
            <span><ShieldCheck size={23}/></span><small>{copy.governance}</small><h2>{copy.governanceTitle}</h2><p>{copy.governanceText}</p>
          </article>
          <article className="hx-ecosystem-investor-card">
            <span>{copy.investor}</span><h2>{copy.investorTitle}</h2><p>{copy.investorText}</p><Link to="/contact?topic=Partenariat%20et%20financement">{copy.investorCta}<ArrowUpRight size={17}/></Link>
          </article>
        </div>
      </section>
    </div>
  );
}
