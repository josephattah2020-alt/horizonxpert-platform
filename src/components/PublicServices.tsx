import { useEffect, useState } from 'react';
import { ArrowUpRight, Building2, Factory, Lightbulb, ShoppingCart, Sprout, Truck, Wrench, Boxes } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/Language';
import { readPublicContent, localizePublicContent, type PublicContentItem } from '../lib/publicContent';
import '../public-services.css';

const icons: Record<string, typeof Boxes> = { ShoppingCart, Factory, Lightbulb, Sprout, Truck, Wrench, Building2, Boxes };

/**
 * Normalisation par code de statut stable (jamais par comparaison de libellé textuel).
 */
function resolveServiceStatusLabel(item: PublicContentItem, fallbackLabel: string, locale: string): string {
  const fr = locale === 'fr';
  const rawCode = String(item.metadata?.availability || '').toLowerCase().trim();
  if (rawCode === 'operational' || rawCode === 'active') {
    return fr ? 'Disponible · Sur qualification' : 'Available · Upon qualification';
  }
  if (rawCode === 'preparation' || rawCode === 'study' || rawCode === 'structuring') {
    return fr ? 'Étude et disponibilité sur demande' : 'Assessment & availability on request';
  }
  return fallbackLabel || (fr ? 'Étude et disponibilité sur demande' : 'Assessment & availability on request');
}

function ServiceCard({ item, locale, compact = false }: { item: PublicContentItem; locale: string; compact?: boolean }) {
  const content = localizePublicContent(item, locale);
  const Icon = icons[content.icon] || Boxes;
  const href =
    content.target_url?.startsWith('/contact') || !content.target_url
      ? `/contact?topic=${encodeURIComponent(content.title.slice(0, 160))}`
      : content.target_url;
  const statusBadge = resolveServiceStatusLabel(item, content.status_label, locale);

  return (
    <article className={`hx-service-card${compact ? ' is-compact' : ''}`}>
      <div className="hx-service-card-image">
        <img src={content.image_url} alt={content.image_alt} loading="lazy" />
        <span className="hx-service-status">{statusBadge}</span>
      </div>
      <div className="hx-service-card-content">
        <span className="hx-service-card-icon">
          <Icon size={21} />
        </span>
        {content.category && <span className="hx-service-category">{content.category}</span>}
        <h3>
          <Link to={`/content/${encodeURIComponent(item.slug)}`}>{content.title}</Link>
        </h3>
        <p>{content.excerpt}</p>
        {!compact && (
          <details className="hx-service-details">
            <summary>{locale === 'fr' ? 'Détails du service' : 'Service details'}</summary>
            <p>{content.body}</p>
          </details>
        )}
        {href.startsWith('/') ? (
          <Link to={href} className="hx-service-card-link">
            {content.target_label}
            <ArrowUpRight size={16} />
          </Link>
        ) : (
          <a href={href} className="hx-service-card-link">
            {content.target_label}
            <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}

export function PublicServicesPreview() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const [items, setItems] = useState<PublicContentItem[]>([]);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    void readPublicContent('service').then((data) => {
      if (active) {
        setItems(data.items);
        setAvailable(data.available);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="hx-services-preview-section">
      <div className="container">
        <div className="hx-services-section-heading">
          <div>
            <span className="eyebrow">
              <span className="hx-gold-line" />
              {fr ? 'NOS OFFRES ET DOMAINES DE SERVICE' : 'OUR SERVICES & BUSINESS OFFERINGS'}
            </span>
            <h2>{fr ? 'Des réponses concrètes aux besoins des marchés.' : 'Practical responses to market requirements.'}</h2>
            <p>
              {fr
                ? 'Découvrez les domaines dans lesquels HORIZONXPERT structure des solutions d’approvisionnement et des services professionnels.'
                : 'Explore the areas in which HORIZONXPERT structures procurement solutions and professional services.'}
            </p>
          </div>
          <Link to="/solutions" className="underlined-link">
            {fr ? 'Toutes les offres' : 'All offerings'}
            <ArrowUpRight size={17} />
          </Link>
        </div>
        {available === false && <p role="status">{fr ? 'Catalogue momentanément indisponible.' : 'Catalogue temporarily unavailable.'}</p>}
        <div className="hx-services-preview-grid">
          {items.slice(0, 3).map((item) => (
            <ServiceCard key={item.slug} item={item} locale={locale} compact />
          ))}
        </div>
        <div className="hx-services-availability-note">
          {fr
            ? 'Étude et disponibilité sur demande — périmètre, conditions, prix et calendrier confirmés par écrit après qualification du besoin.'
            : 'Assessment and availability on request — scope, terms, pricing and schedule confirmed in writing after qualification.'}
        </div>
      </div>
    </section>
  );
}

export default function PublicServicesPage() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const [items, setItems] = useState<PublicContentItem[]>([]);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    void readPublicContent('service').then((data) => {
      if (active) {
        setItems(data.items);
        setAvailable(data.available);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="hx-public-services-page">
      <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {fr ? 'OFFRES & SERVICES' : 'SERVICES & OFFERINGS'}
          </div>
          <h1>{fr ? 'Des solutions commerciales et des services multisectoriels.' : 'Multisector commercial solutions and professional services.'}</h1>
          <p className="hx-v4-hero-lead">
            {fr
              ? 'Du sourcing à la distribution, des équipements aux services techniques, HORIZONXPERT qualifie chaque demande et coordonne les solutions adaptées.'
              : 'From sourcing to distribution, from equipment to technical services, HORIZONXPERT qualifies each enquiry and coordinates tailored solutions.'}
          </p>
          <Link className="button button-champagne" to="/contact">
            {fr ? 'Présenter mon besoin' : 'Submit my requirement'}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="hx-public-services-catalog">
        <div className="container">
          <div className="hx-services-section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'CATALOGUE DES OFFRES' : 'OFFERINGS CATALOGUE'}
              </span>
              <h2>{fr ? 'Nos domaines d’intervention' : 'Our areas of work'}</h2>
              <p>
                {fr
                  ? 'Étude et disponibilité sur demande — périmètre, conditions et calendrier confirmés après qualification du besoin.'
                  : 'Assessment and availability on request — scope, terms and schedule confirmed after requirement qualification.'}
              </p>
            </div>
            <span className="hx-services-count">
              {String(items.length).padStart(2, '0')} {fr ? 'domaines' : 'areas'}
            </span>
          </div>
          {items.length ? (
            <div className="hx-services-full-grid">
              {items.map((item) => (
                <ServiceCard key={item.slug} item={item} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="hx-services-empty">
              <h3>
                {available === null
                  ? fr
                    ? 'Chargement…'
                    : 'Loading…'
                  : available === false
                  ? fr
                    ? 'Catalogue momentanément indisponible'
                    : 'Catalogue temporarily unavailable'
                  : fr
                  ? 'Catalogue en cours de mise à jour'
                  : 'Catalogue is being updated'}
              </h3>
              <p>{fr ? 'Contactez notre équipe pour présenter votre besoin.' : 'Contact our team to discuss your requirement.'}</p>
              <Link className="button" to="/contact">
                {fr ? 'Contacter HORIZONXPERT' : 'Contact HORIZONXPERT'}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
