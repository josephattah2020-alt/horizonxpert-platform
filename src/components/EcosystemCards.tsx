import { useEffect, useState } from 'react';
import { ArrowUpRight, Globe2, Network, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/Language';
import { ECOSYSTEM_DIRECTORY } from '../lib/ecosystems';
import { pick4, resolveCoreLang } from '../lib/v4I18n';
import {
  fetchEquipmallPublicMetrics,
  VERIFIED_EQUIPMALL_BASELINE,
  type EquipmallPublicMetrics,
} from '../lib/equipmallLiveBridge';
import HxHorizontalRail from './HxHorizontalRail';
import '../ecosystem-directory.css';

const ECOSYSTEM_PHOTOS: Record<string, string> = {
  horizonxpert: '/visuals/hx-corporate-lome.webp',
  equipmall: '/visuals/pole-02-equipements-industrie.webp',
  nenyo: '/visuals/nenyo-territorial-lome.webp',
};

const icons = {
  globe: Globe2,
  commerce: ShoppingCart,
  network: Network,
};

export default function EcosystemCards({ compact = false }: { compact?: boolean }) {
  const { locale } = useLanguage();
  const lang = resolveCoreLang(locale);
  const [eqm, setEqm] = useState<EquipmallPublicMetrics>(VERIFIED_EQUIPMALL_BASELINE);

  useEffect(() => {
    let alive = true;
    void fetchEquipmallPublicMetrics().then((data) => {
      if (alive) setEqm(data);
    });
    return () => {
      alive = false;
    };
  }, []);

  const labels = pick4(locale, {
    fr: {
      offers: 'offres vérifiées',
      liveOffers: 'offres',
      distinctApi: 'Plateforme officielle active',
      languages: 'langues',
      footerTag: 'PORTAIL / ÉCOSYSTÈME',
    },
    en: {
      offers: 'verified offers',
      liveOffers: 'offers',
      distinctApi: 'Active official platform',
      languages: 'languages',
      footerTag: 'PORTAL / ECOSYSTEM',
    },
    es: {
      offers: 'ofertas verificadas',
      liveOffers: 'ofertas',
      distinctApi: 'Plataforma oficial activa',
      languages: 'idiomas',
      footerTag: 'PORTAL / ECOSISTEMA',
    },
    pt: {
      offers: 'ofertas verificadas',
      liveOffers: 'ofertas',
      distinctApi: 'Plataforma oficial ativa',
      languages: 'idiomas',
      footerTag: 'PORTAL / ECOSSISTEMA',
    },
  });

  const cards = ECOSYSTEM_DIRECTORY.map((item) => {
    const Icon = icons[item.icon];
    const action = (
      <>
        {item.cta[lang]}
        <ArrowUpRight size={16} />
      </>
    );
    const isEquipmall = item.id === 'equipmall';
    return (
      <article
        className={`hx-ecosystem-card hx-ecosystem-card--${item.tone}`}
        key={item.id}
        style={{
          overflow: 'hidden',
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        <div style={{ aspectRatio: '16 / 9', position: 'relative', overflow: 'hidden', background: '#071B3A' }}>
          <img
            src={ECOSYSTEM_PHOTOS[item.id] || ECOSYSTEM_PHOTOS.horizonxpert}
            alt={item.name}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <span
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              fontSize: 11,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'rgba(7,27,58,0.88)',
              color: '#E3BC73',
              backdropFilter: 'blur(6px)',
            }}
          >
            {isEquipmall
              ? eqm.availability === 'live' && eqm.activeOffers !== null
                ? `En ligne · ${eqm.activeOffers} ${labels.liveOffers}`
                : item.status[lang]
              : item.status[lang]}
          </span>
        </div>

        <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', flex: 1, gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="hx-ecosystem-mark" style={{ width: 38, height: 38, borderRadius: 10, flexShrink: 0 }}>
              <Icon size={20} />
            </span>
            <div className="hx-ecosystem-card-type" style={{ margin: 0 }}>{item.type[lang]}</div>
          </div>

          <h3 style={{ margin: '2px 0 0', fontSize: 20 }}>{item.name}</h3>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55 }}>{item.description[lang]}</p>

          {isEquipmall && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  background: '#F7F5EF',
                  color: '#071B3A',
                  border: '1px solid #E4E8ED',
                  borderRadius: 999,
                  padding: '3px 9px',
                }}
              >
                {eqm.availability === 'live' && eqm.activeOffers !== null
                  ? `${eqm.activeOffers} ${labels.offers}`
                  : labels.distinctApi}
              </span>
              {eqm.availability === 'live' && eqm.languages !== null && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    background: '#EAF7F2',
                    color: '#087A5B',
                    border: '1px solid #B6E3D3',
                    borderRadius: 999,
                    padding: '3px 9px',
                  }}
                >
                  {eqm.languages} {labels.languages}
                </span>
              )}
            </div>
          )}

          <div className="hx-ecosystem-card-footer" style={{ marginTop: 'auto', paddingTop: 12 }}>
            <span>{labels.footerTag}</span>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {action}
              </a>
            ) : (
              <Link to={item.href}>{action}</Link>
            )}
          </div>
        </div>
      </article>
    );
  });

  if (compact) {
    return (
      <HxHorizontalRail itemCount={ECOSYSTEM_DIRECTORY.length} cardMinWidth={290}>
        {cards}
      </HxHorizontalRail>
    );
  }

  return <div className="hx-ecosystem-grid">{cards}</div>;
}
