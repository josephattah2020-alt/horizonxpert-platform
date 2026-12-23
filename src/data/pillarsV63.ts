export interface PillarDetailV63 {
  code: string;
  slug: string;
  aliases: string[];
  image: string;
  titleFr: string;
  titleEn: string;
  taglineFr: string;
  taglineEn: string;
  summaryFr: string;
  summaryEn: string;
  purposeFr: string;
  purposeEn: string;
  objectivesFr: string[];
  objectivesEn: string[];
  scopeFr: string[];
  scopeEn: string[];
  deliverablesFr: string[];
  deliverablesEn: string[];
  methodologyFr: Array<{ step: string; title: string; detail: string }>;
  methodologyEn: Array<{ step: string; title: string; detail: string }>;
  proofsFr: string[];
  proofsEn: string[];
  audiencesFr: string[];
  audiencesEn: string[];
  relatedLink?: { labelFr: string; labelEn: string; to: string; external?: boolean };
}

export const PILLARS_V63: PillarDetailV63[] = [
  {
    code: '01',
    slug: 'global-trade',
    aliases: ['global-trade', 'commerce', 'sourcing', 'trade'],
    image: '/visuals/pole-01-commerce-sourcing.webp',
    titleFr: 'Commerce, sourcing & approvisionnement',
    titleEn: 'Trade, Sourcing & Procurement',
    taglineFr: 'Sécuriser vos achats locaux et internationaux au coût rendu documenté.',
    taglineEn: 'Securing local and international procurement at documented landed cost.',
    summaryFr:
      'Recherche et qualification de fournisseurs, consultation comparative, calcul du coût rendu (FOB, fret, assurance, droits TEC CEDEAO) et préparation structurée d’opérations d’achat.',
    summaryEn:
      'Supplier identification and qualification, comparative quotations, landed-cost calculation (FOB, freight, insurance, ECOWAS CET duties) and structured purchasing preparation.',
    purposeFr:
      'De nombreuses entreprises, ONG et porteurs de projets en Afrique de l’Ouest subissent des prix opaques, des délais incertains et des fournisseurs non vérifiés. Ce pôle structure chaque opération d’approvisionnement pour livrer une décision d’achat chiffrée, traçable et conforme au cahier des charges.',
    purposeEn:
      'Many West African businesses, NGOs and project sponsors face opaque pricing, unreliable lead times and unverified vendors. This pillar structures every sourcing engagement into a traceable, cost-verified purchasing process.',
    objectivesFr: [
      'Identifier et vérifier des fabricants et grossistes fiables sur les corridors Afrique, Asie, Moyen-Orient et Europe.',
      'Produire des devis comparatifs multi-scénarios intégrant le coût rendu complet jusqu’à Lomé ou destination finale.',
      'Réduire les risques de non-conformité technique, de rupture et de surcoûts douaniers grâce à un cadrage documentaire préalable.',
      'Formaliser des conditions claires d’acompte, de délais et de réception avant tout engagement financier.',
    ],
    objectivesEn: [
      'Identify and vet reliable manufacturers across Africa, Asia, Middle East and Europe.',
      'Deliver comparative landed-cost quotations including freight, transit and customs estimates.',
      'Reduce technical non-compliance and hidden customs costs through upfront documentation.',
      'Formalize transparent deposit, timeline and delivery acceptance terms prior to commitment.',
    ],
    scopeFr: [
      'Sourcing international multi-corridors (Chine, Turquie, Émirats arabes unis, Europe, sous-région CEDEAO)',
      'Consultation de fournisseurs et vérification documentaire (fiches techniques, certifications, capacités)',
      'Calcul détaillé du coût rendu : prix usine/FOB, fret maritime ou aérien, assurance et fiscalité de porte',
      'Approvisionnement d’équipements, matériels, outillage, matières premières et fournitures professionnelles',
      'Préparation de dossiers de cotation pour appels d’offres privés, ONG et institutions',
      'Coordination logistique avec transitaires et transporteurs partenaires agréés',
    ],
    scopeEn: [
      'Multi-corridor international sourcing (China, Turkey, UAE, Europe, ECOWAS)',
      'Supplier screening and documentary verification (datasheets, certifications, capacities)',
      'Landed-cost breakdown: FOB, sea/air freight, insurance and customs duties',
      'Procurement of equipment, tools, materials, raw inputs and professional supplies',
      'Quotation dossier preparation for B2B tenders, NGOs and institutions',
      'Logistics coordination with licensed freight forwarders and carriers',
    ],
    deliverablesFr: [
      'Fiche de qualification technique et commerciale du besoin',
      'Tableau comparatif d’offres sourcées (2 à 3 niveaux : économe, standard, premium)',
      'Facture proforma à coût rendu avec conditions et délais écrits',
      'Suivi documentaire de commande jusqu’à la livraison convenue',
    ],
    deliverablesEn: [
      'Technical and commercial requirement scoping sheet',
      'Multi-tier supplier comparison matrix (economy, standard, premium)',
      'Landed-cost proforma invoice with written terms and lead times',
      'Order documentary tracking through agreed delivery',
    ],
    methodologyFr: [
      { step: '01', title: 'Cadrage du besoin', detail: 'Collecte des spécifications techniques, quantités, budget cible et lieu de livraison.' },
      { step: '02', title: 'Sourcing & Coût rendu', detail: 'Consultation de fournisseurs qualifiés, vérification des fiches et calcul complet du coût rendu.' },
      { step: '03', title: 'Validation contractuelle', detail: 'Remise d’une proforma ferme précisant le périmètre, les délais, les modalités d’acompte et les responsabilités.' },
      { step: '04', title: 'Exécution & Traçabilité', detail: 'Coordination de l’achat, contrôle des pièces d’expédition et suivi jusqu’à réception.' },
    ],
    methodologyEn: [
      { step: '01', title: 'Requirement Scoping', detail: 'Capture technical specifications, quantities, target budget and delivery point.' },
      { step: '02', title: 'Sourcing & Landed Cost', detail: 'Vet qualified suppliers, check specs and compute full landed cost.' },
      { step: '03', title: 'Written Terms', detail: 'Issue a firm proforma detailing scope, lead times, deposit terms and responsibilities.' },
      { step: '04', title: 'Execution & Tracking', detail: 'Coordinate purchasing, shipping documents and delivery handover.' },
    ],
    proofsFr: [
      'Pratique continue d’intermédiation et de sourcing d’équipements entre le Togo, le Mali et les marchés internationaux depuis 2018.',
      'Proformas documentés à coût rendu réalisés sur des dossiers complexes (restauration, agroalimentaire, électricité-plomberie, boulangerie industrielle).',
      'Entreprise immatriculée au Togo (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014), zéro engagement pris sans mandat ou commande écrite.',
    ],
    proofsEn: [
      'Continuous equipment sourcing and trade intermediation practice across Togo, Mali and international corridors since 2018.',
      'Documented landed-cost proformas delivered for complex B2B requirements (hospitality, agro-processing, electrical/plumbing, bakery).',
      'Registered Togolese company (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014) with strict written-mandate governance.',
    ],
    audiencesFr: ['Entreprises & PME', 'ONG & Projets internationaux', 'Hôtels & Restaurants', 'Revendeurs & Grossistes', 'Porteurs de projets'],
    audiencesEn: ['SMEs & Corporates', 'NGOs & Institutions', 'Hospitality', 'Wholesalers', 'Project Sponsors'],
    relatedLink: { labelFr: 'Découvrir la plateforme EQUIPMALL', labelEn: 'Explore EQUIPMALL platform', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true },
  },
  {
    code: '02',
    slug: 'equipment',
    aliases: ['equipment', 'materials', 'equipements', 'industry', 'industrie'],
    image: '/visuals/pole-02-equipements-industrie.webp',
    titleFr: 'Équipements, industrie & infrastructures',
    titleEn: 'Equipment, Industry & Infrastructure',
    taglineFr: 'Des machines, solutions énergétiques et matériels techniques fiables et durables.',
    taglineEn: 'Reliable machinery, energy systems and technical equipment built for field durability.',
    summaryFr:
      'Identification, fourniture et coordination technique d’équipements professionnels, machines d’atelier, énergie solaire, groupes électrogènes, froid commercial, BTP et outillage.',
    summaryEn:
      'Specification, supply and technical coordination of industrial machinery, solar power systems, generators, commercial refrigeration, construction materials and workshop tools.',
    purposeFr:
      'L’accès à des équipements authentiques, correctement dimensionnés et accompagnés de pièces et de service après-vente conditionne la rentabilité de tout atelier, chantier ou unité de production. Ce pôle relie l’exigence technique du terrain à une offre vérifiée.',
    purposeEn:
      'Access to authentic, properly sized equipment backed by spare parts and after-sales support determines the viability of every workshop and worksite. This pillar bridges field requirements with verified technical supply.',
    objectivesFr: [
      'Couvrir les familles clés d’équipements professionnels (énergie solaire, groupes électrogènes, froid commercial, outillage, machines industrielles et BTP).',
      'Garantir l’adéquation technique entre les capacités de la machine, les contraintes électriques locales et l’usage visé.',
      'Structurer l’installation, la mise en service et la maintenance via des techniciens partenaires qualifiés.',
      'Déployer progressivement l’offre hybride EQUIPMALL (showroom de démonstration à Lomé + catalogue numérique étendu).',
    ],
    objectivesEn: [
      'Cover core professional equipment lines (solar energy, generators, commercial cooling, workshop tools, machinery and construction).',
      'Verify technical compatibility with local power conditions and operational loads.',
      'Organize installation, commissioning and maintenance through vetted partner technicians.',
      'Progressively deploy the EQUIPMALL hybrid showroom + digital catalog model.',
    ],
    scopeFr: [
      'Énergie autonome : kits solaires, onduleurs hybrides, batteries lithium/gel, groupes électrogènes et stabilisation',
      'Machines-outils, soudage, outillage électroportatif et équipements d’ateliers mécaniques ou menuiserie',
      'Froid commercial, cuisines professionnelles, équipements de boulangerie et agencement CHR',
      'Matériaux de construction, électricité bâtiment, plomberie et équipements de chantier BTP',
      'Équipements médico-techniques et mobiliers professionnels sur cahier des charges',
      'Coordination de la mise en service, des pièces de rechange et du suivi SAV avec prestataires agréés',
    ],
    scopeEn: [
      'Autonomous power: solar kits, hybrid inverters, batteries and generators',
      'Machine tools, welding, power tools and workshop equipment',
      'Commercial refrigeration, professional kitchens and bakery lines',
      'Construction materials, electrical/plumbing lots and site machinery',
      'Medical-technical equipment and institutional furniture to spec',
      'Commissioning, spare parts and after-sales coordination with vetted technicians',
    ],
    deliverablesFr: [
      'Note de dimensionnement et fiches techniques constructeurs',
      'Devis détaillé par lot (équipement, accessoires, transport, mise en service)',
      'Conditions écrites de garantie et protocole de réception technique',
      'Mise en relation avec un réseau de techniciens pour l’installation et la maintenance',
    ],
    deliverablesEn: [
      'Sizing summary and manufacturer technical datasheets',
      'Itemized lot quotation (equipment, accessories, delivery, commissioning)',
      'Written warranty terms and technical handover checklist',
      'Connection with vetted installation and maintenance technicians',
    ],
    methodologyFr: [
      { step: '01', title: 'Audit du besoin technique', detail: 'Analyse de la puissance, cadence de production, environnement d’exploitation et budget.' },
      { step: '02', title: 'Sélection & Vérification', detail: 'Choix de références éprouvées (familles HS84/HS85) et vérification de disponibilité des pièces.' },
      { step: '03', title: 'Offre & Plan de livraison', detail: 'Présentation d’une proposition écrite incluant délais, transport et modalités d’installation.' },
      { step: '04', title: 'Réception & Cycle de vie', detail: 'Contrôle à la livraison, mise en service coordonnée et accompagnement après-vente.' },
    ],
    methodologyEn: [
      { step: '01', title: 'Technical Scoping', detail: 'Assess power load, production capacity, operating environment and budget.' },
      { step: '02', title: 'Selection & Vetting', detail: 'Select proven HS84/HS85 references and check spare-parts availability.' },
      { step: '03', title: 'Quotation & Delivery Plan', detail: 'Present written offer covering lead time, freight and installation.' },
      { step: '04', title: 'Handover & Lifecycle', detail: 'Inspection on delivery, coordinated commissioning and after-sales follow-up.' },
    ],
    proofsFr: [
      '20 familles d’équipements référencées dans l’architecture EQUIPMALL (marque déposée OAPI couvrant 17 pays).',
      'Expérience documentée sur des demandes B2B et institutionnelles (base-vie minière, hôpitaux, ONG, ateliers, restauration).',
      'Distinction claire entre articles en stock propre, références sourcées à la commande et prestations partenaires.',
    ],
    proofsEn: [
      '20 equipment categories structured under the EQUIPMALL architecture (OAPI trademark covering 17 member states).',
      'Documented experience across B2B and institutional requests (mining camps, hospitals, NGOs, workshops, hospitality).',
      'Strict distinction between owned stock, sourced-to-order items and partner services.',
    ],
    audiencesFr: ['Ateliers & PME industrielles', 'Entreprises BTP & Énergie', 'Hôtellerie & Restauration', 'Établissements de santé & ONG', 'Ménages exigeants'],
    audiencesEn: ['Workshops & Industrial SMEs', 'Construction & Energy Firms', 'Hospitality', 'Healthcare & NGOs', 'Households'],
    relatedLink: { labelFr: 'Voir le projet pilote EQUIPMALL', labelEn: 'View EQUIPMALL pilot project', to: '/projects' },
  },
  {
    code: '03',
    slug: 'agriculture',
    aliases: ['agriculture', 'agro', 'agro-industrie', 'agroindustrie'],
    image: '/visuals/pole-03-agro-industrie.webp',
    titleFr: 'Agro-industrie & chaînes de valeur',
    titleEn: 'Agro-Industry & Value Chains',
    taglineFr: 'Équiper et structurer la production, la transformation et la valorisation agricole.',
    taglineEn: 'Equipping and structuring agricultural production, processing and value addition.',
    summaryFr:
      'Accompagnement de projets de production agricole, d’élevage, de transformation agroalimentaire, de conditionnement et de commercialisation de produits locaux.',
    summaryEn:
      'Support for agricultural production, livestock, agro-food processing, packaging and local product commercialization initiatives.',
    purposeFr:
      'La création de valeur en Afrique de l’Ouest passe par la mécanisation adaptée, l’irrigation maîtrisée et la transformation locale des récoltes pour réduire les pertes post-récolte. Ce pôle aide les producteurs, coopératives et promoteurs à passer à l’échelle.',
    purposeEn:
      'Value creation in West Africa relies on right-sized mechanization, reliable irrigation and local crop processing to curb post-harvest losses. This pillar equips producers and agribusinesses to scale sustainably.',
    objectivesFr: [
      'Fournir des lignes et équipements fiables de transformation agroalimentaire (moulins, décortiqueuses, séchoirs, presses, conditionnement).',
      'Sécuriser l’accès à l’eau et à l’énergie sur les exploitations via le pompage solaire et les motopompes.',
      'Structurer des unités agro-pastorales et agroalimentaires dimensionnées au marché réel.',
      'Faciliter la mise en marché et le conditionnement aux normes d’hygiène et de conservation.',
    ],
    objectivesEn: [
      'Supply reliable agro-processing lines (mills, hullers, dryers, presses, packaging).',
      'Secure farm water and energy through solar pumping and irrigation systems.',
      'Structure right-sized agro-pastoral and food processing units.',
      'Support packaging compliance and commercial distribution channels.',
    ],
    scopeFr: [
      'Équipements de transformation agroalimentaire : céréales, manioc, soja, karité, fruits, jus et épices',
      'Irrigation, motopompes, systèmes de pompage solaire et gestion de l’eau agricole',
      'Équipements d’élevage, provenderies, couveuses et chambres froides de conservation',
      'Solutions de conditionnement, ensachage, étiquetage et chaîne du froid',
      'Études d’équipement multi-niveaux (économe, standard, semi-industriel) pour unités de transformation',
      'Appui à la structuration de filières et à la mise en relation commerciale',
    ],
    scopeEn: [
      'Food processing equipment: grains, cassava, soy, shea, fruit juices and spices',
      'Irrigation, motor pumps, solar water pumping and farm water systems',
      'Livestock equipment, feed mills, incubators and cold storage rooms',
      'Packaging, bagging, labeling and cold-chain equipment',
      'Tiered equipment scoping (entry, standard, semi-industrial) for processing units',
      'Value-chain structuring and commercial market linkages',
    ],
    deliverablesFr: [
      'Dimensionnement d’unité de transformation selon la capacité journalière visée',
      'Proforma multi-scénarios (économe, standard, premium) avec consommation énergétique',
      'Spécifications de conditionnement et liste des consommables critiques',
      'Coordination de fourniture et d’installation avec partenaires techniques',
    ],
    deliverablesEn: [
      'Processing unit sizing based on daily throughput target',
      'Multi-tier proforma (economy, standard, premium) with power requirements',
      'Packaging specifications and critical consumables list',
      'Supply and installation coordination with technical partners',
    ],
    methodologyFr: [
      { step: '01', title: 'Analyse de la filière', detail: 'Identification de la matière première, saisonnalité, capacité cible et débouchés.' },
      { step: '02', title: 'Architecture technique', detail: 'Sélection de machines inox/alimentaires adaptées à la source d’énergie disponible.' },
      { step: '03', title: 'Chiffrage transparent', detail: 'Remise de scénarios d’investissement réalistes avec coût rendu et pièces d’usure.' },
      { step: '04', title: 'Déploiement progressif', detail: 'Approvisionnement, installation coordonnée et appui à la mise en route.' },
    ],
    methodologyEn: [
      { step: '01', title: 'Value-Chain Analysis', detail: 'Assess raw material, seasonality, target throughput and off-take markets.' },
      { step: '02', title: 'Technical Architecture', detail: 'Select food-grade stainless machinery matched to local energy supply.' },
      { step: '03', title: 'Transparent Costing', detail: 'Deliver realistic tiered budgets including landed cost and wear parts.' },
      { step: '04', title: 'Phased Rollout', detail: 'Procurement, coordinated setup and startup support.' },
    ],
    proofsFr: [
      'Expérience antérieure du promoteur dans le multiservices agropastoral et agroalimentaire (Sefa Global Services, Mali, depuis 2019).',
      'Proformas agroalimentaires documentés en 2026 sur trois niveaux de capacité (9,6 M à 24 M FCFA) avec calcul du coût rendu.',
      'Approche prudente privilégiant des équipements réparables localement et adaptés aux réalités électriques rurales.',
    ],
    proofsEn: [
      'Founder background in agro-pastoral and agro-food multiservices (Sefa Global Services, Mali, since 2019).',
      'Documented 2026 agro-processing proformas across three capacity tiers (9.6M to 24M XOF) with landed-cost breakdown.',
      'Pragmatic focus on locally serviceable machinery suited to rural power conditions.',
    ],
    audiencesFr: ['Coopératives agricoles', 'Promoteurs agroalimentaires', 'Exploitations agropastorales', 'ONG de développement rural', 'Investisseurs filières'],
    audiencesEn: ['Agricultural Cooperatives', 'Food Processors', 'Farms & Livestock', 'Rural Development NGOs', 'Agribusiness Investors'],
  },
  {
    code: '04',
    slug: 'digital',
    aliases: ['digital', 'intelligence', 'conseil', 'ingenierie', 'engineering'],
    image: '/visuals/pole-04-conseil-numerique.webp',
    titleFr: 'Conseil, ingénierie & solutions numériques',
    titleEn: 'Consulting, Engineering & Digital Solutions',
    taglineFr: 'Structurer vos projets, professionnaliser vos outils et accélérer par le numérique.',
    taglineEn: 'Structuring projects, formalizing operations and accelerating through digital platforms.',
    summaryFr:
      'Analyse des besoins, études de faisabilité, cadrage de projets d’entreprise, accompagnement opérationnel et conception de solutions numériques pragmatiques.',
    summaryEn:
      'Needs assessment, feasibility studies, business project structuring, operational advisory and pragmatic digital platform design.',
    purposeFr:
      'Un projet bien conçu sur le papier échoue souvent faute de cadrage financier réaliste, de procédures écrites ou d’outils numériques adaptés au terrain. Ce pôle transforme une idée ou un besoin complexe en dossier structuré et en outil exploitable.',
    purposeEn:
      'Promising projects often stall due to unrealistic financial scoping, missing procedures or poorly adapted tools. This pillar turns complex ideas into bankable dossiers and usable digital systems.',
    objectivesFr: [
      'Formaliser des dossiers de projets rigoureux, auditables et exempts de projections irréalistes.',
      'Concevoir des cahiers des charges fonctionnels et techniques clairs avant tout développement.',
      'Déployer des outils numériques légers, rapides sur mobile et adaptés aux usages africains (CRM, catalogues, portails).',
      'Accompagner les dirigeants dans la mise en place de procédures de gouvernance et de traçabilité.',
    ],
    objectivesEn: [
      'Produce rigorous, auditable project dossiers free of inflated projections.',
      'Write clear functional and technical specifications before development.',
      'Deploy mobile-first digital tools suited to African connectivity (CRM, catalogs, portals).',
      'Support leadership with practical governance and traceability procedures.',
    ],
    scopeFr: [
      'Cadrage stratégique, études de marché terrain et modélisation de projets multisectoriels',
      'Rédaction de cahiers des charges techniques et fonctionnels pour plateformes web et mobiles',
      'Conception de portails d’entreprise, catalogues B2B, outils CRM et espaces clients/partenaires',
      'Mise en place de gouvernance documentaire, tableaux de bord de suivi et procédures qualité',
      'Optimisation de la visibilité numérique (SEO technique, fiches Google Business Profile, kits de présentation)',
      'Accompagnement de porteurs de projets dans la structuration de leurs dossiers partenaires',
    ],
    scopeEn: [
      'Strategic scoping, field market studies and multisector project modeling',
      'Functional and technical specification writing for web and mobile platforms',
      'Corporate portals, B2B catalogs, CRM tools and partner workspaces',
      'Documentary governance, KPI dashboards and quality procedures',
      'Digital visibility optimization (technical SEO, Google Business Profile, presentation kits)',
      'Project sponsor support for partner-ready documentation',
    ],
    deliverablesFr: [
      'Note de cadrage stratégique ou dossier de structuration documenté',
      'Cahier des charges fonctionnel et architecture de solution',
      'Prototype ou plateforme web responsive déployée avec suivi analytique',
      'Guide d’exploitation et plan de transfert de compétences',
    ],
    deliverablesEn: [
      'Strategic scoping note or structured project dossier',
      'Functional specification and solution architecture',
      'Responsive web platform deployed with analytics tracking',
      'Operations guide and capability handover plan',
    ],
    methodologyFr: [
      { step: '01', title: 'Diagnostic & Qualification', detail: 'Entretien de cadrage, identification des contraintes réelles et objectifs vérifiables.' },
      { step: '02', title: 'Architecture & Chiffrage', detail: 'Définition des lots, livrables, jalons et budget sans zone d’ombre.' },
      { step: '03', title: 'Production itérative', detail: 'Conception et validation étape par étape avec le client et les parties prenantes.' },
      { step: '04', title: 'Mise en ligne & Suivi', detail: 'Déploiement, vérification de performance et accompagnement à la prise en main.' },
    ],
    methodologyEn: [
      { step: '01', title: 'Diagnosis & Scoping', detail: 'Alignment workshop, real-world constraints and verifiable targets.' },
      { step: '02', title: 'Architecture & Budget', detail: 'Clear workstreams, deliverables, milestones and transparent budget.' },
      { step: '03', title: 'Iterative Delivery', detail: 'Step-by-step design and validation with client stakeholders.' },
      { step: '04', title: 'Launch & Handover', detail: 'Deployment, performance audit and operational onboarding.' },
    ],
    proofsFr: [
      'Conception et déploiement en propre de trois écosystèmes numériques distincts : HORIZONXPERT Portal, EQUIPMALL et NENYO.',
      'Maîtrise démontrée de la structuration documentaire de niveau bancaire (Plan Intégral v3.15, cahiers des charges, grilles de qualification).',
      'Méthodologie « la preuve avant l’affirmation » distinguant faits documentés, hypothèses et objectifs.',
    ],
    proofsEn: [
      'In-house design and deployment of three distinct digital ecosystems: HORIZONXPERT Portal, EQUIPMALL and NENYO.',
      'Demonstrated bank-grade project documentation (Comprehensive Business Plan v3.15, technical specifications, qualification frameworks).',
      'Evidence-first methodology clearly separating documented facts, assumptions and targets.',
    ],
    audiencesFr: ['PME & Startups africaines', 'Porteurs de projets structurants', 'Institutions & Organisations', 'Associations & Coopératives'],
    audiencesEn: ['African SMEs & Startups', 'Project Sponsors', 'Institutions & Organizations', 'Associations & Cooperatives'],
    relatedLink: { labelFr: 'Explorer nos écosystèmes numériques', labelEn: 'Explore our digital ecosystems', to: '/ecosystems' },
  },
  {
    code: '05',
    slug: 'services',
    aliases: ['services', 'territorial-development', 'projets-territoriaux', 'territorial'],
    image: '/visuals/pole-05-projets-territoriaux.webp',
    titleFr: 'Projets territoriaux & développement économique',
    titleEn: 'Territorial Projects & Economic Development',
    taglineFr: 'Connecter les initiatives locales, les services de proximité et les opportunités économiques.',
    taglineEn: 'Connecting local initiatives, community services and territorial economic opportunities.',
    summaryFr:
      'Contribution à la structuration d’initiatives territoriales, à l’organisation de services locaux, à la mobilisation de compétences et à la recherche de partenariats à impact.',
    summaryEn:
      'Structuring local territorial initiatives, organizing community services, mobilizing skills and building impact-driven partnerships.',
    purposeFr:
      'Les territoires disposent d’un fort potentiel productif, artisanal, touristique et économique souvent freiné par le manque de visibilité, d’organisation numérique et de passerelles avec les marchés. Ce pôle structure des solutions territoriales concrètes.',
    purposeEn:
      'Local territories hold strong productive, artisanal and economic potential often held back by limited visibility and fragmented coordination. This pillar structures practical territorial ecosystems.',
    objectivesFr: [
      'Mettre en valeur les ressources, savoir-faire, producteurs et prestataires des territoires.',
      'Développer des infrastructures numériques territoriales indépendantes (à l’image de l’écosystème NENYO).',
      'Faciliter la mise en relation entre acteurs locaux, diaspora, partenaires techniques et investisseurs.',
      'Inscrire chaque initiative dans une gouvernance claire, respectueuse des cadres institutionnels locaux.',
    ],
    objectivesEn: [
      'Showcase local resources, artisans, producers and service providers.',
      'Build sovereign territorial digital infrastructures such as the NENYO ecosystem.',
      'Bridge local actors, diaspora communities, technical partners and investors.',
      'Maintain transparent governance respectful of local institutional frameworks.',
    ],
    scopeFr: [
      'Conception et déploiement d’écosystèmes numériques territoriaux (annuaires, services, marchés locaux, opportunités)',
      'Appui à la structuration de projets communautaires, coopératifs et économiques locaux',
      'Mise en relation entre collectivités, acteurs économiques, partenaires techniques et diaspora',
      'Cartographie de besoins en équipements et services de proximité à l’échelle d’une commune ou préfecture',
      'Coordination d’études terrain et de programmes pilotes territoriaux',
      'Sensibilisation, formation pratique et accompagnement à l’adoption d’outils numériques locaux',
    ],
    scopeEn: [
      'Design and rollout of territorial digital ecosystems (directories, local markets, services)',
      'Support for community, cooperative and local economic projects',
      'Linkages between local actors, technical partners and diaspora networks',
      'Mapping local equipment and proximity-service needs at municipal or district scale',
      'Coordination of field assessments and territorial pilot programs',
      'Capacity building and practical digital onboarding for local stakeholders',
    ],
    deliverablesFr: [
      'Diagnostic territorial et cartographie des acteurs et besoins',
      'Dossier de structuration d’initiative locale ou pilote territorial',
      'Déploiement d’espaces numériques dédiés (modèle NENYO, sans confusion avec un service public)',
      'Feuille de route de mobilisation de partenaires et indicateurs d’impact',
    ],
    deliverablesEn: [
      'Territorial assessment and stakeholder/needs mapping',
      'Local initiative or territorial pilot structuring dossier',
      'Dedicated digital territorial spaces (NENYO model, clearly distinct from public authorities)',
      'Partner mobilization roadmap and impact indicators',
    ],
    methodologyFr: [
      { step: '01', title: 'Immersion terrain', detail: 'Écoute des acteurs locaux, recensement des ressources et besoins prioritaires.' },
      { step: '02', title: 'Structuration de l’offre', detail: 'Organisation claire des services, règles d’accès et gouvernance locale.' },
      { step: '03', title: 'Déploiement pilote', detail: 'Lancement progressif sur une zone ciblée avec mesure d’adoption réelle.' },
      { step: '04', title: 'Partenariats & Pérennité', detail: 'Consolidation des partenariats privés, associatifs ou conventionnés.' },
    ],
    methodologyEn: [
      { step: '01', title: 'Field Immersion', detail: 'Engage local stakeholders and map priority resources and needs.' },
      { step: '02', title: 'Service Structuring', detail: 'Define clear services, access rules and local governance.' },
      { step: '03', title: 'Pilot Rollout', detail: 'Launch progressively in a target area with real adoption tracking.' },
      { step: '04', title: 'Partnerships & Scale', detail: 'Consolidate private, civil-society or formal partner agreements.' },
    ],
    proofsFr: [
      'Développement de l’écosystème territorial souverain NENYO (en ligne), conçu pour organiser services, informations et marchés locaux.',
      'Transparence institutionnelle stricte : aucune plateforme privée n’est présentée comme service public sans convention officielle.',
      'Ancrage réel au Togo et connaissance des dynamiques rurales et urbaines ouest-africaines.',
    ],
    proofsEn: [
      'Development of the live NENYO territorial ecosystem organizing local services, information and markets.',
      'Strict institutional clarity: private platforms never claim public-authority status without a formal convention.',
      'Deep grounding in Togo and West African rural-urban economic dynamics.',
    ],
    audiencesFr: ['Acteurs économiques locaux', 'Associations & Coopératives', 'Diaspora engagée', 'Partenaires techniques & ONG', 'Initiatives territoriales'],
    audiencesEn: ['Local Economic Actors', 'Associations & Cooperatives', 'Diaspora', 'Technical Partners & NGOs', 'Territorial Initiatives'],
    relatedLink: { labelFr: 'Découvrir l’écosystème NENYO', labelEn: 'Explore NENYO ecosystem', to: 'https://nenyo-sovereign-os.phattah6.workers.dev/', external: true },
  },
  {
    code: '06',
    slug: 'logistics',
    aliases: ['logistics', 'commercial-distribution', 'distribution', 'representation'],
    image: '/visuals/pole-06-representation-distribution.webp',
    titleFr: 'Représentation commerciale & distribution',
    titleEn: 'Commercial Representation & Distribution',
    taglineFr: 'Implanter vos marques et développer vos débouchés au Togo et en Afrique de l’Ouest.',
    taglineEn: 'Establishing brands and growing commercial reach in Togo and West Africa.',
    summaryFr:
      'Recherche de mandats commerciaux, représentation de fabricants et marques, ouverture de débouchés B2B/B2C et coordination de réseaux de distribution sous accords écrits.',
    summaryEn:
      'Commercial mandates, manufacturer and brand representation, B2B/B2C market entry and distribution network coordination under written agreements.',
    purposeFr:
      'De nombreux fabricants et fournisseurs internationaux souhaitent accéder au marché togolais et à l’espace CEDEAO/ZLECAf sans supporter immédiatement le coût d’une filiale locale. Ce pôle offre un relais commercial structuré, ancré à Lomé.',
    purposeEn:
      'Many international manufacturers seek entry into Togo and ECOWAS/AfCFTA markets without the upfront cost of a local subsidiary. This pillar provides a structured commercial relay anchored in Lomé.',
    objectivesFr: [
      'Représenter des marques et fabricants d’équipements, matériels et produits techniques sous mandat écrit.',
      'Identifier, qualifier et animer un réseau de revendeurs, distributeurs et prescripteurs locaux.',
      'Assurer la remontée d’informations marché, la présentation produit et le suivi des opportunités commerciales.',
      'Construire des relations de distribution durables, transparentes et juridiquement encadrées.',
    ],
    objectivesEn: [
      'Represent equipment and technical product manufacturers under clear written mandates.',
      'Recruit, qualify and coordinate local resellers, wholesalers and specifiers.',
      'Provide field market feedback, product demonstrations and opportunity tracking.',
      'Build durable, transparent and contractually governed distribution partnerships.',
    ],
    scopeFr: [
      'Représentation commerciale locale et sous-régionale de fabricants et marques partenaires',
      'Prospection B2B, qualification de comptes clés et présentation technique de gammes',
      'Développement de réseaux de revendeurs et points relais au Togo et sur les corridors voisins',
      'Organisation de démonstrations produits et accueil commercial à Lomé (futur showroom EQUIPMALL)',
      'Suivi des performances commerciales, veille tarifaire et remontée des attentes clients',
      'Coordination de la conformité documentaire et des conditions d’importation/distribution',
    ],
    scopeEn: [
      'Local and regional commercial representation for partner brands and manufacturers',
      'B2B prospecting, key-account qualification and product presentations',
      'Reseller and partner network development across Togo and neighboring corridors',
      'Product demonstrations and commercial hosting in Lomé',
      'Sales reporting, market pricing watch and customer feedback loops',
      'Documentary compliance and import/distribution terms coordination',
    ],
    deliverablesFr: [
      'Mandat ou accord de représentation précisant territoire, produits et rémunération',
      'Plan de prospection et cartographie des distributeurs/comptes cibles',
      'Rapports périodiques d’activité commerciale et pipeline qualifié',
      'Suivi des commandes et coordination avec le réseau partenaire',
    ],
    deliverablesEn: [
      'Written representation mandate specifying territory, product lines and terms',
      'Prospecting plan and target distributor/account mapping',
      'Periodic commercial activity and qualified pipeline reports',
      'Order follow-up and partner network coordination',
    ],
    methodologyFr: [
      { step: '01', title: 'Qualification de la marque', detail: 'Vérification de la qualité produit, adéquation prix/marché local et capacité de livraison.' },
      { step: '02', title: 'Accord écrit', detail: 'Signature d’un mandat clair définissant droits, exclusivités éventuelles et conditions.' },
      { step: '03', title: 'Activation commerciale', detail: 'Déploiement auprès des revendeurs, entreprises, ONG et canaux numériques.' },
      { step: '04', title: 'Reporting & Croissance', detail: 'Suivi transparent des ventes, retours clients et extension géographique progressive.' },
    ],
    methodologyEn: [
      { step: '01', title: 'Brand Qualification', detail: 'Verify product quality, local price-market fit and supply reliability.' },
      { step: '02', title: 'Written Mandate', detail: 'Sign a clear agreement defining rights, scope and commercial terms.' },
      { step: '03', title: 'Market Activation', detail: 'Roll out across resellers, corporates, NGOs and digital channels.' },
      { step: '04', title: 'Reporting & Growth', detail: 'Transparent sales tracking, customer feedback and phased expansion.' },
    ],
    proofsFr: [
      'Formation certifiée GAIN–AFREXIMBANK « Entrepreneurship & Intra-Africa Trade 2.0 » (corridors commerciaux et ZLECAf).',
      'Capacité de prospection multicanale vérifiée (621 contacts qualifiés en 50 jours lors de l’étude CUBE 2023 Togo–Mali).',
      'Principe de responsabilité absolue : aucun logo ni engagement de marque n’est affiché sans autorisation ou mandat écrit.',
    ],
    proofsEn: [
      'Certified GAIN–AFREXIMBANK alumni (“Entrepreneurship & Intra-Africa Trade 2.0” — AfCFTA trade corridors).',
      'Verified multi-channel prospecting capability (621 qualified contacts in 50 days during the 2023 CUBE Togo–Mali study).',
      'Strict accountability rule: no partner brand logo or commitment is published without written authorization.',
    ],
    audiencesFr: ['Fabricants internationaux', 'Marques d’équipements & énergie', 'Grossistes & Importateurs', 'Distributeurs régionaux CEDEAO'],
    audiencesEn: ['International Manufacturers', 'Equipment & Energy Brands', 'Wholesalers & Importers', 'ECOWAS Regional Distributors'],
    relatedLink: { labelFr: 'Devenir partenaire commercial', labelEn: 'Become a commercial partner', to: '/partners' },
  },
];

export function findPillarV63(rawSlug?: string): PillarDetailV63 | undefined {
  if (!rawSlug) return undefined;
  const clean = decodeURIComponent(rawSlug).trim().toLowerCase();
  return PILLARS_V63.find(
    (p) => p.slug === clean || p.aliases.includes(clean)
  );
}
