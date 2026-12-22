import { useMemo, useState, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileSpreadsheet,
  FileText,
  Presentation,
  Printer,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { pick4 } from '../lib/v4I18n';
import { supabase } from '../lib/supabase';

export interface PitchSeed {
  title?: string;
  sector?: string;
  budgetXof?: number;
  summary?: string;
}

interface GeneratedDossier {
  title: string;
  sector: string;
  country: string;
  instrument: string;
  budgetXof: number;
  executivePitch: string;
  problem: string;
  solution: string;
  businessModel: string;
  market: string;
  allocation: Array<{ label: string; pct: number; amountXof: number }>;
  milestones: Array<{ phase: string; objective: string }>;
  risks: string[];
  impact: string[];
  slides: Array<{ num: number; kicker: string; title: string; bullets: string[]; footer: string }>;
}

function buildStructuredDossier(
  title: string,
  sector: string,
  country: string,
  instrument: string,
  budgetXof: number,
  rawIdea: string,
  aiNarrative: string
): GeneratedDossier {
  const cleanTitle = title.trim() || 'Projet structuré HORIZONXPERT';
  const cleanIdea =
    rawIdea.trim() ||
    'Déploiement d’une initiative productive et commerciale répondant à une demande identifiée sur le marché ouest-africain.';
  const budget = Math.max(500000, Number(budgetXof) || 15000000);

  const allocSpec = [
    { label: 'Équipements, infrastructure & stock initial', pct: 45 },
    { label: 'Déploiement commercial, sourcing & logistique', pct: 25 },
    { label: 'Technologie, digitalisation & outils de suivi', pct: 15 },
    { label: 'Fonds de roulement, conformité & réserve', pct: 15 },
  ];
  const allocation = allocSpec.map((a) => ({
    label: a.label,
    pct: a.pct,
    amountXof: Math.round((budget * a.pct) / 100),
  }));

  const executivePitch =
    aiNarrative.trim() ||
    `${cleanTitle} (${sector} · ${country}) vise à transformer un besoin concret du marché en une opération rentable, gouvernée et vérifiable. Mobilisation cible : ${budget.toLocaleString('fr-FR')} FCFA via ${instrument}, sous le cadre de structuration de HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914).`;

  const problem = `Sur le segment ${sector} en ${country}, les acteurs économiques font face à un déficit d’offre structurée, des coûts d’approvisionnement élevés et un manque de transparence dans l’exécution.`;
  const solution = `${cleanTitle} déploie une réponse opérationnelle directe : ${cleanIdea}`;
  const businessModel = `Revenus générés par la commercialisation directe, les prestations B2B/B2C, les contrats d’approvisionnement récurrents et les services associés, avec suivi de trésorerie par jalons.`;
  const market = `Marché cible prioritaire : ${country} avec extension progressive sur le corridor UEMOA / CEDEAO via les réseaux HORIZONXPERT, EQUIPMALL et NENYO.`;

  const milestones = [
    { phase: 'Mois 1 – 3 · Cadrage & Installation', objective: 'Validation finale du cahier des charges, sélection des fournisseurs, mise en conformité et lancement pilote.' },
    { phase: 'Mois 4 – 9 · Mise en exploitation', objective: 'Acquisition des premiers clients / commandes récurrentes, suivi mensuel des indicateurs et reporting transparent aux partenaires.' },
    { phase: 'Mois 10 – 18 · Montée en échelle', objective: 'Consolidation des marges, élargissement du catalogue/capacité et déploiement régional.' },
  ];

  const risks = [
    'Risque d’approvisionnement : atténué par la multi-qualification de fournisseurs et des conditions écrites avant engagement.',
    'Risque de trésorerie : maîtrisé par un décaissement par jalons vérifiables et une réserve de fonds de roulement de 15 %.',
    'Risque opérationnel : encadré par un reporting trimestriel et une gouvernance claire.',
  ];

  const impact = [
    'Création de valeur locale et structuration de filières productives.',
    'Création d’emplois directs et indirects qualifiés.',
    'Traçabilité financière et transparence envers les contributeurs et investisseurs.',
  ];

  const slides = [
    {
      num: 1,
      kicker: 'HORIZONXPERT · PITCH DECK INVESTISSEUR',
      title: cleanTitle,
      bullets: [
        `Secteur : ${sector} · Zone : ${country}`,
        `Financement recherché : ${budget.toLocaleString('fr-FR')} FCFA (${instrument})`,
        'Porté & structuré dans l’écosystème HORIZONXPERT (Lomé, Togo · RCCM TG-LFW-01-2025-A10-00914)',
      ],
      footer: 'Confidentiel · Présentation de structuration',
    },
    {
      num: 2,
      kicker: '01 · SYNTHÈSE EXÉCUTIVE',
      title: 'L’opportunité en 30 secondes',
      bullets: [executivePitch, `Objectif financier : ${budget.toLocaleString('fr-FR')} FCFA`, `Instrument privilégié : ${instrument}`],
      footer: cleanTitle,
    },
    {
      num: 3,
      kicker: '02 · PROBLÈME IDENTIFIÉ',
      title: 'Un besoin réel et mal servi sur le terrain',
      bullets: [problem, 'Fragmentation des fournisseurs et absence de garanties structurées.', 'Forte attente des clients professionnels et particuliers pour une offre fiable.'],
      footer: cleanTitle,
    },
    {
      num: 4,
      kicker: '03 · LA SOLUTION',
      title: 'Une offre opérationnelle, claire et évolutive',
      bullets: [solution, 'Exécution encadrée par la méthode HORIZONXPERT en 5 étapes.', 'Synergies possibles avec EQUIPMALL (sourcing/équipements) et NENYO (ancrage territorial).'],
      footer: cleanTitle,
    },
    {
      num: 5,
      kicker: '04 · MARCHÉ & POSITIONNEMENT',
      title: `Ancrage ${country} & potentiel régional`,
      bullets: [market, 'Ciblage prioritaire de segments solvables à demande récurrente.', 'Avantage compétitif fondé sur la qualité, la proximité et la fiabilité.'],
      footer: cleanTitle,
    },
    {
      num: 6,
      kicker: '05 · MODÈLE ÉCONOMIQUE',
      title: 'Création de revenus & rentabilité',
      bullets: [businessModel, 'Maîtrise des coûts fixes au démarrage grâce au déploiement par phases.', 'Suivi analytique des marges par opération et par client.'],
      footer: cleanTitle,
    },
    {
      num: 7,
      kicker: '06 · ALLOCATION DES FONDS',
      title: `Utilisation de ${budget.toLocaleString('fr-FR')} FCFA`,
      bullets: allocation.map((a) => `${a.pct}% (${a.amountXof.toLocaleString('fr-FR')} FCFA) — ${a.label}`),
      footer: cleanTitle,
    },
    {
      num: 8,
      kicker: '07 · FEUILLE DE ROUTE & JALONS',
      title: 'Plan d’exécution sur 18 mois',
      bullets: milestones.map((m) => `${m.phase} : ${m.objective}`),
      footer: cleanTitle,
    },
    {
      num: 9,
      kicker: '08 · RISQUES, GOUVERNANCE & IMPACT',
      title: 'Maîtrise des risques et création d’impact',
      bullets: [...risks.slice(0, 2), ...impact.slice(0, 2)],
      footer: cleanTitle,
    },
    {
      num: 10,
      kicker: '09 · ENTRER AU TOUR DE TABLE',
      title: 'Prochaines étapes pour soutenir ou investir',
      bullets: [
        'Accès au dossier complet et aux pièces justificatives sur demande qualifiée.',
        'Possibilité de contribution crowdfunding, co-investissement ou partenariat technique.',
        'Contact direct HORIZONXPERT : horizonxpert1@gmail.com · +228 92 36 67 89 · Lomé, Togo',
      ],
      footer: 'HORIZONXPERT · RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014',
    },
  ];

  return {
    title: cleanTitle,
    sector,
    country,
    instrument,
    budgetXof: budget,
    executivePitch,
    problem,
    solution,
    businessModel,
    market,
    allocation,
    milestones,
    risks,
    impact,
    slides,
  };
}

function downloadBlob(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


function toEmbedVideo(raw: string): { kind: 'iframe' | 'video'; src: string } | null {
  const u = raw.trim();
  if (!u) return null;
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (yt) return { kind: 'iframe', src: `https://www.youtube.com/embed/${yt[1]}` };
  const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { kind: 'iframe', src: `https://player.vimeo.com/video/${vm[1]}` };
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(u)) return { kind: 'video', src: u };
  return null;
}

export default function AiProjectPitchStudio({ seed }: { seed?: PitchSeed }) {
  const { locale } = useLanguage();
  const [title, setTitle] = useState(seed?.title || '');
  const [sector, setSector] = useState(seed?.sector || 'Équipements, industrie & infrastructures');
  const [country, setCountry] = useState('Togo · Afrique de l’Ouest');
  const [instrument, setInstrument] = useState('Crowdfunding & Co-investissement');
  const [budgetXof, setBudgetXof] = useState(String(seed?.budgetXof || 15000000));
  const [rawIdea, setRawIdea] = useState(seed?.summary || '');
  const [pitchVideoUrl, setPitchVideoUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [activeTab, setActiveTab] = useState<'pitch' | 'business_plan' | 'slides'>('pitch');
  const [slideIndex, setSlideIndex] = useState(0);
  const [dossier, setDossier] = useState<GeneratedDossier | null>(null);

  const ui = pick4(locale, {
    fr: {
      badge: 'STUDIO IA · PITCH, BUSINESS PLAN & POWERPOINT',
      heading: 'Transformez une idée ou un résumé en dossier investisseur complet.',
      lead: 'Décrivez votre projet en quelques lignes : l’IA HORIZONXPERT génère instantanément une fiche crowdfunding crédible, un plan d’affaires complet (Word/PDF) et un Pitch Deck PowerPoint de 10 slides prêt à présenter.',
      titleLabel: 'Nom du projet',
      titlePh: 'Ex. Centrale solaire & chambre froide agro-alimentaire',
      sectorLabel: 'Secteur / Pôle',
      countryLabel: 'Zone géographique',
      budgetLabel: 'Objectif de financement (FCFA)',
      instrumentLabel: 'Mode de financement visé',
      ideaLabel: 'Votre idée ou résumé (même brut)',
      ideaPh: 'Expliquez simplement votre idée, à qui elle s’adresse, ce que vous voulez acheter ou construire et comment le projet génère des revenus…',
      generateBtn: 'Générer Pitch + Business Plan + PowerPoint',
      generating: 'Structuration IA en cours…',
      tabPitch: 'Fiche Pitch & Crowdfunding',
      tabBp: 'Plan d’affaires complet',
      tabSlides: 'Pitch Deck (10 slides)',
      dlWord: 'Télécharger Business Plan (.doc)',
      dlDeck: 'Télécharger PowerPoint / Deck (.html 16:9)',
      printPdf: 'Imprimer / Exporter PDF',
      prevSlide: 'Slide précédent',
      nextSlide: 'Slide suivant',
    },
    en: {
      badge: 'AI STUDIO · PITCH, BUSINESS PLAN & POWERPOINT',
      heading: 'Turn any raw idea or summary into a complete investor dossier.',
      lead: 'Describe your project in a few lines: HORIZONXPERT AI instantly generates a credible crowdfunding pitch, a full Business Plan (Word/PDF) and a 10-slide PowerPoint Pitch Deck ready to present.',
      titleLabel: 'Project title',
      titlePh: 'e.g. Solar Cold Storage & Agro-Processing Hub',
      sectorLabel: 'Sector / Pillar',
      countryLabel: 'Target geography',
      budgetLabel: 'Funding target (XOF)',
      instrumentLabel: 'Target financing mode',
      ideaLabel: 'Your idea or summary (even rough)',
      ideaPh: 'Simply explain your idea, target customers, equipment or build needs, and how the project generates revenue…',
      generateBtn: 'Generate Pitch + Business Plan + PowerPoint',
      generating: 'AI structuring in progress…',
      tabPitch: 'Pitch & Crowdfunding Brief',
      tabBp: 'Full Business Plan',
      tabSlides: 'Pitch Deck (10 slides)',
      dlWord: 'Download Business Plan (.doc)',
      dlDeck: 'Download PowerPoint / Deck (.html 16:9)',
      printPdf: 'Print / Export PDF',
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
    },
    es: {
      badge: 'ESTUDIO IA · PITCH, PLAN DE NEGOCIO Y POWERPOINT',
      heading: 'Convierta una idea o resumen en un expediente inversor completo.',
      lead: 'Describa su proyecto en pocas líneas: la IA de HORIZONXPERT genera al instante una ficha de crowdfunding creíble, un plan de negocio completo (Word/PDF) y un Pitch Deck de 10 diapositivas.',
      titleLabel: 'Nombre del proyecto',
      titlePh: 'Ej. Central solar y cámara frigorífica agroalimentaria',
      sectorLabel: 'Sector / Polo',
      countryLabel: 'Zona geográfica',
      budgetLabel: 'Objetivo de financiación (FCFA)',
      instrumentLabel: 'Modalidad de financiación',
      ideaLabel: 'Su idea o resumen',
      ideaPh: 'Explique su idea, público objetivo, qué desea financiar y cómo generará ingresos el proyecto…',
      generateBtn: 'Generar Pitch + Plan de Negocio + PowerPoint',
      generating: 'Estructurando con IA…',
      tabPitch: 'Ficha Pitch y Crowdfunding',
      tabBp: 'Plan de negocio completo',
      tabSlides: 'Pitch Deck (10 diapositivas)',
      dlWord: 'Descargar Plan de Negocio (.doc)',
      dlDeck: 'Descargar PowerPoint / Deck (.html 16:9)',
      printPdf: 'Imprimir / Exportar PDF',
      prevSlide: 'Anterior',
      nextSlide: 'Siguiente',
    },
    pt: {
      badge: 'ESTÚDIO IA · PITCH, PLANO DE NEGÓCIOS E POWERPOINT',
      heading: 'Transforme uma ideia ou resumo num dossiê investidor completo.',
      lead: 'Descreva o seu projeto em poucas linhas: a IA da HORIZONXPERT gera de imediato uma ficha de crowdfunding credível, um plano de negócios completo (Word/PDF) e um Pitch Deck de 10 slides.',
      titleLabel: 'Nome do projeto',
      titlePh: 'Ex. Central solar e câmara fria agroalimentar',
      sectorLabel: 'Setor / Polo',
      countryLabel: 'Zona geográfica',
      budgetLabel: 'Objetivo de financiamento (FCFA)',
      instrumentLabel: 'Modalidade de financiamento',
      ideaLabel: 'A sua ideia ou resumo',
      ideaPh: 'Explique a sua ideia, clientes-alvo, o que pretende financiar e como o projeto gera receitas…',
      generateBtn: 'Gerar Pitch + Plano de Negócios + PowerPoint',
      generating: 'A estruturar com IA…',
      tabPitch: 'Ficha Pitch e Crowdfunding',
      tabBp: 'Plano de negócios completo',
      tabSlides: 'Pitch Deck (10 slides)',
      dlWord: 'Transferir Plano de Negócios (.doc)',
      dlDeck: 'Transferir PowerPoint / Deck (.html 16:9)',
      printPdf: 'Imprimir / Exportar PDF',
      prevSlide: 'Anterior',
      nextSlide: 'Seguinte',
    },
  });

  async function handleGenerate(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    let aiText = '';
    try {
      const r = await supabase?.functions.invoke('hx-ecosystem-gateway', {
        body: {
          action: 'ai_assist',
          prompt: `Langue: ${locale}. Rédige en 4 phrases professionnelles, crédibles et orientées investisseurs un résumé exécutif pour le projet "${title}" (${sector}, ${country}, objectif ${budgetXof} FCFA, mode ${instrument}). Résumé fourni : ${rawIdea}`,
        },
      });
      aiText = r?.data?.text || '';
    } catch {}
    const built = buildStructuredDossier(
      title,
      sector,
      country,
      instrument,
      Number(budgetXof),
      rawIdea,
      aiText
    );
    setDossier(built);
    setSlideIndex(0);
    setBusy(false);
  }

  function exportBusinessPlanWord() {
    if (!dossier) return;
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${dossier.title} — Business Plan</title>
    <style>body{font-family:Calibri,Arial,sans-serif;color:#111827;line-height:1.55;max-width:820px;margin:24px auto;padding:0 16px}
    h1{color:#071B3A;border-bottom:3px solid #C8943E;padding-bottom:8px}h2{color:#087A5B;margin-top:22px}
    table{width:100%;border-collapse:collapse;margin:12px 0}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left}th{background:#071B3A;color:#fff}</style></head>
    <body>
      <h1>PLAN D’AFFAIRES — ${dossier.title}</h1>
      <p><strong>Secteur :</strong> ${dossier.sector} · <strong>Zone :</strong> ${dossier.country}<br/>
      <strong>Financement cible :</strong> ${dossier.budgetXof.toLocaleString('fr-FR')} FCFA (${dossier.instrument})<br/>
      <strong>Cadre de structuration :</strong> HORIZONXPERT · Lomé, Togo · RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014</p>
      <h2>1. Résumé exécutif</h2><p>${dossier.executivePitch}</p>
      <h2>2. Problème & Solution</h2><p><strong>Problème :</strong> ${dossier.problem}</p><p><strong>Solution :</strong> ${dossier.solution}</p>
      <h2>3. Marché & Modèle économique</h2><p>${dossier.market}</p><p>${dossier.businessModel}</p>
      <h2>4. Allocation budgétaire (${dossier.budgetXof.toLocaleString('fr-FR')} FCFA)</h2>
      <table><tr><th>Poste</th><th>Part</th><th>Montant (FCFA)</th></tr>
      ${dossier.allocation.map((a) => `<tr><td>${a.label}</td><td>${a.pct}%</td><td>${a.amountXof.toLocaleString('fr-FR')}</td></tr>`).join('')}
      </table>
      <h2>5. Feuille de route & Jalons</h2><ul>${dossier.milestones.map((m) => `<li><strong>${m.phase} :</strong> ${m.objective}</li>`).join('')}</ul>
      <h2>6. Risques & Garde-fous</h2><ul>${dossier.risks.map((r) => `<li>${r}</li>`).join('')}</ul>
      <h2>7. Impact attendu</h2><ul>${dossier.impact.map((i) => `<li>${i}</li>`).join('')}</ul>
    </body></html>`;
    downloadBlob(`${dossier.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-business-plan.doc`, html, 'application/msword;charset=utf-8');
  }

  function exportPitchDeckSlides() {
    if (!dossier) return;
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${dossier.title} — Pitch Deck</title>
    <style>
      *{box-sizing:border-box}body{margin:0;font-family:Inter,Arial,sans-serif;background:#071B3A;color:#fff}
      .slide{min-height:100vh;padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between;page-break-after:always;border-bottom:4px solid #C8943E;background:linear-gradient(135deg,#071B3A 0%,#0F2C59 100%)}
      .kicker{color:#E3BC73;font-weight:700;letter-spacing:.12em;font-size:13px;text-transform:uppercase}
      h1{font-size:40px;margin:14px 0 24px;line-height:1.15;max-width:920px}
      ul{font-size:21px;line-height:1.65;max-width:920px;padding-left:24px}li{margin-bottom:12px}
      .foot{display:flex;justify-content:space-between;font-size:13px;color:#cbd5e1;border-top:1px solid rgba(255,255,255,.18);padding-top:14px}
      @media print{.slide{height:100vh;border-bottom:none}}
    </style></head><body>
    ${dossier.slides
      .map(
        (s) => `<section class="slide">
          <div><div class="kicker">${s.kicker}</div><h1>${s.title}</h1><ul>${s.bullets.map((b) => `<li>${b}</li>`).join('')}</ul></div>
          <div class="foot"><span>${s.footer}</span><span>Slide ${s.num} / ${dossier.slides.length}</span></div>
        </section>`
      )
      .join('')}
    </body></html>`;
    downloadBlob(`${dossier.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-pitch-deck-10-slides.html`, html, 'text/html;charset=utf-8');
  }

  const currentSlide = useMemo(() => (dossier ? dossier.slides[slideIndex] || dossier.slides[0] : null), [dossier, slideIndex]);

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <div className="hx-v4-card" style={{ borderTop: '4px solid #C8943E', background: '#FFFFFF' }}>
        <span className="eyebrow" style={{ color: '#087A5B' }}>
          <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {ui.badge}
        </span>
        <h2 style={{ margin: '6px 0 8px', color: '#071B3A' }}>{ui.heading}</h2>
        <p style={{ margin: '0 0 18px', color: '#34445A' }}>{ui.lead}</p>
          <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 8, background: '#F7F5EF', border: '1px solid #C8943E', color: '#071B3A', padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700 }}>
            <span>{locale === 'fr' ? 'Mode : Moteur structuré par modèles (local) · API IA générative prête via Edge Function' : 'Mode: Structured local template engine · Generative AI API ready via Edge Function'}</span>
          </div>

        <form onSubmit={handleGenerate} style={{ display: 'grid', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
            <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
              {ui.titleLabel}
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={ui.titlePh}
                style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #D4DCE6', fontSize: 14 }}
              />
            </label>
            <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
              {ui.sectorLabel}
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #D4DCE6', fontSize: 14, background: '#fff' }}
              >
                <option>Commerce, sourcing & approvisionnement</option>
                <option>Équipements, industrie & infrastructures</option>
                <option>Agro-industrie & chaînes de valeur</option>
                <option>Conseil, ingénierie & solutions numériques</option>
                <option>Projets territoriaux & développement économique</option>
                <option>Représentation commerciale & distribution</option>
              </select>
            </label>
            <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
              {ui.budgetLabel}
              <input
                type="number"
                min={500000}
                step={500000}
                value={budgetXof}
                onChange={(e) => setBudgetXof(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #D4DCE6', fontSize: 14 }}
              />
            </label>
            <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
              {ui.countryLabel}
              <input
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #D4DCE6', fontSize: 14 }}
              />
            </label>
            <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
              {ui.instrumentLabel}
              <select
                value={instrument}
                onChange={(e) => setInstrument(e.target.value)}
                style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #D4DCE6', fontSize: 14, background: '#fff' }}
              >
                <option>Crowdfunding & Co-investissement</option>
                <option>Financement de projet</option>
                <option>Financement d’équipements</option>
                <option>Investissement en capital</option>
                <option>Subvention / Programme d’appui</option>
              </select>
            </label>
          </div>

          <label style={{ display: 'grid', gap: 6, gridColumn: '1 / -1' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
                {locale === 'fr' ? 'Vidéo de présentation du pitch (YouTube, Vimeo ou MP4 — recommandé)' : 'Pitch presentation video (YouTube, Vimeo or MP4 — recommended)'}
              </span>
              <input
                type="url"
                value={pitchVideoUrl}
                onChange={(e) => setPitchVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... ou https://.../pitch.mp4"
                style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }}
              />
            </label>
            <label style={{ display: 'grid', gap: 6, fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
            {ui.ideaLabel}
            <textarea
              required
              rows={4}
              value={rawIdea}
              onChange={(e) => setRawIdea(e.target.value)}
              placeholder={ui.ideaPh}
              style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #D4DCE6', fontSize: 14, resize: 'vertical' }}
            />
          </label>

          <div>
            <button type="submit" disabled={busy} className="button button-champagne">
              <Wand2 size={16} />
              {busy ? ui.generating : ui.generateBtn}
            </button>
          </div>
        </form>
      </div>

      {dossier && (
        <div className="hx-v4-card" style={{ background: '#FFFFFF', borderColor: '#C8943E' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className={`hx-v4-filter-btn ${activeTab === 'pitch' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('pitch')}
              >
                <FileText size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                {ui.tabPitch}
              </button>
              <button
                type="button"
                className={`hx-v4-filter-btn ${activeTab === 'business_plan' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('business_plan')}
              >
                <FileSpreadsheet size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                {ui.tabBp}
              </button>
              <button
                type="button"
                className={`hx-v4-filter-btn ${activeTab === 'slides' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('slides')}
              >
                <Presentation size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                {ui.tabSlides}
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="button" className="button button-small" onClick={exportBusinessPlanWord}>
                <Download size={14} /> {ui.dlWord}
              </button>
              <button type="button" className="button button-small button-champagne" onClick={exportPitchDeckSlides}>
                <Presentation size={14} /> {ui.dlDeck}
              </button>
              <button type="button" className="hx-v4-filter-btn" onClick={() => window.print()}>
                <Printer size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} /> {ui.printPdf}
              </button>
            </div>
          </div>

          {activeTab === 'pitch' && (() => {
              const embed = toEmbedVideo(pitchVideoUrl);
              return embed ? (
                <div style={{ marginBottom: 16, borderRadius: 14, overflow: 'hidden', border: '1px solid #E4E8ED', background: '#071B3A' }}>
                  <div style={{ padding: '8px 14px', color: '#C8943E', fontSize: 12, fontWeight: 800 }}>
                    {locale === 'fr' ? 'VIDÉO DE PRÉSENTATION DU PITCH' : 'PITCH PRESENTATION VIDEO'}
                  </div>
                  {embed.kind === 'iframe' ? (
                    <iframe src={embed.src} title="Pitch Video" style={{ width: '100%', aspectRatio: '16 / 9', border: 0, display: 'block' }} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                  ) : (
                    <video src={embed.src} controls style={{ width: '100%', maxHeight: 380, display: 'block', background: '#000' }} />
                  )}
                </div>
              ) : null;
            })()}
            {activeTab === 'pitch' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <div style={{ background: '#F7F5EF', padding: 16, borderRadius: 12, borderLeft: '4px solid #087A5B' }}>
                <strong style={{ color: '#071B3A', display: 'block', marginBottom: 6 }}>{dossier.title}</strong>
                <p style={{ margin: 0, color: '#34445A', lineHeight: 1.6 }}>{dossier.executivePitch}</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }}>
                <div style={{ background: '#F8FAFC', padding: 14, borderRadius: 12, border: '1px solid #E4E8ED' }}>
                  <strong style={{ color: '#071B3A' }}>Problème</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13.5, color: '#34445A' }}>{dossier.problem}</p>
                </div>
                <div style={{ background: '#F8FAFC', padding: 14, borderRadius: 12, border: '1px solid #E4E8ED' }}>
                  <strong style={{ color: '#087A5B' }}>Solution</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13.5, color: '#34445A' }}>{dossier.solution}</p>
                </div>
                <div style={{ background: '#F8FAFC', padding: 14, borderRadius: 12, border: '1px solid #E4E8ED' }}>
                  <strong style={{ color: '#071B3A' }}>Modèle économique</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13.5, color: '#34445A' }}>{dossier.businessModel}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'business_plan' && (
            <div style={{ display: 'grid', gap: 14, color: '#34445A', fontSize: 14, lineHeight: 1.6 }}>
              <h3 style={{ margin: 0, color: '#071B3A' }}>Plan d’affaires structuré — {dossier.title}</h3>
              <p style={{ margin: 0 }}>{dossier.executivePitch}</p>
              <div>
                <strong style={{ color: '#071B3A' }}>Allocation des {dossier.budgetXof.toLocaleString('fr-FR')} FCFA :</strong>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                  {dossier.allocation.map((a) => (
                    <li key={a.label}>
                      <strong>{a.pct}% ({a.amountXof.toLocaleString('fr-FR')} FCFA)</strong> — {a.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <strong style={{ color: '#071B3A' }}>Jalons d’exécution :</strong>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                  {dossier.milestones.map((m) => (
                    <li key={m.phase}>
                      <strong>{m.phase} :</strong> {m.objective}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <strong style={{ color: '#071B3A' }}>Garde-fous & Maîtrise des risques :</strong>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                  {dossier.risks.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'slides' && currentSlide && (
            <div style={{ display: 'grid', gap: 14 }}>
              <div
                style={{
                  background: 'linear-gradient(135deg, #071B3A 0%, #0F2C59 100%)',
                  color: '#FFFFFF',
                  borderRadius: 16,
                  padding: '28px 24px',
                  minHeight: 280,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderBottom: '4px solid #C8943E',
                }}
              >
                <div>
                  <span style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: '0.1em', color: '#E3BC73' }}>
                    {currentSlide.kicker}
                  </span>
                  <h3 style={{ color: '#FFFFFF', fontSize: 22, margin: '8px 0 14px' }}>{currentSlide.title}</h3>
                  <ul style={{ margin: 0, paddingLeft: 18, color: 'rgba(255,255,255,0.92)', lineHeight: 1.65 }}>
                    {currentSlide.bullets.map((b) => (
                      <li key={b} style={{ marginBottom: 6 }}>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255,255,255,0.72)', marginTop: 18, borderTop: '1px solid rgba(255,255,255,0.16)', paddingTop: 10 }}>
                  <span>{currentSlide.footer}</span>
                  <span>
                    Slide {currentSlide.num} / {dossier.slides.length}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  type="button"
                  className="hx-v4-filter-btn"
                  disabled={slideIndex === 0}
                  onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={15} style={{ verticalAlign: 'middle' }} /> {ui.prevSlide}
                </button>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
                  {slideIndex + 1} / {dossier.slides.length}
                </span>
                <button
                  type="button"
                  className="hx-v4-filter-btn"
                  disabled={slideIndex === dossier.slides.length - 1}
                  onClick={() => setSlideIndex((i) => Math.min(dossier.slides.length - 1, i + 1))}
                >
                  {ui.nextSlide} <ChevronRight size={15} style={{ verticalAlign: 'middle' }} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
