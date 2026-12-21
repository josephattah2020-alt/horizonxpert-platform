import React, { useEffect, useState } from 'react';

const HX_SPLASH_KEY = 'hx_splash_seen_v3';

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
    const leaveTimer = window.setTimeout(() => setPhase('leaving'), 1500);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1950);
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
          <svg className="hx-splash-svg" width="96" height="96" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="hxSplashBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
              <linearGradient id="hxSplashGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fcd34d" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            {/* Arc d'horizon ascendant */}
            <path
              className="hx-splash-arc"
              d="M14 66 Q50 22 86 66"
              fill="none"
              stroke="url(#hxSplashGold)"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            {/* Prisme institutionnel HX */}
            <polygon
              className="hx-splash-prism"
              points="50,24 72,62 28,62"
              fill="none"
              stroke="url(#hxSplashBlue)"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Ligne de base souveraine */}
            <line
              className="hx-splash-base"
              x1="18"
              y1="72"
              x2="82"
              y2="72"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Sommet doré */}
            <circle className="hx-splash-apex" cx="50" cy="24" r="6.5" fill="url(#hxSplashGold)" />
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
