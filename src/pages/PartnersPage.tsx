import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, CheckCircle2, Globe2, Handshake, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { EcowasCorridorMap } from '../components/HxVisualShowcase';
import { supabase } from '../lib/supabase';

const COPY: Record<
  string,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    tracks: Array<{ title: string; desc: string }>;
    formTitle: string;
    formSub: string;
    name: string;
    org: string;
    email: string;
    phone: string;
    country: string;
    type: string;
    msg: string;
    submit: string;
    sent: string;
    charterNote: string;
  }
> = {
  fr: {
    eyebrow: 'ESPACE PARTENAIRES & APPORTEURS D’AFFAIRES',
    title: 'Construisons des partenariats opérationnels, transparents et durables.',
    subtitle:
      'HORIZONXPERT collabore avec des fournisseurs industriels, entreprises, ONG, institutions et apporteurs d’affaires en Afrique de l’Ouest et à l’international.',
    tracks: [
      { title: 'Fournisseurs & Fabricants', desc: 'Référencement pour le sourcing B2B, les équipements professionnels et la marketplace EQUIPMALL.' },
      { title: 'Apporteurs d’affaires CEDEAO', desc: 'Représentation locale (Togo, Mali, Bénin, Côte d’Ivoire, Ghana) avec suivi transparent des dossiers et commissions.' },
      { title: 'Institutions, ONG & Fondations', desc: 'Co-structuration de projets à impact, approvisionnement terrain et suivi redevable des réalisations.' },
      { title: 'Partenaires Techniques & Numériques', desc: 'Intégration logistique, paiements mobiles, déploiement territorial NENYO et co-développement.' }
    ],
    formTitle: 'Déposer une proposition de partenariat',
    formSub: 'Chaque demande est qualifiée individuellement par notre équipe à Lomé avant toute formalisation écrite.',
    name: 'Nom complet',
    org: 'Organisation / Entreprise',
    email: 'Adresse email professionnelle',
    phone: 'Téléphone / WhatsApp',
    country: 'Pays',
    type: 'Type de partenariat',
    msg: 'Présentez votre activité et la collaboration envisagée…',
    submit: 'Envoyer ma demande de partenariat',
    sent: 'Votre demande de partenariat a bien été enregistrée. Notre équipe vous répondra sous 48h ouvrées.',
    charterNote: 'Charte de transparence : aucun logo de partenaire n’est publié sans convention écrite préalable.'
  },
  en: {
    eyebrow: 'PARTNERS & BUSINESS INTRODUCERS HUB',
    title: 'Building operational, transparent, and lasting partnerships.',
    subtitle:
      'HORIZONXPERT collaborates with industrial suppliers, companies, NGOs, institutions, and business introducers across West Africa and internationally.',
    tracks: [
      { title: 'Suppliers & Manufacturers', desc: 'Onboarding for B2B sourcing, industrial equipment, and the EQUIPMALL marketplace.' },
      { title: 'ECOWAS Business Introducers', desc: 'Local representation with transparent deal tracking and structured commissions.' },
      { title: 'Institutions, NGOs & Foundations', desc: 'Co-structuring impact projects, field procurement, and accountable project monitoring.' },
      { title: 'Technical & Digital Partners', desc: 'Logistics integration, mobile payments, NENYO territorial deployment, and co-development.' }
    ],
    formTitle: 'Submit a partnership inquiry',
    formSub: 'Every inquiry is individually reviewed by our team in Lomé prior to any formal written agreement.',
    name: 'Full name',
    org: 'Organization / Company',
    email: 'Work email',
    phone: 'Phone / WhatsApp',
    country: 'Country',
    type: 'Partnership type',
    msg: 'Describe your activity and proposed collaboration…',
    submit: 'Submit partnership request',
    sent: 'Your partnership request has been recorded. Our team will respond within 48 business hours.',
    charterNote: 'Transparency charter: no partner logo is published without prior written agreement.'
  },
  es: {
    eyebrow: 'ESPACIO SOCIOS Y COLABORADORES',
    title: 'Construyamos alianzas operativas, transparentes y duraderas.',
    subtitle:
      'HORIZONXPERT colabora con proveedores industriales, empresas, ONG, instituciones y colaboradores comerciales en África Occidental e internacionalmente.',
    tracks: [
      { title: 'Proveedores y Fabricantes', desc: 'Aprovisionamiento B2B, equipos profesionales y plataforma EQUIPMALL.' },
      { title: 'Colaboradores Comerciales CEDEAO', desc: 'Representación local con seguimiento transparente de expedientes y comisiones.' },
      { title: 'Instituciones y ONG', desc: 'Estructuración de proyectos de impacto y seguimiento con rendición de cuentas.' },
      { title: 'Socios Técnicos y Digitales', desc: 'Logística, pagos móviles, despliegue territorial NENYO y codesarrollo.' }
    ],
    formTitle: 'Enviar propuesta de colaboración',
    formSub: 'Cada solicitud es evaluada individualmente por nuestro equipo en Lomé antes de cualquier acuerdo escrito.',
    name: 'Nombre completo',
    org: 'Organización / Empresa',
    email: 'Correo electrónico',
    phone: 'Teléfono / WhatsApp',
    country: 'País',
    type: 'Tipo de alianza',
    msg: 'Describa su actividad y la colaboración propuesta…',
    submit: 'Enviar solicitud de alianza',
    sent: 'Su solicitud de colaboración ha sido registrada correctamente.',
    charterNote: 'Carta de transparencia: ningún logotipo de socio se publica sin acuerdo previo por escrito.'
  },
  pt: {
    eyebrow: 'ESPAÇO PARCEIROS E INDICADORES DE NEGÓCIOS',
    title: 'Construímos parcerias operacionais, transparentes e duradouras.',
    subtitle:
      'A HORIZONXPERT colabora com fornecedores industriais, empresas, ONGs, instituições e parceiros comerciais na África Ocidental e internacionalmente.',
    tracks: [
      { title: 'Fornecedores e Fabricantes', desc: 'Sourcing B2B, equipamentos profissionais e marketplace EQUIPMALL.' },
      { title: 'Parceiros Comerciais CEDEAO', desc: 'Representação local com acompanhamento transparente e comissões estruturadas.' },
      { title: 'Instituições e ONGs', desc: 'Estruturação de projetos de impacto e monitoramento transparente.' },
      { title: 'Parceiros Técnicos e Digitais', desc: 'Logística, pagamentos móveis, implantação NENYO e codesenvolvimento.' }
    ],
    formTitle: 'Enviar proposta de parceria',
    formSub: 'Cada proposta é analisada individualmente pela nossa equipe em Lomé antes de qualquer acordo formal.',
    name: 'Nome completo',
    org: 'Organização / Empresa',
    email: 'E-mail profissional',
    phone: 'Telefone / WhatsApp',
    country: 'País',
    type: 'Tipo de parceria',
    msg: 'Descreva sua atividade e a parceria proposta…',
    submit: 'Enviar solicitação de parceria',
    sent: 'Sua solicitação de parceria foi registrada com sucesso.',
    charterNote: 'Carta de transparência: nenhum logotipo de parceiro é publicado sem acordo escrito prévio.'
  }
};

