import {supabase} from './supabase';
import {imageUrl} from './content';

export type PublicContentType = 'service'|'banner'|'announcement'|'partner'|'campaign';
export type PublicContentStatus = 'draft'|'published'|'archived';
export type PublicContentItem = {
  id?:string;
  content_type:PublicContentType;
  slug:string;
  title:string;
  excerpt:string;
  body:string;
  image_url:string;
  image_alt:string;
  target_url:string;
  target_label:string;
  status:PublicContentStatus;
  is_featured:boolean;
  sort_order:number;
  translations:Record<string,Record<string,string>>;
  metadata:Record<string,unknown>;
  published_at?:string|null;
  created_at?:string;
  updated_at?:string;
};

const service = (
  slug:string,title:string,excerpt:string,body:string,image:string,icon:string,category:string,target:string,
  titleEn:string,excerptEn:string,bodyEn:string,categoryEn:string
):PublicContentItem => ({
  content_type:'service',slug,title,excerpt,body,image_url:imageUrl(image,1200),image_alt:title,
  target_url:target,target_label:'Décrire mon besoin',
  status:'published',is_featured:true,sort_order:0,
  translations:{
    fr:{title,excerpt,body,target_label:'Décrire mon besoin',image_alt:title},
    en:{title:titleEn,excerpt:excerptEn,body:bodyEn,target_label:'Describe my requirement',image_alt:titleEn}
  },
  metadata:{icon,category,category_en:categoryEn,availability:'preparation',status_label_fr:'Actif · Sur devis',status_label_en:'Active · On quote'}
});

