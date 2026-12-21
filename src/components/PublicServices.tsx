import {useEffect,useState} from 'react';
import {ArrowUpRight,Building2,Factory,Lightbulb,ShoppingCart,Sprout,Truck,Wrench,Boxes} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {readPublicContent,localizePublicContent,type PublicContentItem} from '../lib/publicContent';
import '../public-services.css';

const icons:Record<string,typeof Boxes>={ShoppingCart,Factory,Lightbulb,Sprout,Truck,Wrench,Building2,Boxes};

function ServiceCard({item,locale,compact=false}:{item:PublicContentItem;locale:string;compact?:boolean}){
  const content=localizePublicContent(item,locale);
  const Icon=icons[content.icon]||Boxes;
  const href=content.target_url?.startsWith('/contact')||!content.target_url?`/requests?topic=${encodeURIComponent(content.title.slice(0,160))}`:content.target_url;
  return <article className={`hx-service-card${compact?' is-compact':''}`}>
    <div className="hx-service-card-image"><img src={content.image_url} alt={content.image_alt} loading="lazy"/><span className="hx-service-status">{/^en préparation$/i.test(content.status_label)?'Actif · Sur devis':/^in preparation$/i.test(content.status_label)?'Active · On quote':content.status_label}</span></div>
    <div className="hx-service-card-content">
      <span className="hx-service-card-icon"><Icon size={21}/></span>
      {content.category&&<span className="hx-service-category">{content.category}</span>}
      <h3><Link to={`/content/${encodeURIComponent(item.slug)}`}>{content.title}</Link></h3>
      <p>{content.excerpt}</p>
      {!compact&&<details className="hx-service-details"><summary>{locale==='fr'?'Détails du service':'Service details'}</summary><p>{content.body}</p></details>}
      {href.startsWith('/')?<Link to={href} className="hx-service-card-link">{content.target_label}<ArrowUpRight size={16}/></Link>:<a href={href} className="hx-service-card-link">{content.target_label}<ArrowUpRight size={16}/></a>}
    </div>
  </article>;
}

export function PublicServicesPreview(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [items,setItems]=useState<PublicContentItem[]>([]);
  const [available,setAvailable]=useState<boolean|null>(null);
  useEffect(()=>{let active=true;void readPublicContent('service').then(data=>{if(active){setItems(data.items);setAvailable(data.available);}});return()=>{active=false;};},[]);
  return <section className="hx-services-preview-section">
    <div className="container">
      <div className="hx-services-section-heading">
        <div><span className="eyebrow"><span className="orange-line"/>{fr?'NOS OFFRES ET DOMAINES DE SERVICE':'OUR SERVICES & BUSINESS OFFERINGS'}</span><h2>{fr?'Des réponses concrètes aux besoins des marchés.':'Practical responses to market requirements.'}</h2><p>{fr?'Découvrez les domaines dans lesquels HORIZONXPERT structure des offres commerciales et des services professionnels.':'Explore the areas in which HORIZONXPERT is structuring commercial offerings and professional services.'}</p></div>
        <Link to="/solutions" className="underlined-link">{fr?'Toutes les offres':'All offerings'}<ArrowUpRight size={17}/></Link>
      </div>
      {available===false&&<p role="status">{fr?'Catalogue momentanément indisponible.':'Catalogue temporarily unavailable.'}</p>}
      <div className="hx-services-preview-grid">{items.slice(0,3).map(item=><ServiceCard key={item.slug} item={item} locale={locale} compact/>)}</div>
      <div className="hx-services-availability-note">{fr?'Nos équipes traitent chaque demande sur cahier des charges (Togo, Mali et CEDEAO). Les disponibilités, tarifs et délais sont confirmés au cas par cas ; aucun engagement n’est garanti sans confirmation écrite.':'Our teams process every enquiry against your specifications (Togo, Mali and ECOWAS). Availability, pricing and lead times are confirmed case by case and are not guaranteed without written confirmation.'}</div>
    </div>
  </section>;
}

