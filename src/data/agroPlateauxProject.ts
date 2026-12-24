export interface ProductFamilyItem {
  id: string;
  titleFr: string;
  titleEn: string;
  speciesFr: string;
  speciesEn: string;
  areaLabelFr: string;
  areaLabelEn: string;
  revenueSharePct: number | null;
  outputsFr: string;
  outputsEn: string;
}

export interface DebtStructureOption {
  code: 'A' | 'C' | 'D' | 'E' | 'F';
  labelFr: string;
  labelEn: string;
  tagFr: string;
  tagEn: string;
  recommended?: 'banks' | 'donors';
  warning?: boolean;
  amountXof: number;
  tenorMonths: number;
  graceMonths: number;
  rateDescFr: string;
  rateDescEn: string;
  dscrMin: number;
  dscrYear3: number | null;
  npv12Xof: number | null;
  irrPct: number | null;
  totalInterestXof: number | null;
  summaryFr: string;
  summaryEn: string;
}

export interface RevenueRampYear {
  year: number;
  label: string;
  capacityPct: number;
  revenueXof: number;
  ebitdaXof: number;
}

export interface CapexItem {
  labelFr: string;
  labelEn: string;
  amountXof: number;
  sharePct: number;
}

export interface SuspensiveConditionItem {
  num: number;
  titleFr: string;
  titleEn: string;
  status: 'done' | 'priority' | 'to_attach' | 'to_launch';
  statusLabelFr: string;
  statusLabelEn: string;
  detailFr: string;
  detailEn: string;
}

export interface DataRoomFolderItem {
  code: string;
  slug: string;
  titleFr: string;
  titleEn: string;
  status: 'delivered' | 'to_attach' | 'to_order' | 'priority';
  statusLabelFr: string;
  statusLabelEn: string;
  access: 'nda_required' | 'qualified';
  descFr: string;
  descEn: string;
}

