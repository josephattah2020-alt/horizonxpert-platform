import { Link } from 'react-router-dom';
import { ShieldCheck, Scale, FileText, ArrowLeft, Building2, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { HORIZONXPERT_CONTACT } from '../lib/contact';

export type LegalKind = 'legal' | 'privacy' | 'terms';

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const { locale } = useLanguage();
  const fr = locale === 'fr';

  const meta = {
    legal: {
      icon: Scale,
      eyebrow: fr ? 'CONFORMITÉ & IDENTIFICATION LÉGALE' : 'COMPLIANCE & LEGAL NOTICE',
      title: fr ? 'Mentions légales' : 'Legal Notice',
      subtitle: fr
        ? 'Identification officielle de l’éditeur, immatriculation OHADA au Togo et cadre d’exploitation de l’écosystème HORIZONXPERT.'
        : 'Official publisher identification, OHADA registration in Togo and operating framework of the HORIZONXPERT ecosystem.'
    },
    privacy: {
      icon: ShieldCheck,
      eyebrow: fr ? 'PROTECTION DES DONNÉES · LOI N° 2019-014 (TOGO) & RGPD' : 'DATA PROTECTION · TOGO LAW 2019-014 & GDPR',
      title: fr ? 'Politique de confidentialité' : 'Privacy Policy',
      subtitle: fr
        ? 'Comment HORIZONXPERT collecte, sécurise et limite l’usage de vos données personnelles sur ce portail.'
        : 'How HORIZONXPERT collects, secures and limits the use of your personal data on this portal.'
    },
    terms: {
      icon: FileText,
      eyebrow: fr ? 'CONDITIONS D’ACCÈS & D’UTILISATION' : 'TERMS OF ACCESS & USE',
      title: fr ? 'Conditions Générales d’Utilisation (CGU)' : 'Terms of Use',
      subtitle: fr
        ? 'Règles d’utilisation du portail HORIZONXPERT, périmètre des demandes commerciales et indépendance des plateformes partenaires.'
        : 'Rules governing the use of the HORIZONXPERT portal, commercial enquiry scope and independence of partner platforms.'
    }
  }[kind];

  const Icon = meta.icon;

  return (
    <div className="hx-legal-page">
      <section className="section" style={{ background: '#071b5a', color: '#fff', padding: '44px 0 36px' }}>
        <div className="container" style={{ maxWidth: 880 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#cbd5e1', fontSize: 14, textDecoration: 'none', marginBottom: 16 }}>
            <ArrowLeft size={15} /> {fr ? 'Retour à l’accueil' : 'Back to home'}
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fb923c', fontSize: 12, fontWeight: 800, letterSpacing: '0.08em' }}>
            <Icon size={16} /> <span>{meta.eyebrow}</span>
          </div>
          <h1 style={{ color: '#fff', margin: '10px 0 10px', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>{meta.title}</h1>
          <p style={{ color: '#cbd5e1', margin: 0, maxWidth: 680 }}>{meta.subtitle}</p>
        </div>
      </section>

      <section className="section" style={{ background: '#f8fafc', padding: '36px 0 56px' }}>
        <div className="container" style={{ maxWidth: 880, display: 'grid', gap: 20 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to="/mentions-legales" className={kind === 'legal' ? 'button button-small' : 'button button-small button-ghost'}>{fr ? 'Mentions légales' : 'Legal Notice'}</Link>
            <Link to="/confidentialite" className={kind === 'privacy' ? 'button button-small' : 'button button-small button-ghost'}>{fr ? 'Confidentialité' : 'Privacy'}</Link>
            <Link to="/cgu" className={kind === 'terms' ? 'button button-small' : 'button button-small button-ghost'}>{fr ? 'CGU / CGV' : 'Terms'}</Link>
          </div>

          {kind === 'legal' && (
            <article className="hx-legal-card">
              <h2>{fr ? '1. Éditeur du portail' : '1. Portal Publisher'}</h2>
              <p>
                <strong>HORIZONXPERT</strong> — {fr ? 'Entreprise enregistrée en République Togolaise (espace OHADA).' : 'Business registered in the Togolese Republic (OHADA zone).'}
              </p>
              <ul>
                <li><strong>RCCM :</strong> {HORIZONXPERT_CONTACT.rccm}</li>
                <li><strong>NIF :</strong> {HORIZONXPERT_CONTACT.nif}</li>
                <li><strong>{fr ? 'Siège / Adresse' : 'Address'} :</strong> {HORIZONXPERT_CONTACT.address}</li>
                <li><strong>{fr ? 'Téléphones' : 'Phones'} :</strong> {HORIZONXPERT_CONTACT.phones.map((p) => p.label).join(' · ')}</li>
                <li><strong>Email :</strong> <a href={'mailto:' + HORIZONXPERT_CONTACT.email}>{HORIZONXPERT_CONTACT.email}</a></li>
              </ul>

              <h2>{fr ? '2. Hébergement & Infrastructure' : '2. Hosting & Infrastructure'}</h2>
              <p>
                {fr
                  ? 'Le portail institutionnel HORIZONXPERT est servi via une infrastructure cloud internationale sécurisée (HTTPS/TLS, CDN Netlify / Cloudflare) et s’appuie sur une base de données dédiée (Supabase), strictement distincte de la base opérationnelle d’EQUIPMALL.'
                  : 'The HORIZONXPERT corporate portal is served over secure international cloud infrastructure (HTTPS/TLS, Netlify / Cloudflare CDN) backed by a dedicated Supabase project, strictly separated from the EQUIPMALL operational database.'}
              </p>

              <h2>{fr ? '3. Propriété intellectuelle & Références institutionnelles' : '3. Intellectual Property & Institutional References'}</h2>
              <p>
                {fr
                  ? 'Les marques, logos, textes et interfaces propres à HORIZONXPERT et EQUIPMALL sont protégés. Les noms et logos d’institutions publiques ou financières (telles que la BAD, la BOAD, le FMI, l’AFD, la GIZ ou Afreximbank) cités à titre d’écosystème de référence restent la propriété exclusive de leurs détenteurs respectifs et n’impliquent aucun partenariat contractuel tant qu’une convention officielle n’est pas annoncée.'
                  : 'Trademarks, logos, texts and interfaces belonging to HORIZONXPERT and EQUIPMALL are protected. Names and logos of public or financial institutions referenced as ecosystem benchmarks remain the exclusive property of their respective owners and do not imply any formal endorsement or contractual partnership unless explicitly announced.'}
              </p>
            </article>
          )}

          {kind === 'privacy' && (
            <article className="hx-legal-card">
              <h2>{fr ? '1. Données collectées et finalités' : '1. Data Collected & Purposes'}</h2>
              <p>
                {fr
                  ? 'Nous collectons uniquement les informations que vous nous transmettez volontairement via nos formulaires (contact, demandes commerciales /requests, inscription newsletter, création d’espace utilisateur) : nom, adresse e-mail, numéro de téléphone et contenu de votre demande.'
                  : 'We only collect information you voluntarily provide through our forms (contact, commercial enquiries /requests, newsletter signup, user account): name, email address, phone number and message content.'}
              </p>

              <h2>{fr ? '2. Cadre légal & Sécurité' : '2. Legal Framework & Security'}</h2>
              <p>
                {fr
                  ? 'Le traitement respecte la loi togolaise n° 2019-014 relative à la protection des données à caractère personnel ainsi que les principes internationaux de minimisation (RGPD). Les accès aux tables de demandes et comptes sont protégés par chiffrement en transit (TLS) et politiques de sécurité au niveau des lignes (Row Level Security).'
                  : 'Processing complies with Togolese Law No. 2019-014 on personal data protection and international data minimization standards (GDPR). Access to enquiry and account tables is protected by TLS encryption and Row Level Security policies.'}
              </p>

              <h2>{fr ? '3. Séparation des bases HORIZONXPERT / EQUIPMALL' : '3. Database Separation (HORIZONXPERT / EQUIPMALL)'}</h2>
              <p>
                {fr
                  ? 'Les données enregistrées sur le portail HORIZONXPERT ne sont pas automatiquement fusionnées avec les comptes clients ou marchands d’EQUIPMALL. Aucune donnée n’est vendue à des tiers.'
                  : 'Data recorded on the HORIZONXPERT portal is not automatically merged with EQUIPMALL buyer or merchant accounts. No personal data is sold to third parties.'}
              </p>

              <h2>{fr ? '4. Vos droits' : '4. Your Rights'}</h2>
              <p>
                {fr
                  ? 'Vous disposez d’un droit d’accès, de rectification et de suppression de vos données en écrivant à '
                  : 'You may request access, correction or deletion of your personal data at any time by emailing '}
                <a href={'mailto:' + HORIZONXPERT_CONTACT.email}>{HORIZONXPERT_CONTACT.email}</a>.
              </p>
            </article>
          )}

          {kind === 'terms' && (
            <article className="hx-legal-card">
              <h2>{fr ? '1. Objet du portail' : '1. Purpose of the Portal'}</h2>
              <p>
                {fr
                  ? 'Le portail HORIZONXPERT présente les activités multisectorielles du groupe, ses pôles stratégiques, sa régie média et ses écosystèmes numériques, dont la marketplace opérationnelle EQUIPMALL.'
                  : 'The HORIZONXPERT portal presents the group’s multisector activities, strategic divisions, media network and digital ecosystems, including the live EQUIPMALL marketplace.'}
              </p>

              <h2>{fr ? '2. Demandes commerciales, devis et confirmation écrite' : '2. Commercial Enquiries, Quotes & Written Confirmation'}</h2>
              <p>
                {fr
                  ? 'Toute demande transmise via /contact ou /requests fait l’objet d’une qualification individuelle. Aucun prix, délai ou engagement de livraison n’est contractuellement garanti sans devis formel ou confirmation écrite d’HORIZONXPERT.'
                  : 'Every enquiry submitted via /contact or /requests is qualified individually. No pricing, lead time or delivery commitment is binding without a formal quotation or written confirmation from HORIZONXPERT.'}
              </p>

              <h2>{fr ? '3. Projets incubés & Financement participatif' : '3. Incubated Projects & Crowdfunding'}</h2>
              <p>
                {fr
                  ? 'Les espaces dédiés à l’investissement (/invest) et au crowdfunding (/crowdfunding) permettent d’exprimer un intérêt documenté ; aucune collecte de fonds publique ou souscription de titres financiers n’est exécutée automatiquement sans validation réglementaire et contrat écrit.'
                  : 'Spaces dedicated to investment (/invest) and crowdfunding (/crowdfunding) allow documented expressions of interest; no public fund collection or securities subscription is executed automatically without regulatory validation and written agreement.'}
              </p>

              <h2>{fr ? '4. Droit applicable' : '4. Governing Law'}</h2>
              <p>
                {fr
                  ? 'Les présentes conditions sont régies par le droit togolais et les Actes uniformes de l’OHADA.'
                  : 'These terms are governed by Togolese law and the Uniform Acts of OHADA.'}
              </p>
            </article>
          )}

          <div className="hx-legal-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 14, color: '#334155' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Building2 size={16} color="#ea580c" /> RCCM {HORIZONXPERT_CONTACT.rccm}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Mail size={16} color="#ea580c" /> {HORIZONXPERT_CONTACT.email}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Phone size={16} color="#ea580c" /> +228 92 36 67 89</span>
            </div>
            <Link to="/contact" className="button button-small">{fr ? 'Nous écrire' : 'Contact us'}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
