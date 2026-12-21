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
import '../ecosystem-directory.css';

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
      distinctApi: 'Plateforme distincte · API live sur demande',
      languages: 'langues',
      footerTag: 'PORTAIL / ÉCOSYSTÈME',
    },
    en: {
      offers: 'verified offers',
      liveOffers: 'offers',
      distinctApi: 'Distinct platform · Live API on request',
      languages: 'languages',
      footerTag: 'PORTAL / ECOSYSTEM',
    },
    es: {
      offers: 'ofertas verificadas',
      liveOffers: 'ofertas',
      distinctApi: 'Plataforma independiente · API en vivo bajo solicitud',
      languages: 'idiomas',
      footerTag: 'PORTAL / ECOSISTEMA',
    },
    pt: {
      offers: 'ofertas verificadas',
      liveOffers: 'ofertas',
      distinctApi: 'Plataforma distinta · API ao vivo sob consulta',
      languages: 'idiomas',
      footerTag: 'PORTAL / ECOSSISTEMA',
    },
  });

  return (
    <div className={`hx-ecosystem-grid${compact ? ' is-compact' : ''}`}>
      {ECOSYSTEM_DIRECTORY.map((item) => {
        const Icon = icons[item.icon];
        const action = (
          <>
            {item.cta[lang]}
            <ArrowUpRight size={16} />
          </>
        );
        const isEquipmall = item.id === 'equipmall';
        return (
          <article className={`hx-ecosystem-card hx-ecosystem-card--${item.tone}`} key={item.id}>
            <div className="hx-ecosystem-card-top">
              <span className="hx-ecosystem-mark">
                <Icon size={25} />
              </span>
              <span className="hx-ecosystem-status">
                {isEquipmall
                  ? eqm.availability === 'live' && eqm.activeOffers !== null
                    ? `Live · ${eqm.activeOffers} ${labels.liveOffers} (${eqm.verifiedAt})`
                    : item.status[lang]
                  : item.status[lang]}
              </span>
            </div>
            <div className="hx-ecosystem-card-type">{item.type[lang]}</div>
            <h3>{item.name}</h3>
            <p>{item.description[lang]}</p>
            {isEquipmall && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8, marginBottom: 4 }}>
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
            <div className="hx-ecosystem-card-footer">
              <span>{labels.footerTag}</span>
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {action}
                </a>
              ) : (
                <Link to={item.href}>{action}</Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