export const PUBLIC_SERVICE_FALLBACKS:PublicContentItem[] = [
  service('commerce-sourcing','Commerce, sourcing & approvisionnement','Recherche de fournisseurs, consultation, comparaison d’offres et coordination des achats sur les marchés locaux et internationaux.','Qualification du besoin, recherche de fournisseurs, comparaison des propositions, préparation des achats et coordination des opérations d’approvisionnement. Les modalités, disponibilités, délais et conditions sont étudiés au cas par cas.','photo-1494412519320-aa613dfb7738','ShoppingCart','Commerce & marchés','/contact?topic=Commerce%20et%20approvisionnement','Trade, sourcing & procurement','Supplier identification, quotation reviews, offer comparisons and procurement coordination across local and international markets.','Requirement qualification, supplier research, offer comparisons, purchasing preparation and procurement coordination. Availability, lead times and terms are assessed case by case.','Trade & markets'),
  service('equipment-machinery-materials','Équipements, machines & matériaux','Sourcing et distribution de matériels professionnels, industriels et d’infrastructure selon les cahiers des charges.','Identification des équipements, machines, pièces, matériaux et fournitures adaptés à un besoin professionnel. Les demandes peuvent inclure la recherche de fournisseurs, la comparaison technique et commerciale et la coordination de livraison.','photo-1580901368919-7738efb0f87e','Factory','Industrie & infrastructures','/contact?topic=Equipements%20machines%20et%20materiaux','Equipment, machinery & materials','Sourcing and distribution of professional, industrial and infrastructure equipment against defined specifications.','Identification of equipment, machinery, parts, materials and supplies for professional requirements. Enquiries may include supplier research, technical and commercial comparisons and delivery coordination.','Industry & infrastructure'),
  service('installation-maintenance','Installation, mise en service & maintenance','Préparation et coordination d’interventions techniques, d’installation, de mise en service et de maintenance.','Cadrage des besoins techniques, identification des compétences nécessaires, coordination des prestataires et préparation du suivi après installation. Toute intervention dépend de la qualification des intervenants, du périmètre et des conditions contractuelles.','photo-1581091226825-a6a2a5aee158','Wrench','Services techniques','/contact?topic=Installation%20maintenance%20et%20SAV','Installation, commissioning & maintenance','Planning and coordination of technical interventions, installation, commissioning and maintenance.','Technical requirement scoping, identification of qualified expertise, service-provider coordination and after-installation follow-up planning. Each intervention depends on provider qualifications, scope and contractual terms.','Technical services'),
  service('agriculture-value-chains','Agriculture & chaînes de valeur','Appui aux chaînes de valeur agricoles, à l’élevage, à la transformation et à l’accès aux marchés.','Structuration d’opportunités dans la production agricole, l’élevage, les intrants, la transformation et la commercialisation. Les projets sont évalués selon leur faisabilité, leurs ressources, leurs débouchés et leurs exigences réglementaires.','photo-1500382017468-9049fed747ef','Sprout','Agriculture & économie verte','/contact?topic=Agriculture%20et%20chaines%20de%20valeur','Agriculture & value chains','Support for agricultural value chains, livestock, processing and market access.','Structuring opportunities in crop production, livestock, inputs, processing and marketing. Projects are assessed against feasibility, resources, market access and regulatory requirements.','Agriculture & green economy'),
  service('engineering-digital-solutions','Ingénierie, conseil & solutions numériques','Conseil, études, ingénierie, accompagnement professionnel et préparation de solutions numériques.','Analyse des besoins, cadrage fonctionnel, études, appui à la transformation numérique et préparation de plateformes ou d’outils adaptés. Les prestations sont définies selon les compétences mobilisables et le périmètre validé.','photo-1460925895917-afdab827c52f','Lightbulb','Ingénierie & numérique','/contact?topic=Ingenierie%20conseil%20et%20numerique','Engineering, consulting & digital solutions','Consulting, studies, engineering, professional support and digital-solution development.','Needs analysis, functional scoping, studies, digital-transformation support and preparation of platforms or tools. Services are defined according to available expertise and the agreed scope.','Engineering & digital'),
  service('commercial-representation-distribution','Représentation commerciale & distribution','Représentation de marques et d’entreprises, développement de réseaux et coordination de distribution.','Étude de marché, représentation commerciale, développement de réseaux de distribution, recherche de relais locaux et préparation de partenariats de commercialisation ou de franchise. Toute représentation est soumise à un mandat et à un accord formalisés.','photo-1586528116311-ad8dd3c8310d','Truck','Distribution & réseaux commerciaux','/contact?topic=Representation%20commerciale%20et%20distribution','Commercial representation & distribution','Brand and company representation, network development and distribution coordination.','Market assessment, commercial representation, distribution-network development, local partner identification and preparation of commercialization or franchise partnerships. Representation requires a formal mandate and agreement.','Distribution & commercial networks'),
  service('project-studies-structuring','Études & structuration de projets','Cadrage, études de faisabilité, structuration de dossiers et mobilisation de partenaires.','Préparation de dossiers de projets : périmètre, bénéficiaires, modèle économique, besoins, risques, calendrier, budget prévisionnel et indicateurs. Les hypothèses financières et les demandes de financement doivent être documentées et validées avant toute sollicitation.','photo-1521737711867-e3b97375f902','Building2','Développement territorial & projets','/contact?topic=Etudes%20et%20structuration%20de%20projets','Project studies & structuring','Scoping, feasibility studies, project-dossier preparation and partner mobilization.','Preparation of project dossiers covering scope, beneficiaries, business model, requirements, risks, timelines, estimated budgets and indicators. Financial assumptions and funding requests must be documented and validated before solicitation.','Territorial development & projects')
];

