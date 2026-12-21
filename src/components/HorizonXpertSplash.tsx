import React, { useEffect, useState } from 'react';

const HX_SPLASH_KEY = 'hx_splash_seen_v3_1';

export const HorizonXpertSplash: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>(() => {
    try {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
      if (window.sessionStorage.getItem(HX_SPLASH_KEY) === '1') return 'done';
    } catch {
      // ignore storage restrictions
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;
    try {
      window.sessionStorage.setItem(HX_SPLASH_KEY, '1');
    } catch {
      // ignore
    }
    const leaveTimer = window.setTimeout(() => setPhase('leaving'), 1550);
    const doneTimer = window.setTimeout(() => setPhase('done'), 2000);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`hx-splash-overlay ${phase === 'leaving' ? 'is-leaving' : ''}`}
      role="status"
      aria-label="Chargement de HORIZONXPERT"
      onClick={() => setPhase('leaving')}
    >
      <div className="hx-splash-ambient" aria-hidden="true" />
      <div className="hx-splash-core">
        <div className="hx-splash-mark-wrap">
          <div className="hx-splash-ring" aria-hidden="true" />
          <svg className="hx-splash-svg" width="104" height="104" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <radialGradient id="hxSplashBadgeBg" cx="50%" cy="32%" r="72%">
                <stop offset="0%" stopColor="#123aa8" />
                <stop offset="58%" stopColor="#071b5a" />
                <stop offset="100%" stopColor="#040e2c" />
              </radialGradient>
              <linearGradient id="hxSplashGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="hxSplashPrism" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#0f2f82" />
              </linearGradient>
              <radialGradient id="hxSplashSun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="55%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </radialGradient>
            </defs>

            {/* Badge unifié identique à l'icône d'application et à l'en-tête */}
            <rect x="2" y="2" width="96" height="96" rx="22" fill="url(#hxSplashBadgeBg)" />
            <rect
              x="3.5"
              y="3.5"
              width="93"
              height="93"
              rx="20.5"
              fill="none"
              stroke="#f59e0b"
              strokeOpacity="0.38"
              strokeWidth="1.5"
            />

            {/* Arc d'horizon doré */}
            <path
              className="hx-splash-arc"
              d="M14 66 Q50 22 86 66"
              fill="none"
              stroke="url(#hxSplashGold)"
              strokeWidth="5.8"
              strokeLinecap="round"
            />

            {/* Prisme architectural cobalt bordé de blanc + traverse bleu ciel */}
            <polygon
              className="hx-splash-prism"
              points="50,25 71,63 29,63"
              fill="url(#hxSplashPrism)"
              stroke="#ffffff"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <line
              className="hx-splash-base"
              x1="38.5"
              y1="49"
              x2="61.5"
              y2="49"
              stroke="#93c5fd"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Ligne de base souveraine */}
            <line
              className="hx-splash-base"
              x1="17"
              y1="73"
              x2="83"
              y2="73"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="3.6"
              strokeLinecap="round"
            />

            {/* Sommet solaire doré */}
            <circle className="hx-splash-apex" cx="50" cy="24" r="10.5" fill="#fbbf24" fillOpacity="0.22" />
            <circle className="hx-splash-apex" cx="50" cy="24" r="6.2" fill="url(#hxSplashSun)" />
          </svg>
        </div>

        <div className="hx-splash-wordmark">
          <span>HORIZON</span>
          <span className="hx-gold">XPERT</span>
        </div>
        <div className="hx-splash-tagline">
          Commerce · Équipements · Agro-Industrie · Projets
        </div>
        <div className="hx-splash-loader" aria-hidden="true">
          <div className="hx-splash-loader-bar" />
        </div>
        <div className="hx-splash-location">Lomé, Togo · Afrique de l’Ouest</div>
      </div>
    </div>
  );
};

export default HorizonXpertSplash;
