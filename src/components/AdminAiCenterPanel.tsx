import { useState } from 'react';
import { Bot, Check, Copy, FileText, Sparkles } from 'lucide-react';
import AiProjectPitchStudio from './AiProjectPitchStudio';

type TemplateKey = 'quote' | 'dataroom' | 'news';

export default function AdminAiCenterPanel({ locale }: { locale: string }) {
  const fr = locale === 'fr';
  const [template, setTemplate] = useState<TemplateKey>('quote');
  const [clientName, setClientName] = useState('');
  const [topic, setTopic] = useState('');
  const [copied, setCopied] = useState(false);

  const generatedText = (() => {
    const target = clientName.trim() || (fr ? 'Madame, Monsieur' : 'Dear Partner');
    const subject = topic.trim() || (fr ? 'votre demande' : 'your request');
    if (template === 'quote') {
      return fr
        ? `Bonjour ${target},\n\nNous accusons bonne réception de votre demande relative à : ${subject}.\n\nNos équipes HORIZONXPERT (Lomé, Togo) procèdent actuellement à la qualification technique et au sourcing auprès de nos fournisseurs vérifiés. Nous reviendrons vers vous avec une proposition chiffrée détaillée.\n\nConformément à nos conditions commerciales : une demande de prix ou de devis ne constitue pas une commande ; toute commande n’est ferme qu’après confirmation écrite.\n\nCordialement,\nHORIZONXPERT — RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014\nhorizonxpert1@gmail.com | +228 92 36 67 89`
        : `Hello ${target},\n\nThank you for your inquiry regarding: ${subject}.\n\nOur HORIZONXPERT team (Lomé, Togo) is currently qualifying your technical requirements and sourcing verified options. We will follow up with a formal quotation.\n\nPlease note: a price inquiry or quotation request does not constitute an order; any order becomes firm only after written confirmation.\n\nBest regards,\nHORIZONXPERT — RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014\nhorizonxpert1@gmail.com | +228 92 36 67 89`;
    }
    if (template === 'dataroom') {
      return fr
        ? `Bonjour ${target},\n\nSuite à votre intérêt pour ${subject}, nous vous confirmons que votre dossier investisseur a été enregistré dans la Data Room HORIZONXPERT.\n\nNous vous proposons un échange de cadrage (15 min) pour vous présenter le statut réel du projet, le plan d’affaires structuré et les modalités de participation.\n\nBien cordialement,\nSefa Kossi Joseph ATTAH — Fondateur, HORIZONXPERT`
        : `Hello ${target},\n\nFollowing your interest in ${subject}, your investor inquiry has been logged in the HORIZONXPERT Data Room.\n\nWe would be pleased to schedule a brief 15-minute review to walk you through the project's current maturity status, structured business plan, and participation options.\n\nBest regards,\nSefa Kossi Joseph ATTAH — Founder, HORIZONXPERT`;
    }
    return fr
      ? `COMMUNIQUÉ HORIZONXPERT — ${subject.toUpperCase()}\n\nHORIZONXPERT poursuit le déploiement de ses solutions multisectorielles depuis Lomé (Togo), en lien direct avec ses plateformes numériques EQUIPMALL et NENYO.\n\nPoint d’étape : ${subject}. Les entreprises, partenaires techniques et investisseurs intéressés peuvent consulter le dossier complet sur https://horizonxpert-portal.phattah6.workers.dev/.`
      : `HORIZONXPERT UPDATE — ${subject.toUpperCase()}\n\nHORIZONXPERT continues expanding its multisector solutions from Lomé (Togo), alongside its digital platforms EQUIPMALL and NENYO.\n\nMilestone: ${subject}. Interested partners and investors can review the full dossier at https://horizonxpert-portal.phattah6.workers.dev/.`;
  })();

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(generatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <section className="hx-admin-data-panel" style={{ display: 'grid', gap: 24 }}>
      <div className="hx-admin-section-heading">
        <div>
          <span className="hx-admin-kicker">HORIZONXPERT · AI CENTER &amp; PITCH STUDIO</span>
          <h2 style={{ color: '#071B3A', margin: '4px 0', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Bot size={22} color="#087A5B" /> {fr ? 'Centre IA — Génération de Pitchs, Plans d’affaires & Courriers' : 'AI Center — Pitch, Business Plan & Draft Generator'}
          </h2>
          <p style={{ color: '#34445A', fontSize: 13.5, margin: 0 }}>
            {fr
              ? 'Produisez instantanément vos réponses commerciales conformes, emails Data Room, plans d’affaires (.doc/PDF) et présentations PowerPoint 10 slides.'
              : 'Instantly generate compliant commercial responses, Data Room emails, full business plans (.doc/PDF), and 10-slide pitch decks.'}
          </p>
        </div>
      </div>

      <div style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 14, padding: 18, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#071B3A', fontWeight: 800 }}>
          <Sparkles size={17} color="#C8943E" />
          <span>{fr ? 'Assistant Rédaction Rapide Admin' : 'Admin Quick-Draft Assistant'}</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className={template === 'quote' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setTemplate('quote')}>
            <FileText size={13} /> {fr ? 'Réponse Devis / Sourcing' : 'Quote Response'}
          </button>
          <button type="button" className={template === 'dataroom' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setTemplate('dataroom')}>
            <FileText size={13} /> {fr ? 'Ouverture Data Room' : 'Data Room Email'}
          </button>
          <button type="button" className={template === 'news' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setTemplate('news')}>
            <FileText size={13} /> {fr ? 'Communiqué / Actualité' : 'Project Update'}
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder={fr ? 'Nom du client / investisseur' : 'Client / investor name'}
            style={{ padding: '9px 12px', borderRadius: 9, border: '1px solid #E4E8ED', fontSize: 13.5 }}
          />
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={fr ? 'Objet / projet (ex: Sourcing groupes électrogènes)' : 'Subject / project'}
            style={{ padding: '9px 12px', borderRadius: 9, border: '1px solid #E4E8ED', fontSize: 13.5 }}
          />
        </div>
        <textarea
          readOnly
          rows={7}
          value={generatedText}
          style={{ width: '100%', padding: 12, borderRadius: 10, border: '1px solid #E4E8ED', background: '#fff', color: '#071B3A', fontSize: 13.5, lineHeight: 1.5 }}
        />
        <div>
          <button type="button" className="button button-small" onClick={() => void copyDraft()}>
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? (fr ? 'Copié !' : 'Copied!') : fr ? 'Copier le texte' : 'Copy draft'}
          </button>
        </div>
      </div>

      <AiProjectPitchStudio />
    </section>
  );
}