export const AGRO_PLATEAUX_PROJECT = {
  slug: 'agro-industrie-plateaux',
  titleFr: 'Complexe Agro-Industriel Intégré des Plateaux',
  titleEn: 'Plateaux Integrated Agro-Industrial Complex',
  subtitleFr: 'Production agricole résiliente, transformation sur site et exportation de plantes médicinales, aromatiques et nutritionnelles à haute valeur ajoutée.',
  subtitleEn: 'Climate-resilient farming, on-site processing and export of high-value medicinal, aromatic and nutritional botanicals.',
  localityFr: 'Site d’implantation : Danyi Wetrope · Préfecture de Danyi · Région des Plateaux, Togo',
  localityEn: 'Site location: Danyi Wetrope · Danyi Prefecture · Plateaux Region, Togo',
  promoterFr: 'Porté par HORIZONXPERT (Entreprise individuelle, RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) — transformation prévue en SAS de droit OHADA pour le véhicule projet.',
  promoterEn: 'Sponsored by HORIZONXPERT (Sole Proprietorship, RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) — planned conversion into an OHADA SAS project vehicle.',
  financials: {
    totalCostXof: 312_500_000,
    capexXof: 220_544_840,
    workingCapitalXof: 91_955_160,
    promoterEquityXof: 62_500_000,
    debtRequestedXof: 250_000_000,
    targetRatePct: 8.0,
    maturityRevenueXof: 345_573_700,
    maturityEbitdaXof: 229_473_700,
    maturityEbitdaMarginPct: 66.4,
    maturityNetIncomeXof: 155_321_999,
    maturityNetMarginPct: 44.9,
    cumulated10yNetIncomeXof: 996_025_544,
    npv12StructureEXof: 261_023_341,
    irrProjectStructureEPct: 23.0,
    irrProjectStructureAPct: 22.5,
    irrEquityPct: 40.5,
    paybackYears: 4.89,
    breakevenRevenueXof: 148_142_000,
    breakevenSharePct: 42.9,
    annualLeaseCostXof: 2_700_000,
    leaseCostPerHaXof: 90_000,
    sasBudgetXof: 2_500_000,
    localInjectionAnnualXof: 70_000_000,
  },
  land: {
    targetTotalHa: 32.5,
    ownedNominalHa: 2.5,
    ownedTopoExactHa: 2.4026,
    leasedTargetHa: 30.0,
    solarIrrigationHa: 20.0,
    waterStorageLiters: 40_000,
  },
  impact: {
    directJobsMin: 35,
    directJobsMax: 50,
    indirectJobsMin: 100,
    indirectJobsMax: 150,
    womenWorkshopSharePct: 40,
    netCarbonTco2PerYear: 5,
    emissionsTco2: 50,
    avoidedSequesteredTco2: 45,
    sdgs: ['ODD 1', 'ODD 2', 'ODD 5', 'ODD 8', 'ODD 12', 'ODD 13'],
    ifcStandards: ['PS 1', 'PS 2', 'PS 3', 'PS 6'],
  },
  capexBreakdown: [
    { labelFr: 'Matériel agricole & mécanisation', labelEn: 'Agricultural machinery & equipment', amountXof: 79_409_550, sharePct: 36.0 },
    { labelFr: 'Infrastructures, bâtiments & hangars', labelEn: 'Buildings, processing hangars & civil works', amountXof: 48_000_000, sharePct: 21.8 },
    { labelFr: 'Irrigation solaire (20 ha), forage & 40 000 L', labelEn: 'Solar drip irrigation (20 ha), borehole & 40,000 L tanks', amountXof: 34_965_250, sharePct: 15.9 },
    { labelFr: 'Aménagement foncier & préparations', labelEn: 'Land development & site preparation', amountXof: 18_850_690, sharePct: 8.5 },
    { labelFr: 'Unité de transformation (séchage, broyage, alambic 100 L)', labelEn: 'Processing unit (solar drying, stainless milling, 100 L alembic)', amountXof: 16_300_000, sharePct: 7.4 },
    { labelFr: 'Provision imprévus immobilisations (5 %)', labelEn: 'CAPEX contingency reserve (5%)', amountXof: 10_689_350, sharePct: 4.8 },
    { labelFr: 'Digital, drone agricole & capteurs qualité', labelEn: 'Agri-tech, drone monitoring & quality sensors', amountXof: 7_730_000, sharePct: 3.5 },
    { labelFr: 'Frais de lancement & constitution SAS OHADA', labelEn: 'Launch costs & OHADA SAS incorporation', amountXof: 4_600_000, sharePct: 2.1 },
  ] as CapexItem[],
  revenueRamp: [
    { year: 1, label: 'An 1 (2026)', capacityPct: 20, revenueXof: 65_698_740, ebitdaXof: 18_400_000 },
    { year: 2, label: 'An 2 (2027)', capacityPct: 40, revenueXof: 131_397_480, ebitdaXof: 68_300_000 },
    { year: 3, label: 'An 3 (2028)', capacityPct: 60, revenueXof: 197_846_220, ebitdaXof: 118_700_000 },
    { year: 4, label: 'An 4 (2029)', capacityPct: 80, revenueXof: 264_834_960, ebitdaXof: 169_500_000 },
    { year: 5, label: 'An 5 (2030)', capacityPct: 90, revenueXof: 300_249_330, ebitdaXof: 196_400_000 },
    { year: 6, label: 'An 6–10 (Maturité)', capacityPct: 100, revenueXof: 345_573_700, ebitdaXof: 229_473_700 },
  ] as RevenueRampYear[],
  productFamilies: [
    {
      id: 'medicinales',
      titleFr: 'Plantes médicinales phares',
      titleEn: 'Flagship Medicinal Botanicals',
      speciesFr: 'Gingembre (10 ha), Curcuma (8 ha), Aloe vera (3 ha), Kinkeliba et Griffonia expérimental.',
      speciesEn: 'Ginger (10 ha), Turmeric (8 ha), Aloe vera (3 ha), Kinkeliba and experimental Griffonia.',
      areaLabelFr: '21 ha dédiés',
      areaLabelEn: '21 ha dedicated',
      revenueSharePct: 61.6,
      outputsFr: 'Rhizomes séchés, poudres tamisées inox, gels stabilisés, extraits standardisés.',
      outputsEn: 'Dried rhizomes, stainless-milled powders, stabilized gels, standardized extracts.',
    },
    {
      id: 'nutritionnelles',
      titleFr: 'Filières nutritionnelles & bien-être',
      titleEn: 'Nutritional & Wellness Lines',
      speciesFr: 'Hibiscus sabdariffa (7 ha), Moringa expérimental, infusions conditionnées et kits bien-être.',
      speciesEn: 'Hibiscus sabdariffa (7 ha), experimental Moringa, packaged infusions and wellness kits.',
      areaLabelFr: '7 ha dédiés',
      areaLabelEn: '7 ha dedicated',
      revenueSharePct: 14.7,
      outputsFr: 'Calices d’hibiscus triés export, infusions premium en sachets kraft scellés.',
      outputsEn: 'Export-grade sorted hibiscus calyces, premium infusions in sealed kraft pouches.',
    },
    {
      id: 'aromatiques',
      titleFr: 'Plantes aromatiques & parfumerie',
      titleEn: 'Aromatic & Fragrance Plants',
      speciesFr: 'Basilic, menthe, romarin, sauge, vétiver et patchouli destinés à la distillation.',
      speciesEn: 'Basil, mint, rosemary, sage, vetiver and patchouli dedicated to distillation.',
      areaLabelFr: '2 ha intensifs',
      areaLabelEn: '2 ha intensive',
      revenueSharePct: 23.7,
      outputsFr: 'Huiles essentielles (alambic 100 L), hydrolats et herbes aromatiques séchées.',
      outputsEn: 'Essential oils (100 L alembic), hydrosols and dried culinary/aromatic herbs.',
    },
    {
      id: 'culinaires',
      titleFr: 'Produits culinaires & épices',
      titleEn: 'Culinary Products & Spices',
      speciesFr: 'Ail, oignon, clou de girofle, cannelle, laurier et mélanges d’épices locales.',
      speciesEn: 'Garlic, onion, cloves, cinnamon, bay leaf and curated West African spice blends.',
      areaLabelFr: 'Rotation 1 ha & collecte',
      areaLabelEn: '1 ha rotation & sourcing',
      revenueSharePct: null,
      outputsFr: 'Épices moulues et conditionnées pour la distribution urbaine, CHR et diaspora.',
      outputsEn: 'Milled and packaged spices for urban retail, hospitality and diaspora markets.',
    },
    {
      id: 'rituelles',
      titleFr: 'Plantes spirituelles & fumigation',
      titleEn: 'Botanical Incense & Traditional Care',
      speciesFr: 'Sauge, vétiver, encens végétaux naturels et plantes de fumigation traçables.',
      speciesEn: 'Sage, vetiver, natural botanical incenses and traceable fumigation herbs.',
      areaLabelFr: 'Valorisation coproduits',
      areaLabelEn: 'By-product valorization',
      revenueSharePct: null,
      outputsFr: 'Fagots séchés, racines de vétiver et résines naturelles à forte marge unitaire.',
      outputsEn: 'Dried bundles, vetiver roots and natural resins with high unit margins.',
    },
    {
      id: 'perennes',
      titleFr: 'Cultures pérennes & pépinière',
      titleEn: 'Perennial Crops & Nursery Hub',
      speciesFr: 'Prékésé (Tetrapleura tetraptera), kola, bitter kola, avocatiers, palmiers et zone expérimentale.',
      speciesEn: 'Prekese, kola, bitter kola, avocados, oil palms and experimental nursery zone.',
      areaLabelFr: '2,5 ha en propriété',
      areaLabelEn: '2.5 ha owned nucleus',
      revenueSharePct: null,
      outputsFr: 'Sécurisation écologique, agroforesterie de long terme et diversification pluriannuelle.',
      outputsEn: 'Long-term agroforestry resilience, nursery stock and multi-year diversification.',
    },
  ] as ProductFamilyItem[],
  debtStructures: [
    {
      code: 'E',
      labelFr: 'Structure E — Recommandée Banques & DFI',
      labelEn: 'Structure E — Recommended (Banks & DFIs)',
      tagFr: 'PRIORITÉ N°1 À NÉGOCIER',
      tagEn: 'PRIORITY #1 STRUCTURE',
      recommended: 'banks',
      amountXof: 250_000_000,
      tenorMonths: 120,
      graceMonths: 36,
      rateDescFr: '8,0 % nominal · 120 mois · Différé 36 mois',
      rateDescEn: '8.0% nominal · 120 months · 36-month grace',
      dscrMin: 1.76,
      dscrYear3: 4.68,
      npv12Xof: 261_023_341,
      irrPct: 23.0,
      totalInterestXof: 130_833_333,
      summaryFr: 'Élimine totalement le besoin de crédit d’urgence pendant la montée en charge agricole. DSCR solide dès la 1re échéance en capital.',
      summaryEn: 'Eliminates emergency bridge-loan risk during agricultural ramp-up. Strong DSCR from first principal repayment.',
    },
    {
      code: 'F',
      labelFr: 'Structure F — Mixte Bailleurs & Impact',
      labelEn: 'Structure F — Blended Finance (DFIs / Impact)',
      tagFr: 'FINANCEMENT MIXTE OPTIMAL',
      tagEn: 'OPTIMAL BLENDED FINANCE',
      recommended: 'donors',
      amountXof: 250_000_000,
      tenorMonths: 120,
      graceMonths: 60,
      rateDescFr: '170 M dette senior (8 %, 120m/24m) + 80 M quasi-FP (6 %, 120m/60m)',
      rateDescEn: '170M senior debt (8%, 120m/24m) + 80M quasi-equity (6%, 120m/60m)',
      dscrMin: 1.91,
      dscrYear3: null,
      npv12Xof: 260_500_000,
      irrPct: 23.0,
      totalInterestXof: null,
      summaryFr: 'Conçue pour les banques de développement et fonds d’impact : DSCR minimal de 1,91 et TRI prêteur senior de 14,9 %.',
      summaryEn: 'Designed for development banks and impact funds: 1.91 minimum DSCR and 14.9% senior lender IRR.',
    },
    {
      code: 'D',
      labelFr: 'Structure D — Long terme classique',
      labelEn: 'Structure D — Standard Long-Term',
      tagFr: 'BANCABLE',
      tagEn: 'BANKABLE',
      amountXof: 250_000_000,
      tenorMonths: 120,
      graceMonths: 24,
      rateDescFr: '8,0 % nominal · 120 mois · Différé 24 mois',
      rateDescEn: '8.0% nominal · 120 months · 24-month grace',
      dscrMin: 1.76,
      dscrYear3: null,
      npv12Xof: 259_580_000,
      irrPct: 22.8,
      totalInterestXof: null,
      summaryFr: 'Franchit largement le seuil bancaire (DSCR ≥ 1,25) avec une charge d’intérêts plus contenue que la structure E.',
      summaryEn: 'Comfortably exceeds the 1.25 bankability DSCR threshold with lower total interest than Structure E.',
    },
    {
      code: 'C',
      labelFr: 'Structure C — Intermédiaire 8 ans',
      labelEn: 'Structure C — 8-Year Medium-Long Term',
      tagFr: 'SEUIL FRANCHI',
      tagEn: 'THRESHOLD MET',
      amountXof: 250_000_000,
      tenorMonths: 96,
      graceMonths: 24,
      rateDescFr: '8,0 % nominal · 96 mois · Différé 24 mois',
      rateDescEn: '8.0% nominal · 96 months · 24-month grace',
      dscrMin: 1.56,
      dscrYear3: null,
      npv12Xof: 255_000_000,
      irrPct: 22.6,
      totalInterestXof: null,
      summaryFr: 'Seuil minimal acceptable pour une banque commerciale régionale (DSCR min 1,56 > 1,25).',
      summaryEn: 'Minimum acceptable bankable structure for regional commercial lenders (1.56 min DSCR > 1.25).',
    },
    {
      code: 'A',
      labelFr: 'Structure A — Référence courte (Stress Test)',
      labelEn: 'Structure A — Short Tenor Reference (Stress Test)',
      tagFr: 'ALERTE TRÉSORERIE AN 2',
      tagEn: 'YEAR 2 LIQUIDITY ALERT',
      warning: true,
      amountXof: 250_000_000,
      tenorMonths: 48,
      graceMonths: 12,
      rateDescFr: '8,0 % nominal · 48 mois · Différé 12 mois',
      rateDescEn: '8.0% nominal · 48 months · 12-month grace',
      dscrMin: 0.35,
      dscrYear3: null,
      npv12Xof: 249_451_380,
      irrPct: 22.5,
      totalInterestXof: 50_833_333,
      summaryFr: 'Démontre par transparence qu’une maturité trop courte (4 ans) provoque un DSCR de 0,35 en An 2 (-51,37 M FCFA de trésorerie) sans crédit de campagne.',
      summaryEn: 'Transparently demonstrates that an overly short 4-year tenor triggers a 0.35 DSCR in Year 2 (-51.37M XOF cash gap) without bridge working capital.',
    },
  ] as DebtStructureOption[],
  suspensiveConditions: [
    {
      num: 1,
      titleFr: 'Sécurisation des 30 ha par baux ruraux longue durée',
      titleEn: 'Execution of 30 ha long-term rural land leases',
      status: 'priority',
      statusLabelFr: 'Priorité n°1 · Non signés',
      statusLabelEn: 'Priority #1 · Not yet signed',
      detailFr: 'Budget locatif modélisé à 90 000 FCFA/ha/an (2,7 M FCFA/an). Condition préalable absolue avant tout décaissement.',
      detailEn: 'Modeled lease budget at 90,000 XOF/ha/year (2.7M XOF/year). Strict condition precedent before disbursement.',
    },
    {
      num: 2,
      titleFr: 'Titre foncier / bornage GPS du noyau de 2,5 ha',
      titleEn: 'Land title & GPS demarcation of owned 2.5 ha nucleus',
      status: 'to_attach',
      statusLabelFr: 'Plan topo 2,4026 ha fourni · Acte à joindre',
      statusLabelEn: 'Topo survey 2.4026 ha ready · Deed to attach',
      detailFr: 'Apport en nature hors double comptage dans le plan de financement ; copie d’acte et bornage GPS à verser en Data Room.',
      detailEn: 'In-kind contribution without double counting; formal deed and GPS boundary file to be uploaded to Data Room.',
    },
    {
      num: 3,
      titleFr: 'Études pédologique, hydrogéologique & topographique',
      titleEn: 'Soil, hydrogeological & full topographic studies',
      status: 'to_launch',
      statusLabelFr: 'À commander',
      statusLabelEn: 'To be commissioned',
      detailFr: 'Validation du débit de forage (irrigation solaire 20 ha) et des aptitudes agronomiques par parcelle.',
      detailEn: 'Confirmation of borehole yield for 20 ha solar drip irrigation and parcel-level agronomic suitability.',
    },
    {
      num: 4,
      titleFr: 'Trois devis comparatifs par poste > 5 M FCFA',
      titleEn: 'Three comparative supplier quotes per item > 5M XOF',
      status: 'to_launch',
      statusLabelFr: 'À collecter',
      statusLabelEn: 'To be collected',
      detailFr: 'Matériel agricole, unité de transformation inox, alambic 100 L, forage solaire et génie civil.',
      detailEn: 'Farm machinery, stainless processing line, 100 L alembic, solar borehole and civil works.',
    },
    {
      num: 5,
      titleFr: 'Constitution de la SAS OHADA, compte bancaire & KYC',
      titleEn: 'OHADA SAS incorporation, corporate bank account & KYC',
      status: 'to_launch',
      statusLabelFr: 'À constituer (budget 2,5 M FCFA)',
      statusLabelEn: 'Planned SPV (2.5M XOF budget)',
      detailFr: 'Passage d’entreprise individuelle à une SAS de droit OHADA ouverte à 20–30 % de capital externe, comptabilité SYSCOHADA et audit annuel.',
      detailEn: 'Transition from sole proprietorship to an OHADA SAS open to 20–30% external equity, SYSCOHADA accounting and annual audit.',
    },
    {
      num: 6,
      titleFr: 'Polices d’assurances (récoltes, équipements, RC)',
      titleEn: 'Insurance coverage (crops, equipment, civil liability)',
      status: 'to_launch',
      statusLabelFr: 'À souscrire',
      statusLabelEn: 'To be subscribed',
      detailFr: 'Couverture multirisque industrielle et agricole exigée par les banques prêteuses.',
      detailEn: 'Industrial and agricultural multi-risk coverage required by lending institutions.',
    },
    {
      num: 7,
      titleFr: '5 à 10 lettres d’intention (LOI) & 2–3 contrats pilotes',
      titleEn: '5–10 commercial LOIs & 2–3 pilot off-take contracts',
      status: 'to_launch',
      statusLabelFr: 'En prospection',
      statusLabelEn: 'In commercial outreach',
      detailFr: 'Sécurisation des débouchés grossistes, transformateurs, herboristeries et exportateurs.',
      detailEn: 'Securing off-take commitments with wholesalers, processors, herbalists and exporters.',
    },
    {
      num: 8,
      titleFr: 'Modèle financier Excel dynamique 10 ans (2026–2035)',
      titleEn: 'Dynamic 10-year Excel financial model (2026–2035)',
      status: 'done',
      statusLabelFr: 'Livré · Disponible sous NDA',
      statusLabelEn: 'Delivered · Available under NDA',
      detailFr: 'Intègre les 6 structures de dette A–F, tests de sensibilité, bilan, compte de résultat et trésorerie mensuelle.',
      detailEn: 'Includes debt structures A–F, sensitivity tests, balance sheet, P&L and cash-flow projections.',
    },
  ] as SuspensiveConditionItem[],
  dataRoomFolders: [
    { code: 'A', slug: 'dr-agro-a-plan-affaires', titleFr: 'Dossier A — Plan d’affaires complet (96 pages)', titleEn: 'Folder A — Full Business Plan (96 pages)', status: 'delivered', statusLabelFr: 'Livré', statusLabelEn: 'Delivered', access: 'nda_required', descFr: 'Édition finale de soumission bancaire et bailleurs, analyses filières, risques et gouvernance.', descEn: 'Final bank & DFI submission edition covering markets, operations, risks and governance.' },
    { code: 'B', slug: 'dr-agro-b-modele-excel', titleFr: 'Dossier B — Modèle financier Excel dynamique 10 ans', titleEn: 'Folder B — Dynamic 10-Year Financial Model', status: 'delivered', statusLabelFr: 'Livré', statusLabelEn: 'Delivered', access: 'nda_required', descFr: 'Projections 2026–2035, comparateur DSCR structures A–F, point mort 148,14 M FCFA et scénarios de stress.', descEn: '2026–2035 projections, structures A–F DSCR comparator, 148.14M XOF breakeven and stress tests.' },
    { code: 'C', slug: 'dr-agro-c-foncier-noyau', titleFr: 'Dossier C — Plan topographique (2,4026 ha) & titre foncier', titleEn: 'Folder C — Topographic Plan (2.4026 ha) & Land Deed', status: 'to_attach', statusLabelFr: 'Plan fourni · Acte à joindre', statusLabelEn: 'Topo ready · Deed pending', access: 'nda_required', descFr: 'Plan topographique existant du noyau en propriété et pièces de bornage GPS.', descEn: 'Existing topographic survey of owned nucleus parcel plus GPS boundary records.' },
    { code: 'D', slug: 'dr-agro-d-baux-30ha', titleFr: 'Dossier D — Protocoles & baux ruraux longue durée (30 ha)', titleEn: 'Folder D — 30 ha Long-Term Rural Leases', status: 'priority', statusLabelFr: 'Priorité n°1 · En négociation', statusLabelEn: 'Priority #1 · Pending', access: 'nda_required', descFr: 'Condition suspensive majeure avant décaissement (90 000 FCFA/ha/an modélisé).', descEn: 'Primary condition precedent prior to disbursement (modeled at 90,000 XOF/ha/year).' },
    { code: 'E', slug: 'dr-agro-e-juridique-ohada', titleFr: 'Dossier E — Pièces HORIZONXPERT & projet statuts SAS OHADA', titleEn: 'Folder E — HORIZONXPERT Legal Docs & OHADA SAS Draft', status: 'to_attach', statusLabelFr: 'RCCM/NIF livrés · SAS à créer', statusLabelEn: 'RCCM/NIF ready · SAS planned', access: 'qualified', descFr: 'RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, KYC promoteur et feuille de route SAS OHADA.', descEn: 'Official registration docs, promoter KYC and OHADA SAS incorporation roadmap.' },
    { code: 'F', slug: 'dr-agro-f-etudes-techniques', titleFr: 'Dossier F — Études pédologique, hydrogéologique & forage', titleEn: 'Folder F — Soil, Hydrogeological & Borehole Studies', status: 'to_order', statusLabelFr: 'À commander', statusLabelEn: 'To be commissioned', access: 'nda_required', descFr: 'Cahier des charges technique pour l’irrigation solaire 20 ha et réservoirs 40 000 L.', descEn: 'Technical terms of reference for 20 ha solar drip irrigation and 40,000 L storage.' },
    { code: 'G', slug: 'dr-agro-g-devis-capex', titleFr: 'Dossier G — Devis comparatifs équipements & génie civil', titleEn: 'Folder G — Comparative CAPEX & Equipment Quotes', status: 'to_order', statusLabelFr: 'À collecter (3 devis/poste)', statusLabelEn: '3 quotes/item pending', access: 'nda_required', descFr: 'Offres proforma pour tracteurs, unité de transformation inox, séchoirs solaires et alambic 100 L.', descEn: 'Proforma quotes for farm equipment, stainless processing line, solar dryers and 100 L alembic.' },
    { code: 'H', slug: 'dr-agro-h-commercial-loi', titleFr: 'Dossier H — Lettres d’intention (LOI) & contrats pilotes', titleEn: 'Folder H — Commercial LOIs & Off-Take Agreements', status: 'to_order', statusLabelFr: 'En prospection', statusLabelEn: 'In outreach', access: 'nda_required', descFr: 'Engagements acheteurs nationaux, sous-régionaux CEDEAO et export spécialisés.', descEn: 'Buyer commitments across domestic, ECOWAS and specialty export channels.' },
    { code: 'I', slug: 'dr-agro-i-qualite-haccp', titleFr: 'Dossier I — Plan qualité, HACCP, Bio & Export', titleEn: 'Folder I — Quality, HACCP, Organic & Export Roadmap', status: 'delivered', statusLabelFr: 'Cadré', statusLabelEn: 'Scoped', access: 'qualified', descFr: 'Feuille de route progressive : HACCP (An 2), Export/Phyto (An 3), Bio (An 4), FDA (An 5+).', descEn: 'Phased certification path: HACCP (Y2), Export/Phyto (Y3), Organic (Y4), FDA (Y5+).' },
    { code: 'J', slug: 'dr-agro-j-esg-sfi', titleFr: 'Dossier J — Cadre ESG, ODD & normes de performance SFI', titleEn: 'Folder J — ESG Framework, SDGs & IFC Standards', status: 'delivered', statusLabelFr: 'Cadré', statusLabelEn: 'Scoped', access: 'qualified', descFr: 'Impact emploi (35–50 directs), inclusion femmes (≥40 %), bilan carbone ≈ +5 tCO₂e/an, SFI PS 1-2-3-6.', descEn: 'Jobs impact (35–50 direct), women inclusion (≥40%), near-neutral carbon balance, IFC PS 1-2-3-6.' },
    { code: 'K', slug: 'dr-agro-k-gouvernance-equipe', titleFr: 'Dossier K — Gouvernance, organigramme & CV équipe clé', titleEn: 'Folder K — Governance, Org Chart & Key Team CVs', status: 'to_attach', statusLabelFr: 'À compléter', statusLabelEn: 'To be completed', access: 'nda_required', descFr: 'Profil du promoteur, comité stratégique, reporting trimestriel et recrutement direction agronomique.', descEn: 'Sponsor profile, strategic committee charter, quarterly reporting and agronomy leadership plan.' },
    { code: 'L', slug: 'dr-agro-l-assurances-garanties', titleFr: 'Dossier L — Assurances, garanties & sûretés', titleEn: 'Folder L — Insurance Policies & Collateral Package', status: 'to_order', statusLabelFr: 'À souscrire', statusLabelEn: 'To be subscribed', access: 'nda_required', descFr: 'Structuration des polices agricoles/équipements et sûretés bancaires adossées aux actifs.', descEn: 'Agricultural/equipment insurance policies and asset-backed lending security package.' },
  ] as DataRoomFolderItem[],
} as const;
