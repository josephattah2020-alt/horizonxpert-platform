import React, { useEffect, useState } from 'react';

const HX_SPLASH_KEY = 'hx_splash_seen_v4_0';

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
      aria-label="Chargement de HorizonXpert"
      onClick={() => setPhase('leaving')}
    >
      <div className="hx-splash-ambient" aria-hidden="true" />
      <div className="hx-splash-core">
        <div className="hx-splash-mark-wrap">
          <div className="hx-splash-ring" aria-hidden="true" />
          <img
            src="/horizonxpert-globe-mark.png?v=4.0.0"
            alt="HorizonXpert"
            className="hx-splash-globe-img"
            width="136"
            height="112"
            decoding="sync"
            fetchPriority="high"
          />
        </div>

        <div className="hx-splash-wordmark hx-splash-wordmark-official">
          <span>Horizon</span>
          <span className="hx-gold">Xpert</span>
        </div>
        <div className="hx-splash-tagline hx-splash-tagline-official">
          Solutions Multisectorielles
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