export const PUBLIC_BANNER_FALLBACKS:PublicContentItem[] = [
  {
    content_type:'banner',slug:'hx-multisector-commerce',title:'Commerce multisectoriel. Services intégrés.',excerpt:'Une entreprise togolaise qui structure ses activités de négoce, d’approvisionnement, de distribution et de services professionnels.',body:'HORIZONXPERT prépare le déploiement progressif de ses activités commerciales et de services.',image_url:imageUrl('photo-1494412519320-aa613dfb7738',1800),image_alt:'Port et conteneurs de commerce international',target_url:'/divisions',target_label:'Découvrir nos activités',status:'published',is_featured:true,sort_order:1,
    translations:{fr:{title:'Commerce multisectoriel. Services intégrés.',excerpt:'Une entreprise togolaise qui structure ses activités de négoce, d’approvisionnement, de distribution et de services professionnels.',target_label:'Découvrir nos activités'},en:{title:'Multisector commerce. Integrated services.',excerpt:'A Togo-based business structuring trading, procurement, distribution and professional services activities.',target_label:'Explore our activities'}},metadata:{status_label_fr:'Entreprise enregistrée au Togo en 2025',status_label_en:'Business registered in Togo in 2025'}
  },
  {
    content_type:'banner',slug:'equipmall-platform',title:'EQUIPMALL — Marketplace B2B/B2C opérationnelle (925+ offres).',excerpt:'Un écosystème numérique indépendant destiné à connecter acheteurs, fournisseurs et prestataires.',body:'EQUIPMALL conserve sa propre identité, son administration, son infrastructure et sa gestion financière.',image_url:imageUrl('photo-1586528116311-ad8dd3c8310d',1800),image_alt:'Entrepôt et chaîne logistique',target_url:'/ecosystems',target_label:'Découvrir EQUIPMALL',status:'published',is_featured:true,sort_order:2,
    translations:{fr:{title:'EQUIPMALL — Marketplace B2B/B2C opérationnelle (925+ offres).',excerpt:'Un écosystème numérique indépendant destiné à connecter acheteurs, fournisseurs et prestataires.',target_label:'Découvrir EQUIPMALL'},en:{title:'EQUIPMALL — Live B2B/B2C Marketplace (925+ offers).',excerpt:'An independent digital ecosystem designed to connect buyers, suppliers and service providers.',target_label:'Explore EQUIPMALL'}},metadata:{status_label_fr:'Opérationnel · Togo & CEDEAO',status_label_en:'Live · Togo & ECOWAS'}
  },
  {
    content_type:'banner',slug:'partnerships-launch',title:'Préparer le lancement avec les bons partenaires.',excerpt:'HORIZONXPERT ouvre des échanges structurés avec investisseurs, institutions, fournisseurs et partenaires techniques.',body:'Les besoins, hypothèses et conditions de chaque projet sont présentés selon leur niveau réel de validation.',image_url:imageUrl('photo-1521737711867-e3b97375f902',1800),image_alt:'Équipe professionnelle en réunion',target_url:'/partners',target_label:'Explorer les partenariats',status:'published',is_featured:true,sort_order:3,
    translations:{fr:{title:'Préparer le lancement avec les bons partenaires.',excerpt:'HORIZONXPERT ouvre des échanges structurés avec investisseurs, institutions, fournisseurs et partenaires techniques.',target_label:'Explorer les partenariats'},en:{title:'Prepare the launch with the right partners.',excerpt:'HORIZONXPERT is opening structured discussions with investors, institutions, suppliers and technical partners.',target_label:'Explore partnerships'}},metadata:{status_label_fr:'Partenariats recherchés',status_label_en:'Partnerships sought'}
  }
];

export function localizePublicContent(item:PublicContentItem,locale:string) {
  const language=locale==='fr'?'fr':'en';
  const translation=item.translations?.[language]||{};
  const metadata=item.metadata||{};
  return {
    ...item,
    title:translation.title||item.title,
    excerpt:translation.excerpt||item.excerpt,
    body:translation.body||item.body,
    image_alt:translation.image_alt||item.image_alt,
    target_label:translation.target_label||item.target_label,
    status_label:String(metadata[language==='fr'?'status_label_fr':'status_label_en']|| (language==='fr'?'En préparation':'In preparation')),
    category:String(metadata[language==='fr'?'category':'category_en']||''),
    icon:String(metadata.icon||'Boxes')
  };
}

export async function readPublicContent(type:PublicContentType):Promise<{items:PublicContentItem[];available:boolean}> {
  if(!supabase)return {items:[],available:false};
  try {
    const {data,error}=await supabase.from('hx_public_content_items').select('id,content_type,slug,title,excerpt,body,image_url,image_alt,target_url,target_label,status,is_featured,sort_order,translations,metadata,published_at,created_at,updated_at')
      .eq('content_type',type).eq('status','published').order('sort_order',{ascending:true}).order('created_at',{ascending:false});
    if(error)return {items:[],available:false};
    return {items:(data||[]) as PublicContentItem[],available:true};
  } catch { return {items:[],available:false}; }
}
export async function getPublicContent(type:PublicContentType):Promise<PublicContentItem[]> {
  return (await readPublicContent(type)).items;
}
