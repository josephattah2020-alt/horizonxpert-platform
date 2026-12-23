import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Flame,
  Globe2,
  Play,
  Plus,
  Save,
  Share2,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Video,
  Volume2,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
const getSb = () => { if (!supabase) throw new Error('offline'); return supabase; };

interface RewardTier {
  id: string;
  amount: number;
  title: string;
  perk: string;
}

interface AllocationRow {
  label: string;
  pct: number;
}

interface PitchSlide {
  num: number;
  kicker: string;
  title: string;
  bullets: string[];
  narration: string;
}

interface CampaignRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  country: string;
  currency: string;
  funding_type: string;
  organizer_name: string;
  goal_amount: number;
  raised_amount: number;
  backers_count: number;
  days_left: number;
  video_url: string;
  cover_image_url: string;
  summary: string;
  problem_text: string;
  solution_text: string;
  pitch_script_5min: string;
  rewards_json: RewardTier[];
  allocation_json: AllocationRow[];
  slides_json: PitchSlide[];
  is_published: boolean;
}

const LS_CAMPAIGNS = 'hx_v6_crowdfunding_pitch_decks';

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `projet-${Date.now()}`
  );
}

function extractReadableTextFromPdfBytes(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let raw = '';
  const limit = Math.min(bytes.length, 600000);
  for (let i = 0; i < limit; i++) {
    const c = bytes[i];
    if ((c >= 32 && c <= 126) || c === 10 || c === 13 || (c >= 192 && c <= 255)) {
      raw += String.fromCharCode(c);
    } else {
      raw += ' ';
    }
  }
  const parenMatches = raw.match(/\(([^()]{4,180})\)/g) || [];
  const cleaned = parenMatches
    .map((m) => m.slice(1, -1).replace(/\\[nrt]/g, ' ').replace(/\\([()\\])/g, '$1'))
    .filter((s) => /[a-zA-ZÀ-ÿ]{3,}/.test(s) && !/^(PDF|Obj|Type|Font|Filter|FlateDecode)/i.test(s))
    .join(' ');
  const fallbackLines = raw
    .split(/[\r\n]+/)
    .map((l) => l.trim())
    .filter((l) => l.length > 24 && /[a-zA-ZÀ-ÿ]{4,}/.test(l) && !/[<>[\]{}/\\]{3,}/.test(l))
    .slice(0, 60)
    .join('\n');
  return (cleaned.length > 140 ? cleaned : fallbackLines).replace(/\s{2,}/g, ' ').trim();
}

