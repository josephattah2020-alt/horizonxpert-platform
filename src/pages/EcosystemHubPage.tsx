import PublicAdShowcase from '../components/PublicAdShowcase';
import { useEffect } from 'react';
import { ArrowUpRight, Factory, Globe2, Lightbulb, Network, ShieldCheck, ShoppingCart, Sprout, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/Language';
import { divisions } from '../lib/content';
import { getV4Copy, pick4 } from '../lib/v4I18n';
import EcosystemCards from '../components/EcosystemCards';
import { EcosystemArchitectureDiagram } from '../components/HxVisualShowcase';
import '../ecosystem-directory.css';

const poleIcons = [ShoppingCart, Factory, Sprout, Lightbulb, Globe2, Truck];

export default function EcosystemHubPage() {
  const { locale } = useLanguage();
  const v4 = getV4Copy(locale);

  const copy = pick4(locale, {
    fr: {
      docTitle: 'Écosystèmes numériques — HORIZONXPERT',
      eyebrow: 'HORIZONXPERT / ÉCOSYSTÈMES NUMÉRIQUES',
      title: 'Une entreprise multisectorielle. Des plateformes indépendantes. Une architecture claire.',
      intro: 'HORIZONXPERT développe des activités de commerce et de services multisectoriels et structure des projets numériques indépendants. Ce portail central permet de découvrir leurs périmètres, leurs statuts réels et leurs points d’entrée.',
      registered: 'Enregistrée au Togo',
      poles: 'Pôles d’activité',
      portfolio: 'Entités référencées',
      directory: 'ÉCOSYSTÈMES & PROJETS',
      directoryTitle: 'Explorer les plateformes et initiatives',
      directoryText: 'Chaque entité conserve son identité, son administration, son infrastructure et sa gestion financière. Les statuts affichés décrivent le niveau réel de maturité.',
      business: 'ACTIVITÉS MULTISECTORIELLES',
      businessTitle: 'Les six pôles de commerce et de services',
      businessText: 'Les pôles structurent les activités et les capacités de l’entreprise. Leur déploiement s’effectue progressivement selon les ressources, les autorisations et les partenariats.',
      architecture: 'ARCHITECTURE DU PORTEFEUILLE',
      architectureTitle: 'Un portail central. Des plateformes autonomes. Des activités multisectorielles.',
      architectureText: 'Le portail HORIZONXPERT présente l’entreprise et facilite la découverte de ses activités. EQUIPMALL et NENYO restent des initiatives distinctes avec leurs propres périmètres et gouvernances.',
      architectureCards: [
        ['Portail central', 'Identité institutionnelle, activités commerciales, offres de services et relations avec les partenaires.'],
        ['Écosystèmes indépendants', 'Plateformes et projets disposant de leur propre identité, gouvernance et trajectoire.'],
        ['Opérations multisectorielles', 'Commerce, sourcing, distribution, services professionnels et projets déployés par étapes.'],
      ],
      governance: 'PRINCIPE D’ARCHITECTURE',
      governanceTitle: 'Des services communs, des écosystèmes autonomes.',
      governanceText: 'Les services centraux peuvent faciliter la découverte et les intégrations autorisées. EQUIPMALL et NENYO gardent leurs propres administrations, données, infrastructures et finances.',
      investor: 'FINANCEMENT & PARTENARIATS',
      investorTitle: 'Construire les prochaines étapes avec des partenaires qualifiés.',
      investorText: 'HORIZONXPERT échange avec des investisseurs, bailleurs, institutions, fournisseurs et partenaires techniques sur la base de dossiers transparents.',
      investorCta: 'Échanger sur un partenariat',
    },
    en: {
      docTitle: 'Digital Ecosystems — HORIZONXPERT',
      eyebrow: 'HORIZONXPERT / DIGITAL ECOSYSTEMS',
      title: 'One multisector enterprise. Independent platforms. A clear architecture.',
      intro: 'HORIZONXPERT develops multisector commerce and services activities while structuring independent digital projects. This central portal helps visitors explore their scope, real status and entry points.',
      registered: 'Registered in Togo',
      poles: 'Business pillars',
      portfolio: 'Listed entities',
      directory: 'ECOSYSTEMS & PROJECTS',
      directoryTitle: 'Explore platforms and initiatives',
      directoryText: 'Each entity retains its own identity, administration, infrastructure and financial management. Displayed statuses describe real maturity stages.',
      business: 'MULTISECTOR ACTIVITIES',
      businessTitle: 'Six commerce and services pillars',
      businessText: 'The pillars structure the company’s activities and capabilities. Deployment is phased according to resources, authorizations and partnerships.',
      architecture: 'PORTFOLIO ARCHITECTURE',
      architectureTitle: 'One central portal. Autonomous platforms. Multisector operations.',
      architectureText: 'The HORIZONXPERT portal presents the company and helps visitors discover its activities. EQUIPMALL and NENYO remain distinct initiatives with their own scope and governance.',
      architectureCards: [
        ['Central portal', 'Institutional identity, commercial activities, service offerings and partner relations.'],
        ['Independent ecosystems', 'Platforms and projects with their own identity, governance and roadmap.'],
        ['Multisector operations', 'Trade, sourcing, distribution, professional services and phased project delivery.'],
      ],
      governance: 'ARCHITECTURE PRINCIPLE',
      governanceTitle: 'Shared services. Autonomous ecosystems.',
      governanceText: 'Central services may support discovery and authorized integrations. EQUIPMALL and NENYO retain their own administrations, data, infrastructure and finances.',
      investor: 'FUNDING & PARTNERSHIPS',
      investorTitle: 'Build the next stages with qualified partners.',
      investorText: 'HORIZONXPERT welcomes discussions with investors, donors, institutions, suppliers and technical partners based on transparent dossiers.',
      investorCta: 'Discuss a partnership',
    },
    es: {
      docTitle: 'Ecosistemas digitales — HORIZONXPERT',
      eyebrow: 'HORIZONXPERT / ECOSISTEMAS DIGITALES',
      title: 'Una empresa multisectorial. Plataformas independientes. Una arquitectura clara.',
      intro: 'HORIZONXPERT desarrolla actividades de comercio y servicios multisectoriales y estructura proyectos digitales independientes. Este portal central permite descubrir su alcance, madurez real y puntos de entrada.',
      registered: 'Registrada en Togo',
      poles: 'Polos de actividad',
      portfolio: 'Entidades referenciadas',
      directory: 'ECOSISTEMAS Y PROYECTOS',
      directoryTitle: 'Explorar plataformas e iniciativas',
      directoryText: 'Cada entidad conserva su identidad, administración, infraestructura y gestión financiera. Los estados mostrados describen el nivel real de madurez.',
      business: 'ACTIVIDADES MULTISECTORIALES',
      businessTitle: 'Los seis polos de comercio y servicios',
      businessText: 'Los polos estructuran las actividades y capacidades de la empresa. Su despliegue se realiza de forma progresiva según recursos, autorizaciones y alianzas.',
      architecture: 'ARQUITECTURA DE LA CARTERA',
      architectureTitle: 'Un portal central. Plataformas autónomas. Operaciones multisectoriales.',
      architectureText: 'El portal HORIZONXPERT presenta la empresa y facilita el descubrimiento de sus actividades. EQUIPMALL y NENYO siguen siendo iniciativas distintas con su propio alcance y gobernanza.',
      architectureCards: [
        ['Portal central', 'Identidad institucional, actividades comerciales, ofertas de servicios y relaciones con socios.'],
        ['Ecosistemas independientes', 'Plataformas y proyectos con identidad, gobernanza y hoja de ruta propias.'],
        ['Operaciones multisectoriales', 'Comercio, sourcing, distribución, servicios profesionales y proyectos por etapas.'],
      ],
      governance: 'PRINCIPIO DE ARQUITECTURA',
      governanceTitle: 'Servicios comunes, ecosistemas autónomos.',
      governanceText: 'Los servicios centrales pueden facilitar el descubrimiento e integraciones autorizadas. EQUIPMALL y NENYO conservan sus propias administraciones, datos, infraestructuras y finanzas.',
      investor: 'FINANCIACIÓN Y ALIANZAS',
      investorTitle: 'Construir las próximas etapas con socios calificados.',
      investorText: 'HORIZONXPERT mantiene intercambios con inversores, donantes, instituciones, proveedores y socios técnicos sobre la base de expedientes transparentes.',
      investorCta: 'Conversar sobre una alianza',
    },
    pt: {
      docTitle: 'Ecossistemas digitais — HORIZONXPERT',
      eyebrow: 'HORIZONXPERT / ECOSSISTEMAS DIGITAIS',
      title: 'Uma empresa multissetorial. Plataformas independentes. Uma arquitetura clara.',
      intro: 'A HORIZONXPERT desenvolve atividades de comércio e serviços multissetoriais e estrutura projetos digitais independentes. Este portal central permite descobrir o seu âmbito, maturidade real e pontos de entrada.',
      registered: 'Registada no Togo',
      poles: 'Polos de atividade',
      portfolio: 'Entidades referenciadas',
      directory: 'ECOSSISTEMAS E PROJETOS',
      directoryTitle: 'Explorar plataformas e iniciativas',
      directoryText: 'Cada entidade mantém a sua identidade, administração, infraestrutura e gestão financeira. Os estados apresentados descrevem o nível real de maturidade.',
      business: 'ATIVIDADES MULTISSETORIAIS',
      businessTitle: 'Os seis polos de comércio e serviços',
      businessText: 'Os polos estruturam as atividades e capacidades da empresa. A sua implementação é progressiva consoante recursos, autorizações e parcerias.',
      architecture: 'ARQUITETURA DO PORTFÓLIO',
      architectureTitle: 'Um portal central. Plataformas autónomas. Operações multissetoriais.',
      architectureText: 'O portal HORIZONXPERT apresenta a empresa e facilita a descoberta das suas atividades. A EQUIPMALL e o NENYO permanecem iniciativas distintas com âmbito e governação próprios.',
      architectureCards: [
        ['Portal central', 'Identidade institucional, atividades comerciais, ofertas de serviços e relações com parceiros.'],
        ['Ecossistemas independentes', 'Plataformas e projetos com identidade, governação e roteiro próprios.'],
        ['Operações multissetoriais', 'Comércio, sourcing, distribuição, serviços profissionais e projetos por fases.'],
      ],
      governance: 'PRINCÍPIO DE ARQUITETURA',
      governanceTitle: 'Serviços comuns, ecossistemas autónomos.',
      governanceText: 'Os serviços centrais podem facilitar a descoberta e integrações autorizadas. A EQUIPMALL e o NENYO mantêm administrações, dados, infraestruturas e finanças próprias.',
      investor: 'FINANCIAMENTO E PARCERIAS',
      investorTitle: 'Construir as próximas etapas com parceiros qualificados.',
      investorText: 'A HORIZONXPERT dialoga com investidores, doadores, instituições, fornecedores e parceiros técnicos com base em dossiês transparentes.',
      investorCta: 'Conversar sobre uma parceria',
    },
  });

  useEffect(() => {
    document.title = copy.docTitle;
  }, [copy.docTitle]);

  return (
    <div className="hx-ecosystem-hub-page">
      <section className="hx-ecosystem-hub-hero">
        <div className="container">
          <div className="hx-ecosystem-hub-kicker">
            <span />
            {copy.eyebrow}
          </div>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          <div className="hx-ecosystem-hub-metrics">
            <span>
              <strong>2025</strong>
              {copy.registered}
            </span>
            <span>
              <strong>06</strong>
              {copy.poles}
            </span>
            <span>
              <strong>03</strong>
              {copy.portfolio}
            </span>
          </div>
        </div>
      </section>
      <PublicAdShowcase mode="banner" />

      <section className="hx-ecosystem-hub-section">
        <div className="container">
          <div className="hx-ecosystem-hub-heading">
            <div>
              <span className="hx-ecosystem-hub-label">{copy.directory}</span>
              <h2>{copy.directoryTitle}</h2>
            </div>
            <p>{copy.directoryText}</p>
          </div>
          <EcosystemCards />
        </div>
      </section>
      <EcosystemArchitectureDiagram />

      <section className="hx-ecosystem-hub-section hx-ecosystem-poles-section">
        <div className="container">
          <div className="hx-ecosystem-hub-heading">
            <div>
              <span className="hx-ecosystem-hub-label">{copy.business}</span>
              <h2>{copy.businessTitle}</h2>
            </div>
            <p>{copy.businessText}</p>
          </div>
          <div className="hx-ecosystem-poles-grid">
            {v4.sixPillars.map((pillar, index) => {
              const Icon = poleIcons[index] || ShoppingCart;
              const slug = divisions[index]?.slug || pillar.slug;
              return (
                <Link to={'/divisions/' + slug} className="hx-ecosystem-pole-card" key={pillar.slug}>
                  <span className="hx-ecosystem-pole-index">{pillar.code}</span>
                  <Icon size={22} />
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                  <span className="hx-ecosystem-pole-link">
                    {v4.explorePillar}
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="hx-ecosystem-hub-section">
        <div className="container">
          <div className="hx-ecosystem-hub-heading">
            <div>
              <span className="hx-ecosystem-hub-label">{copy.architecture}</span>
              <h2>{copy.architectureTitle}</h2>
            </div>
            <p>{copy.architectureText}</p>
          </div>
          <div className="hx-ecosystem-arch-grid">
            {copy.architectureCards.map(([title, text], idx) => (
              <article className="hx-ecosystem-arch-card" key={title}>
                <span>0{idx + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="hx-ecosystem-governance-box">
            <div>
              <span className="hx-ecosystem-hub-label">
                <ShieldCheck size={14} /> {copy.governance}
              </span>
              <h3>{copy.governanceTitle}</h3>
              <p>{copy.governanceText}</p>
            </div>
            <div>
              <span className="hx-ecosystem-hub-label">
                <Network size={14} /> {copy.investor}
              </span>
              <h3>{copy.investorTitle}</h3>
              <p>{copy.investorText}</p>
              <Link to="/partners" className="button">
                {copy.investorCta} <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
