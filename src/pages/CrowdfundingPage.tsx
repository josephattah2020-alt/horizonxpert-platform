import { useState } from 'react';
import { ExternalLink, Flame, Sparkles } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { pick4 } from '../lib/v4I18n';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';
import LiveCrowdfundingModule from '../components/LiveCrowdfundingModule';
import AiProjectPitchStudio, { type PitchSeed } from '../components/AiProjectPitchStudio';

export default function CrowdfundingPage() {
  const { locale } = useLanguage();
  const [aiSeed, setAiSeed] = useState<PitchSeed | undefined>(undefined);

  const ui = pick4(locale, {
    fr: {
      eyebrow: 'HORIZONXPERT · CROWDFUNDING LIVE & PITCH IA',
      h1: 'Soutenez nos projets en direct ou générez votre dossier de levée de fonds avec l’IA.',
      lead: 'Suivez les montants levés, les objectifs restants et les contributeurs en temps réel, accédez directement à EQUIPMALL et NENYO sur Cloudflare, et convertissez vos idées en Business Plan et PowerPoint investisseur.',
      studioTitle: 'Studio IA · Transformer une idée en Pitch, Business Plan & PowerPoint',
    },
    en: {
      eyebrow: 'HORIZONXPERT · LIVE CROWDFUNDING & AI PITCH',
      h1: 'Back projects live or generate your complete fundraising dossier with AI.',
      lead: 'Track funds raised, remaining targets and backers in real time, open EQUIPMALL and NENYO live on Cloudflare, and turn ideas into full Business Plans and Investor Pitch Decks.',
      studioTitle: 'AI Studio · Turn an idea into a Pitch, Business Plan & PowerPoint',
    },
    es: {
      eyebrow: 'HORIZONXPERT · CROWDFUNDING EN VIVO Y PITCH IA',
      h1: 'Apoye proyectos en vivo o genere su expediente de financiación con IA.',
      lead: 'Siga fondos recaudados, objetivo pendiente y colaboradores en tiempo real, acceda a EQUIPMALL y NENYO en Cloudflare y convierta ideas en Plan de Negocio y PowerPoint.',
      studioTitle: 'Estudio IA · Convertir una idea en Pitch, Plan de Negocio y PowerPoint',
    },
    pt: {
      eyebrow: 'HORIZONXPERT · CROWDFUNDING AO VIVO E PITCH IA',
      h1: 'Apoie projetos ao vivo ou gere o seu dossiê de captação com IA.',
      lead: 'Acompanhe fundos angariados, objetivo restante e apoiantes em tempo real, aceda à EQUIPMALL e ao NENYO na Cloudflare e transforme ideias em Plano de Negócios e PowerPoint.',
      studioTitle: 'Estúdio IA · Transformar uma ideia em Pitch, Plano de Negócios e PowerPoint',
    },
  });

  return (
    <div className="hx-crowd-page">
      <section className="hx-v4-hero" style={{ padding: '52px 0 42px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            <Flame size={14} color="#E3BC73" /> {ui.eyebrow}
          </div>
          <h1 style={{ maxWidth: 860 }}>{ui.h1}</h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 20 }}>
            {ui.lead}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href={ECOSYSTEM_URLS.equipmall} target="_blank" rel="noopener noreferrer" className="button button-champagne button-small">
              EQUIPMALL (Cloudflare) <ExternalLink size={14} />
            </a>
            <a
              href={ECOSYSTEM_URLS.nenyo}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-small"
              style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.34)' }}
            >
              NENYO (Cloudflare) <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <LiveCrowdfundingModule
            onSelectForAi={(c) => {
              setAiSeed({ title: c.title, budgetXof: c.budgetXof, summary: c.summary });
              document.getElementById('hx-ai-studio')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </section>

      <section className="section hx-v4-ivory" id="hx-ai-studio">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Sparkles size={18} color="#C8943E" />
            <h2 style={{ margin: 0, color: '#071B3A' }}>{ui.studioTitle}</h2>
          </div>
          <AiProjectPitchStudio key={aiSeed?.title || 'crowd-default'} seed={aiSeed} />
        </div>
      </section>
    </div>
  );
}