function buildPitchSlidesAndScript(
  title: string,
  subtitle: string,
  country: string,
  currency: string,
  goalAmount: number,
  problem: string,
  solution: string,
  summary: string,
  rewards: RewardTier[],
  allocation: AllocationRow[]
): { slides: PitchSlide[]; script: string } {
  const fmtGoal = `${Math.round(goalAmount).toLocaleString('fr-FR')} ${currency}`;
  const allocText = allocation.map((a) => `${a.label} (${a.pct}%)`).join(', ');
  const rewardText = rewards.slice(0, 3).map((r) => `${r.title} dès ${r.amount.toLocaleString('fr-FR')} ${currency}`).join(' ; ');

  const slides: PitchSlide[] = [
    {
      num: 1,
      kicker: 'ACTE 1 · ACCROCHE & VISION (0:00 – 0:45)',
      title: title || 'Projet HORIZONXPERT',
      bullets: [
        subtitle || 'Une initiative structurée à fort impact réel en Afrique de l’Ouest.',
        `Zone de déploiement : ${country} · Porté par HORIZONXPERT.`,
        `Objectif de la campagne : ${fmtGoal}.`,
      ],
      narration: `Bonjour à toutes et à tous. Je vous présente ${title || 'notre projet'}, une initiative portée par HORIZONXPERT depuis ${country}. ${subtitle || summary}. Aujourd'hui, nous lançons cette campagne participative avec un objectif clair de ${fmtGoal}.`,
    },
    {
      num: 2,
      kicker: 'ACTE 2 · LE PROBLÈME CONCRET (0:45 – 1:30)',
      title: 'Pourquoi agir maintenant ?',
      bullets: [
        problem || 'Un besoin concret mal couvert sur le terrain par les solutions actuelles.',
        'Coûts cachés, manque d’équipements fiables et accès limité aux circuits structurés.',
        'Demande croissante confirmée auprès des ménages, PME et professionnels locaux.',
      ],
      narration: `Sur le terrain, le constat est sans appel. ${problem || 'Les acteurs locaux font face à un déficit d’infrastructures et de solutions fiables.'} C'est précisément ce verrou que nous levons de manière durable.`,
    },
    {
      num: 3,
      kicker: 'ACTE 3 · NOTRE SOLUTION OPÉRATIONNELLE (1:30 – 2:30)',
      title: 'La réponse concrète sur le terrain',
      bullets: [
        solution || summary || 'Mise en œuvre d’une solution éprouvée, mesurable et immédiatement déployable.',
        'Exécution adossée aux infrastructures digitales et logistiques HORIZONXPERT.',
        'Suivi transparent des étapes et rapports réguliers aux contributeurs.',
      ],
      narration: `Notre solution est directe et opérationnelle : ${solution || summary}. Nous ne partons pas d'une simple idée théorique, mais d'une organisation structurée capable de livrer rapidement et de rendre compte à chaque étape.`,
    },
    {
      num: 4,
      kicker: 'ACTE 4 · BUDGET & AFFECTATION DES FONDS (2:30 – 3:30)',
      title: `Utilisation transparente de ${fmtGoal}`,
      bullets: allocation.map((a) => `${a.label} : ${a.pct}% (${Math.round((goalAmount * a.pct) / 100).toLocaleString('fr-FR')} ${currency})`),
      narration: `Chaque franc mobilisé a une destination précise. Sur notre objectif de ${fmtGoal}, voici la répartition : ${allocText}. Aucun fonds n'est dispersé sans jalon vérifiable.`,
    },
    {
      num: 5,
      kicker: 'ACTE 5 · PALIERS & CONTREPARTIES (3:30 – 4:15)',
      title: 'Comment participer dès aujourd’hui',
      bullets: rewards.map((r) => `${r.title} (${r.amount.toLocaleString('fr-FR')} ${currency}) — ${r.perk}`),
      narration: `Vous pouvez soutenir cette campagne dès aujourd'hui selon vos moyens : ${rewardText || 'par don libre, précommande ou sponsoring partenaire'}. Chaque contribution accélère concrètement le lancement.`,
    },
    {
      num: 6,
      kicker: 'ACTE 6 · APPEL À L’ACTION (4:15 – 5:00)',
      title: 'Rejoignez les pionniers du projet',
      bullets: [
        'Contribuez ou précommandez en quelques secondes sur le portail HORIZONXPERT.',
        'Partagez la campagne sur WhatsApp, LinkedIn et Facebook pour amplifier l’impact.',
        'Contact direct : horizonxpert1@gmail.com · +228 92 36 67 89.',
      ],
      narration: `Ensemble, nous pouvons transformer ce projet en réussite durable dès cette année. Choisissez votre palier de soutien, partagez cette campagne autour de vous, et bâtissons l'avenir avec HORIZONXPERT. Merci pour votre confiance.`,
    },
  ];

  const script = slides.map((s) => `[${s.kicker}]\n${s.narration}`).join('\n\n');
  return { slides, script };
}

function getEmbedVideoUrl(rawUrl: string): string | null {
  const u = rawUrl.trim();
  if (!u) return null;
  const ytMatch = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimeoMatch = u.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}