export default function PartnersPage() {
  const { locale } = useLanguage();
  const c = COPY[locale] || COPY.en;
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Togo');
  const [partnerType, setPartnerType] = useState(c.tracks[0].title);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setBusy(true);
    try {
      if (supabase) {
        const { error } = await supabase.from('hx_v5_partners').insert({
          full_name: name.trim(),
          organization: org.trim(),
          partner_type: partnerType,
          country: country.trim() || 'Togo',
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          status: 'en_attente'
        });
        if (error) {
          await supabase.from('hx_v4_contact_messages').insert({
            full_name: name.trim(),
            organization: org.trim(),
            email: email.trim(),
            phone: phone.trim(),
            subject: `Partenariat (${partnerType})`,
            message: message.trim()
          });
        }
      }
      setDone(true);
      setName('');
      setOrg('');
      setEmail('');
      setPhone('');
      setMessage('');
    } finally {
      setBusy(false);
    }
  }

  const icons = [Building2, Users, Handshake, Globe2];

  return (
    <div>
      <section className="section" style={{ background: '#071B3A', color: '#fff', padding: '52px 0 42px' }}>
        <div className="container" style={{ maxWidth: 1080 }}>
          <span style={{ color: '#C8943E', fontSize: 12, fontWeight: 800, letterSpacing: '0.09em' }}>{c.eyebrow}</span>
          <h1 style={{ color: '#fff', margin: '10px 0 12px', fontSize: 'clamp(1.9rem, 4vw, 2.7rem)', maxWidth: 820 }}>{c.title}</h1>
          <p style={{ color: '#cbd5e1', maxWidth: 740, margin: 0 }}>{c.subtitle}</p>
        </div>
      </section>

      <section className="section" style={{ background: '#F7F5EF', padding: '40px 0 56px' }}>
        <div className="container" style={{ maxWidth: 1080, display: 'grid', gap: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
            {c.tracks.map((tr, i) => {
              const Icon = icons[i] || Handshake;
              return (
                <article key={tr.title} style={{ background: '#fff', border: '1px solid #E4E8ED', borderRadius: 16, padding: 20, display: 'grid', gap: 10 }}>
                  <Icon size={22} color="#087A5B" />
                  <h2 style={{ color: '#071B3A', fontSize: 17, margin: 0 }}>{tr.title}</h2>
                  <p style={{ color: '#34445A', fontSize: 14, margin: 0, lineHeight: 1.55 }}>{tr.desc}</p>
                </article>
              );
            })}
          </div>

          <div style={{ background: '#fff', border: '1px solid #E4E8ED', borderRadius: 18, padding: 26, display: 'grid', gap: 16 }}>
            <div>
              <h2 style={{ color: '#071B3A', margin: '0 0 6px' }}>{c.formTitle}</h2>
              <p style={{ color: '#34445A', margin: 0, fontSize: 14 }}>{c.formSub}</p>
            </div>
            {done ? (
              <div style={{ background: '#ecfdf5', border: '1px solid #10b981', color: '#065f46', padding: 16, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={20} /> <span>{c.sent}</span>
              </div>
            ) : (
              <form onSubmit={onSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={c.name} style={{ padding: '11px 13px', borderRadius: 10, border: '1px solid #E4E8ED' }} />
                <input value={org} onChange={(e) => setOrg(e.target.value)} placeholder={c.org} style={{ padding: '11px 13px', borderRadius: 10, border: '1px solid #E4E8ED' }} />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.email} style={{ padding: '11px 13px', borderRadius: 10, border: '1px solid #E4E8ED' }} />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={c.phone} style={{ padding: '11px 13px', borderRadius: 10, border: '1px solid #E4E8ED' }} />
                <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder={c.country} style={{ padding: '11px 13px', borderRadius: 10, border: '1px solid #E4E8ED' }} />
                <select value={partnerType} onChange={(e) => setPartnerType(e.target.value)} style={{ padding: '11px 13px', borderRadius: 10, border: '1px solid #E4E8ED' }}>
                  {c.tracks.map((tr) => (
                    <option key={tr.title} value={tr.title}>{tr.title}</option>
                  ))}
                </select>
                <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={c.msg} style={{ gridColumn: '1 / -1', padding: '11px 13px', borderRadius: 10, border: '1px solid #E4E8ED' }} />
                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <span style={{ fontSize: 12.5, color: '#34445A', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <ShieldCheck size={15} color="#087A5B" /> {c.charterNote}
                  </span>
                  <button type="submit" className="button" disabled={busy}>
                    {c.submit} <ArrowUpRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/invest" className="button button-small button-ghost">Espace Investisseurs &amp; Data Room</Link>
            <Link to="/crowdfunding" className="button button-small button-ghost">Funding Hub &amp; Pitch Studio</Link>
          </div>
        </div>
      </section>
      <EcowasCorridorMap />
    </div>
  );
}