export default function PublicServicesPage(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [items,setItems]=useState<PublicContentItem[]>([]);
  const [available,setAvailable]=useState<boolean|null>(null);
  useEffect(()=>{let active=true;void readPublicContent('service').then(data=>{if(active){setItems(data.items);setAvailable(data.available);}});return()=>{active=false;};},[]);
  return <div className="hx-public-services-page">
    <section className="hx-public-services-hero"><div className="container">
      <span className="eyebrow"><span className="orange-line"/>{fr?'HORIZONXPERT · OFFRES & SERVICES':'HORIZONXPERT · SERVICES & OFFERINGS'}</span>
      <h1>{fr?'Des solutions commerciales et des services multisectoriels.':'Multisector commercial solutions and professional services.'}</h1>
      <p>{fr?'Du sourcing à la distribution, des équipements aux services techniques, HORIZONXPERT structure des réponses adaptées aux besoins des entreprises, des institutions et des porteurs de projets.':'From sourcing to distribution, from equipment to technical services, HORIZONXPERT is structuring responses for businesses, institutions and project owners.'}</p>
      <div className="hx-public-services-hero-actions"><Link className="button" to="/requests">{fr?'Présenter un besoin':'Submit a requirement'}<ArrowUpRight size={17}/></Link><span>{fr?'Entreprise immatriculée au Togo · Écosystème EQUIPMALL en déploiement':'Registered in Togo · EQUIPMALL ecosystem in rollout'}</span></div>
    </div></section>
    <section className="hx-public-services-catalog"><div className="container">
      <div className="hx-services-section-heading"><div><span className="eyebrow"><span className="orange-line"/>{fr?'CATALOGUE DES OFFRES':'OFFERINGS CATALOGUE'}</span><h2>{fr?'Nos domaines d’intervention':'Our areas of work'}</h2><p>{fr?'Chaque demande est qualifiée selon le cahier des charges, les ressources mobilisables, les autorisations et les partenaires nécessaires.':'Each enquiry is assessed against its specifications, available resources, required approvals and partner capacity.'}</p></div><span className="hx-services-count">{String(items.length).padStart(2,'0')} {fr?'domaines':'areas'}</span></div>
      {items.length?<div className="hx-services-full-grid">{items.map(item=><ServiceCard key={item.slug} item={item} locale={locale}/>)}</div>:<div className="hx-services-empty"><h3>{available===null?(fr?'Chargement…':'Loading…'):available===false?(fr?'Catalogue momentanément indisponible':'Catalogue temporarily unavailable'):(fr?'Catalogue en cours de mise à jour':'Catalogue is being updated')}</h3><p>{fr?'Contactez notre équipe pour présenter votre besoin.':'Contact our team to discuss your requirement.'}</p><Link className="button" to="/contact">{fr?'Nous contacter':'Contact us'}<ArrowUpRight size={17}/></Link></div>}
    </div></section>
    <section className="hx-services-process"><div className="container">
      <div className="hx-services-section-heading"><div><span className="eyebrow"><span className="orange-line"/>{fr?'PARCOURS DE COLLABORATION':'HOW WE WORK'}</span><h2>{fr?'Une démarche structurée, de la demande à la proposition.':'A structured process, from enquiry to proposal.'}</h2></div></div>
      <div className="hx-services-process-grid">
        <article><span>01</span><h3>{fr?'Exprimer le besoin':'Describe the requirement'}</h3><p>{fr?'Transmettez le contexte, les spécifications, les quantités, la destination et les délais souhaités.':'Share the context, specifications, quantities, destination and required timeline.'}</p></article>
        <article><span>02</span><h3>{fr?'Qualifier la demande':'Qualify the enquiry'}</h3><p>{fr?'Nous examinons le périmètre, les contraintes, les ressources et les validations nécessaires.':'We review scope, constraints, resources and required validations.'}</p></article>
        <article><span>03</span><h3>{fr?'Formaliser une proposition':'Prepare a proposal'}</h3><p>{fr?'Une proposition peut être préparée lorsque les conditions techniques, commerciales et contractuelles sont réunies.':'A proposal can be prepared once technical, commercial and contractual conditions are established.'}</p></article>
      </div>
    </div></section>
    <section className="hx-services-final-cta"><div className="container"><div><span>{fr?'VOTRE PROCHAIN PROJET':'YOUR NEXT PROJECT'}</span><h2>{fr?'Parlons de votre besoin.':'Let’s discuss your requirements.'}</h2><p>{fr?'Une demande commerciale, un besoin d’approvisionnement ou une proposition de partenariat ?':'A commercial enquiry, procurement requirement or partnership proposal?'}</p></div><Link className="button" to="/contact">{fr?'Contacter HORIZONXPERT':'Contact HORIZONXPERT'}<ArrowUpRight size={17}/></Link></div></section>
  </div>;
}