export default function HxCrowdfundingPitchEngine() {
  const [campaigns, setCampaigns] = useState<CampaignRecord[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const [title, setTitle] = useState('Déploiement Hub Logistique & Équipements EQUIPMALL Lomé–Bamako');
  const [subtitle, setSubtitle] = useState('Accélérer l’approvisionnement en équipements professionnels en Afrique de l’Ouest.');
  const [category, setCategory] = useState('Commerce, Industrie & Équipements');
  const [country, setCountry] = useState('Togo & Mali');
  const [currency, setCurrency] = useState('XOF');
  const [fundingType, setFundingType] = useState('recompense');
  const [organizerName, setOrganizerName] = useState('HORIZONXPERT · Sefa Kossi Joseph ATTAH');
  const [goalAmount, setGoalAmount] = useState<number>(15000000);
  const [raisedAmount, setRaisedAmount] = useState<number>(0);
  const [backersCount, setBackersCount] = useState<number>(0);
  const [daysLeft, setDaysLeft] = useState<number>(45);
  const [videoUrl, setVideoUrl] = useState('');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [summary, setSummary] = useState(
    'Ce projet finance l’acquisition d’un stock tampon d’équipements prioritaires et le renforcement du corridor logistique Lomé–Bamako pour livrer les PME plus vite.'
  );
  const [problemText, setProblemText] = useState(
    'Les PME et artisans perdent des semaines et paient des surcoûts importants faute de stock local vérifié et de logistique transparente.'
  );
  const [solutionText, setSolutionText] = useState(
    'Un approvisionnement groupé piloté par HORIZONXPERT et distribué via EQUIPMALL avec suivi en temps réel et garantie qualité.'
  );
  const [rewards, setRewards] = useState<RewardTier[]>([
    { id: 'r1', amount: 10000, title: 'Supporter Pionnier', perk: 'Remerciement officiel + accès prioritaire aux rapports d’avancement.' },
    { id: 'r2', amount: 50000, title: 'Pack Précommande Pro', perk: 'Bon d’achat / précommande prioritaire avec remise partenaire de lancement.' },
    { id: 'r3', amount: 250000, title: 'Sponsor Entreprise', perk: 'Mise en avant de votre marque sur le portail HORIZONXPERT + rapport trimestriel.' },
  ]);
  const [allocation] = useState<AllocationRow[]>([
    { label: 'Équipements, stock & infrastructure', pct: 50 },
    { label: 'Logistique, opérations & terrain', pct: 25 },
    { label: 'Marketing digital, SEO & acquisition', pct: 15 },
    { label: 'Réserve de sécurité & conformité', pct: 10 },
  ]);
  const [isPublished, setIsPublished] = useState(true);

  const [pdfNotice, setPdfNotice] = useState('');
  const [saveNotice, setSaveNotice] = useState('');
  const [slideIdx, setSlideIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [utmSource, setUtmSource] = useState('whatsapp');
  const [utmCampaign, setUtmCampaign] = useState('lancement_2026');
  const [copyMsg, setCopyMsg] = useState('');
  const autoAdvanceRef = useRef(autoAdvance);
  autoAdvanceRef.current = autoAdvance;

  const { slides, script } = useMemo(
    () =>
      buildPitchSlidesAndScript(
        title,
        subtitle,
        country,
        currency,
        goalAmount,
        problemText,
        solutionText,
        summary,
        rewards,
        allocation
      ),
    [title, subtitle, country, currency, goalAmount, problemText, solutionText, summary, rewards, allocation]
  );

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data, error } = await getSb()
          .from('hx_crowdfunding_pitch_decks')
          .select('*')
          .order('updated_at', { ascending: false });
        if (!error && data && mounted) {
          setCampaigns(data as CampaignRecord[]);
          return;
        }
      } catch {
        // fallback
      }
      try {
        const raw = localStorage.getItem(LS_CAMPAIGNS);
        if (raw && mounted) setCampaigns(JSON.parse(raw));
      } catch {
        // ignore
      }
    })();
    return () => {
      mounted = false;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const syncCampaigns = (next: CampaignRecord[]) => {
    setCampaigns(next);
    try {
      localStorage.setItem(LS_CAMPAIGNS, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfNotice(`Analyse de ${file.name} en cours...`);
    try {
      let extracted = '';
      if (file.name.toLowerCase().endsWith('.pdf')) {
        const buf = await file.arrayBuffer();
        extracted = extractReadableTextFromPdfBytes(buf);
      } else {
        extracted = await file.text();
      }
      const cleanName = file.name.replace(/\.(pdf|txt|md)$/i, '').replace(/[_-]+/g, ' ').trim();
      if (cleanName) setTitle(cleanName);
      if (extracted && extracted.length > 40) {
        const sentences = extracted.split(/(?<=[.!?])\s+/).filter((s) => s.length > 20);
        setSummary(sentences.slice(0, 3).join(' ').slice(0, 420));
        if (sentences[3]) setProblemText(sentences.slice(3, 5).join(' ').slice(0, 320));
        if (sentences[5]) setSolutionText(sentences.slice(5, 8).join(' ').slice(0, 360));
        const numMatch = extracted.match(/(\d[\d\s.,]{4,12})\s*(FCFA|XOF|EUR|USD)/i);
        if (numMatch) {
          const parsedGoal = Number(numMatch[1].replace(/[^\d]/g, ''));
          if (parsedGoal >= 100000) setGoalAmount(parsedGoal);
        }
        setPdfNotice(`Document « ${file.name} » analysé : fiche GoFundMe, diaporama 6 slides et script pitch 5 min générés automatiquement.`);
      } else {
        setPdfNotice(
          `Titre récupéré depuis « ${file.name} ». Ce PDF semble scanné ou compressé : collez 5 lignes de résumé ci-dessous pour générer instantanément les 6 slides et la voix off.`
        );
      }
    } catch {
      setPdfNotice('Impossible de lire le fichier automatiquement. Collez simplement votre résumé dans les champs ci-dessous.');
    }
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakSlide = (idx: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setCopyMsg('La synthèse vocale n’est pas disponible sur ce navigateur.');
      return;
    }
    window.speechSynthesis.cancel();
    const target = slides[idx];
    if (!target) return;
    setSlideIdx(idx);
    const utter = new SpeechSynthesisUtterance(target.narration);
    utter.lang = 'fr-FR';
    utter.rate = 0.98;
    utter.onend = () => {
      if (autoAdvanceRef.current && idx + 1 < slides.length) {
        speakSlide(idx + 1);
      } else {
        setIsSpeaking(false);
      }
    };
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const handleSaveCampaign = async () => {
    const slug = slugify(title);
    const payload = {
      slug,
      title: title.trim(),
      subtitle: subtitle.trim(),
      category,
      country,
      currency,
      funding_type: fundingType,
      organizer_name: organizerName,
      goal_amount: Number(goalAmount) || 0,
      raised_amount: Number(raisedAmount) || 0,
      backers_count: Number(backersCount) || 0,
      days_left: Number(daysLeft) || 30,
      video_url: videoUrl.trim(),
      cover_image_url: coverImageUrl.trim(),
      summary: summary.trim(),
      problem_text: problemText.trim(),
      solution_text: solutionText.trim(),
      pitch_script_5min: script,
      rewards_json: rewards,
      allocation_json: allocation,
      slides_json: slides,
      is_published: isPublished,
      updated_at: new Date().toISOString(),
    };

    try {
      if (activeId && !activeId.startsWith('local-')) {
        const { data, error } = await getSb()
          .from('hx_crowdfunding_pitch_decks')
          .update(payload)
          .eq('id', activeId)
          .select('*')
          .single();
        if (!error && data) {
          syncCampaigns(campaigns.map((c) => (c.id === activeId ? (data as CampaignRecord) : c)));
          setSaveNotice('Campagne mise à jour dans Supabase.');
          return;
        }
      } else {
        const { data, error } = await getSb()
          .from('hx_crowdfunding_pitch_decks')
          .upsert(payload, { onConflict: 'slug' })
          .select('*')
          .single();
        if (!error && data) {
          const rec = data as CampaignRecord;
          setActiveId(rec.id);
          syncCampaigns([rec, ...campaigns.filter((c) => c.id !== rec.id)]);
          setSaveNotice('Campagne enregistrée et synchronisée avec Supabase.');
          return;
        }
      }
    } catch {
      // fallback local
    }

    const localRec: CampaignRecord = { id: activeId || `local-${Date.now()}`, ...payload };
    setActiveId(localRec.id);
    syncCampaigns([localRec, ...campaigns.filter((c) => c.id !== localRec.id)]);
    setSaveNotice('Campagne enregistrée en local (exécutez le SQL V6.0 dans Supabase pour la rendre publique en ligne).');
  };

  const loadCampaign = (c: CampaignRecord) => {
    setActiveId(c.id);
    setTitle(c.title);
    setSubtitle(c.subtitle || '');
    setCategory(c.category || 'Innovation');
    setCountry(c.country || 'Togo');
    setCurrency(c.currency || 'XOF');
    setFundingType(c.funding_type || 'recompense');
    setOrganizerName(c.organizer_name || 'HORIZONXPERT');
    setGoalAmount(Number(c.goal_amount) || 0);
    setRaisedAmount(Number(c.raised_amount) || 0);
    setBackersCount(Number(c.backers_count) || 0);
    setDaysLeft(Number(c.days_left) || 30);
    setVideoUrl(c.video_url || '');
    setCoverImageUrl(c.cover_image_url || '');
    setSummary(c.summary || '');
    setProblemText(c.problem_text || '');
    setSolutionText(c.solution_text || '');
    if (Array.isArray(c.rewards_json) && c.rewards_json.length > 0) setRewards(c.rewards_json);
    setIsPublished(Boolean(c.is_published));
    setSaveNotice(`Campagne « ${c.title} » chargée pour édition.`);
  };

  const deleteCampaign = async (id: string) => {
    try {
      if (!id.startsWith('local-')) {
        await getSb().from('hx_crowdfunding_pitch_decks').delete().eq('id', id);
      }
    } catch {
      // ignore
    }
    syncCampaigns(campaigns.filter((c) => c.id !== id));
    if (activeId === id) setActiveId(null);
    setSaveNotice('Campagne supprimée.');
  };

  const campaignUrl = `https://horizonxpert-portal.phattah6.workers.dev/crowdfunding?campaign=${encodeURIComponent(
    slugify(title)
  )}&utm_source=${encodeURIComponent(utmSource)}&utm_medium=social&utm_campaign=${encodeURIComponent(utmCampaign)}`;

  const socialPost = `🚀 ${title}\n${subtitle}\n🎯 Objectif : ${Math.round(goalAmount).toLocaleString('fr-FR')} ${currency} (${country})\n👉 Découvrez le projet, le pitch et soutenez la campagne : ${campaignUrl}`;

  const pushGtmShareEvent = (channel: string) => {
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: 'hx_campaign_share', channel, campaign_slug: slugify(title) });
    }
  };

  const copyText = async (txt: string, label: string) => {
    try {
      await navigator.clipboard.writeText(txt);
      setCopyMsg(`${label} copié.`);
    } catch {
      setCopyMsg('Copie bloquée par le navigateur.');
    }
  };

  const progressPct = goalAmount > 0 ? Math.min(100, Math.round((raisedAmount / goalAmount) * 100)) : 0;
  const embedVideo = getEmbedVideoUrl(videoUrl);
  const currentSlide = slides[slideIdx] || slides[0];

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      {/* En-tête Studio V6.0 */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #0f766e 100%)',
          color: '#ffffff',
          borderRadius: 18,
          padding: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 700, color: '#99f6e4', textTransform: 'uppercase' }}>
          <Flame size={15} /> Studio Crowdfunding GoFundMe · PDF → Pitch IA & Campagnes (V6.0)
        </div>
        <h2 style={{ margin: '6px 0', fontSize: 22, fontWeight: 800 }}>
          Importez un PDF de projet, générez la fiche complète, le diaporama narré (≤ 5 min) et les campagnes sociales
        </h2>
        <label
          style={{
            marginTop: 10,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#ffffff',
            color: '#0f172a',
            padding: '10px 16px',
            borderRadius: 12,
            fontWeight: 800,
            fontSize: 13.5,
            cursor: 'pointer',
          }}
        >
          <Upload size={16} /> Importer un PDF / TXT / Markdown de projet
          <input type="file" accept=".pdf,.txt,.md" onChange={handleFileUpload} style={{ display: 'none' }} />
        </label>
        {pdfNotice && (
          <div style={{ marginTop: 10, padding: '8px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.14)', fontSize: 13 }}>
            {pdfNotice}
          </div>
        )}
      </div>

      {/* Formulaire GoFundMe complet */}
      <div style={{ background: '#ffffff', borderRadius: 18, padding: 18, border: '1px solid #e2e8f0', display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={18} color="#0f766e" /> 1. Paramètres complets de la campagne (type GoFundMe)
          </h3>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
            <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
            Publier sur le portail
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titre du projet" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14, fontWeight: 700 }} />
          <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Sous-titre accrocheur" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
          <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Catégorie" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
          <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Pays / Zone" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
          <select value={fundingType} onChange={(e) => setFundingType(e.target.value)} style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14, background: '#fff' }}>
            <option value="don">Don (sans contrepartie financière)</option>
            <option value="recompense">Don avec contrepartie / récompense</option>
            <option value="precommande">Précommande produit / service</option>
            <option value="sponsoring">Sponsoring / Mécénat entreprise</option>
            <option value="subvention">Subvention / Bailleur</option>
            <option value="nature">Contribution en nature</option>
            <option value="pret">Prêt (contrat privé / cadre réglementé)</option>
            <option value="capital">Capital / Equity (investissement privé / cadre AMF-UMOA)</option>
          </select>
          <input value={organizerName} onChange={(e) => setOrganizerName(e.target.value)} placeholder="Organisateur vérifié" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, fontWeight: 700, color: '#475569' }}>
            Objectif ({currency})
            <input type="number" value={goalAmount} onChange={(e) => setGoalAmount(Number(e.target.value))} style={{ padding: '9px 10px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, fontWeight: 700, color: '#475569' }}>
            Déjà collecté ({currency})
            <input type="number" value={raisedAmount} onChange={(e) => setRaisedAmount(Number(e.target.value))} style={{ padding: '9px 10px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, fontWeight: 700, color: '#475569' }}>
            Contributeurs
            <input type="number" value={backersCount} onChange={(e) => setBackersCount(Number(e.target.value))} style={{ padding: '9px 10px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, fontWeight: 700, color: '#475569' }}>
            Jours restants
            <input type="number" value={daysLeft} onChange={(e) => setDaysLeft(Number(e.target.value))} style={{ padding: '9px 10px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, fontWeight: 700, color: '#475569' }}>
            Devise
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={{ padding: '9px 10px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14, background: '#fff' }}>
              <option value="XOF">XOF (FCFA)</option>
              <option value="EUR">EUR (€)</option>
              <option value="USD">USD ($)</option>
              <option value="GHS">GHS (Cedi)</option>
            </select>
          </label>
        </div>

        {/* Barre de progression GoFundMe */}
        <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>
            <span>
              {Math.round(raisedAmount).toLocaleString('fr-FR')} {currency} collectés sur {Math.round(goalAmount).toLocaleString('fr-FR')} {currency}
            </span>
            <span style={{ color: '#0f766e' }}>{progressPct}% · {backersCount} contributeurs · J-{daysLeft}</span>
          </div>
          <div style={{ height: 10, borderRadius: 999, background: '#e2e8f0', overflow: 'hidden' }}>
            <div style={{ width: `${progressPct}%`, height: '100%', background: 'linear-gradient(90deg, #0f766e, #10b981)' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          <input value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} placeholder="URL Vidéo Pitch (YouTube, Vimeo ou MP4)" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
          <input value={coverImageUrl} onChange={(e) => setCoverImageUrl(e.target.value)} placeholder="URL Image de couverture (optionnel)" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }} />
        </div>

        {embedVideo && (
          <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid #cbd5e1', aspectRatio: '16/9', maxWidth: 560 }}>
            <iframe src={embedVideo} title="Vidéo Pitch" style={{ width: '100%', height: '100%', border: 0 }} allowFullScreen />
          </div>
        )}
        {!embedVideo && videoUrl.trim().endsWith('.mp4') && (
          <video src={videoUrl.trim()} controls style={{ width: '100%', maxWidth: 560, borderRadius: 12 }} />
        )}

        <textarea value={summary} onChange={(e) => setSummary(e.target.value)} rows={2} placeholder="Résumé du projet" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14, fontFamily: 'inherit' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          <textarea value={problemText} onChange={(e) => setProblemText(e.target.value)} rows={2} placeholder="Problème résolu" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13.5, fontFamily: 'inherit' }} />
          <textarea value={solutionText} onChange={(e) => setSolutionText(e.target.value)} rows={2} placeholder="Solution concrète" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 13.5, fontFamily: 'inherit' }} />
        </div>

        {/* Paliers de contreparties */}
        <div style={{ display: 'grid', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 14, color: '#0f172a' }}>Paliers de contribution & contreparties</strong>
            <button
              type="button"
              onClick={() =>
                setRewards([...rewards, { id: `r-${Date.now()}`, amount: 25000, title: 'Nouveau Palier', perk: 'Contrepartie personnalisée' }])
              }
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: 8, padding: '5px 10px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
            >
              <Plus size={14} /> Ajouter un palier
            </button>
          </div>
          {rewards.map((r, i) => (
            <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 1.5fr auto', gap: 8, alignItems: 'center' }}>
              <input
                type="number"
                value={r.amount}
                onChange={(e) => setRewards(rewards.map((x, idx) => (idx === i ? { ...x, amount: Number(e.target.value) } : x)))}
                style={{ padding: '8px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
              />
              <input
                value={r.title}
                onChange={(e) => setRewards(rewards.map((x, idx) => (idx === i ? { ...x, title: e.target.value } : x)))}
                style={{ padding: '8px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13, fontWeight: 700 }}
              />
              <input
                value={r.perk}
                onChange={(e) => setRewards(rewards.map((x, idx) => (idx === i ? { ...x, perk: e.target.value } : x)))}
                style={{ padding: '8px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
              />
              <button
                type="button"
                onClick={() => setRewards(rewards.filter((_, idx) => idx !== i))}
                style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: 8, padding: '7px', cursor: 'pointer' }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            onClick={handleSaveCampaign}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#0f766e',
              color: '#ffffff',
              border: 'none',
              borderRadius: 12,
              padding: '11px 18px',
              fontWeight: 800,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            <Save size={16} /> Enregistrer & Publier la campagne
          </button>
          {saveNotice && <span style={{ fontSize: 13, fontWeight: 600, color: '#065f46' }}>{saveNotice}</span>}
        </div>
      </div>

      {/* Mode Pitch Diaporama + Voix Synthétique (<= 5 min) */}
      <div style={{ background: '#0f172a', color: '#ffffff', borderRadius: 18, padding: 20, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#38bdf8', letterSpacing: '0.08em' }}>
              <Sparkles size={13} style={{ display: 'inline', marginRight: 5 }} />
              2. MODE PITCH DIAPORAMA + VOIX SYNTHÉTIQUE (≤ 5 MIN)
            </div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
              Slide {currentSlide.num} / {slides.length} · {currentSlide.kicker}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {!isSpeaking ? (
              <button
                type="button"
                onClick={() => speakSlide(slideIdx)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#10b981', color: '#042f2e', border: 'none', borderRadius: 10, padding: '8px 14px', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
              >
                <Play size={15} /> Lancer le Pitch Narré
              </button>
            ) : (
              <button
                type="button"
                onClick={stopSpeech}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#ef4444', color: '#ffffff', border: 'none', borderRadius: 10, padding: '8px 14px', fontWeight: 800, fontSize: 13, cursor: 'pointer' }}
              >
                <Square size={14} /> Arrêter la voix
              </button>
            )}
            <button
              type="button"
              onClick={() => copyText(script, 'Script pitch 5 min')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.12)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 10, padding: '8px 12px', fontWeight: 700, fontSize: 12.5, cursor: 'pointer' }}
            >
              <Video size={14} /> Copier Script Vidéo 5 min
            </button>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: 18, border: '1px solid rgba(255,255,255,0.12)' }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800, color: '#f8fafc' }}>{currentSlide.title}</h3>
          <ul style={{ margin: '0 0 12px', paddingLeft: 20, display: 'grid', gap: 6, color: '#e2e8f0', fontSize: 14 }}>
            {currentSlide.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: 10, borderRadius: 10, background: 'rgba(56,189,248,0.12)', fontSize: 13, color: '#bae6fd' }}>
            <Volume2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{currentSlide.narration}</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setSlideIdx((prev) => Math.max(0, prev - 1));
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(255,255,255,0.12)', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 12px', cursor: 'pointer', fontWeight: 700 }}
            >
              <ChevronLeft size={16} /> Précédent
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setSlideIdx((prev) => Math.min(slides.length - 1, prev + 1));
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(255,255,255,0.12)', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 12px', cursor: 'pointer', fontWeight: 700 }}
            >
              Suivant <ChevronRight size={16} />
            </button>
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: '#cbd5e1' }}>
            <input type="checkbox" checked={autoAdvance} onChange={(e) => setAutoAdvance(e.target.checked)} />
            Enchaîner automatiquement les 6 slides à la voix
          </label>
        </div>
      </div>

      {/* Outils de Campagne SEO & Réseaux Sociaux (UTM + GTM) */}
      <div style={{ background: '#ffffff', borderRadius: 18, padding: 18, border: '1px solid #e2e8f0', display: 'grid', gap: 12 }}>
        <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Share2 size={18} color="#ea580c" /> 3. Outils de Campagne SEO (Google) & Réseaux Sociaux (UTM + GTM)
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, fontWeight: 700, color: '#475569' }}>
            Source UTM
            <select value={utmSource} onChange={(e) => setUtmSource(e.target.value)} style={{ padding: '9px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff' }}>
              <option value="whatsapp">WhatsApp</option>
              <option value="facebook">Facebook</option>
              <option value="linkedin">LinkedIn</option>
              <option value="x_twitter">X (Twitter)</option>
              <option value="google_ads">Google Search / Ads</option>
            </select>
          </label>
          <label style={{ display: 'grid', gap: 4, fontSize: 12, fontWeight: 700, color: '#475569' }}>
            Nom de campagne UTM
            <input value={utmCampaign} onChange={(e) => setUtmCampaign(e.target.value)} style={{ padding: '9px', borderRadius: 10, border: '1px solid #cbd5e1' }} />
          </label>
        </div>

        {/* Aperçu Google Search */}
        <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
            <Globe2 size={13} /> Aperçu Résultat Google (SEO)
          </div>
          <div style={{ color: '#1a0dab', fontSize: 16, fontWeight: 700 }}>{title} — HORIZONXPERT Crowdfunding</div>
          <div style={{ color: '#006621', fontSize: 12, wordBreak: 'break-all' }}>{campaignUrl}</div>
          <div style={{ color: '#475569', fontSize: 13, marginTop: 3 }}>{summary.slice(0, 160)}</div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(socialPost)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pushGtmShareEvent('whatsapp')}
            style={{ background: '#16a34a', color: '#fff', textDecoration: 'none', padding: '9px 14px', borderRadius: 10, fontWeight: 700, fontSize: 13 }}
          >
            Partager WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(campaignUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pushGtmShareEvent('facebook')}
            style={{ background: '#1877f2', color: '#fff', textDecoration: 'none', padding: '9px 14px', borderRadius: 10, fontWeight: 700, fontSize: 13 }}
          >
            Partager Facebook
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(campaignUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pushGtmShareEvent('linkedin')}
            style={{ background: '#0a66c2', color: '#fff', textDecoration: 'none', padding: '9px 14px', borderRadius: 10, fontWeight: 700, fontSize: 13 }}
          >
            Partager LinkedIn
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(socialPost)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pushGtmShareEvent('x')}
            style={{ background: '#0f172a', color: '#fff', textDecoration: 'none', padding: '9px 14px', borderRadius: 10, fontWeight: 700, fontSize: 13 }}
          >
            Partager X
          </a>
          <button
            type="button"
            onClick={() => copyText(socialPost, 'Post social + lien UTM')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#f1f5f9', color: '#0f172a', border: '1px solid #cbd5e1', padding: '9px 14px', borderRadius: 10, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
          >
            <Copy size={14} /> Copier Post & Lien UTM
          </button>
        </div>
        {copyMsg && <div style={{ fontSize: 13, fontWeight: 600, color: '#0f766e' }}>{copyMsg}</div>}
      </div>

      {/* Liste des campagnes enregistrées (Modifier / Supprimer à volonté) */}
      {campaigns.length > 0 && (
        <div style={{ background: '#ffffff', borderRadius: 18, padding: 18, border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800, color: '#0f172a' }}>
            Campagnes enregistrées ({campaigns.length})
          </h3>
          <div style={{ display: 'grid', gap: 10 }}>
            {campaigns.map((c) => (
              <div
                key={c.id}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, padding: 12, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0' }}
              >
                <div>
                  <div style={{ fontWeight: 800, color: '#0f172a', fontSize: 14 }}>{c.title}</div>
                  <div style={{ fontSize: 12, color: '#475569' }}>
                    Objectif : {Math.round(Number(c.goal_amount) || 0).toLocaleString('fr-FR')} {c.currency} · {c.is_published ? 'Publié' : 'Brouillon'}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => loadCampaign(c)}
                    style={{ background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', borderRadius: 8, padding: '6px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                  >
                    Modifier
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCampaign(c.id)}
                    style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: 8, padding: '6px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
