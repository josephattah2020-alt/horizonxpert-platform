import React, { useEffect, useState } from 'react';

const HX_SPLASH_KEY = 'hx_splash_seen_v7_5_2';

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
    const leaveTimer = window.setTimeout(() => setPhase('leaving'), 850);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1150);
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
        <div
          style={{
            background: '#ffffff',
            borderRadius: 22,
            padding: '18px 26px',
            boxShadow: '0 22px 55px rgba(0, 12, 52, 0.48), 0 0 0 1px rgba(255, 255, 255, 0.22)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            maxWidth: '88vw',
          }}
        >
          <img
            src="/horizonxpert-logo.webp?v=7.5.2"
            alt="HORIZONXPERT — Solutions Multisectorielles"
            width="320"
            height="96"
            decoding="sync"
            fetchPriority="high"
            style={{
              display: 'block',
              width: 'min(76vw, 320px)',
              height: 'auto',
              objectFit: 'contain',
            }}
          />
        </div>

        <div className="hx-splash-loader" aria-hidden="true" style={{ marginTop: 22 }}>
          <div className="hx-splash-loader-bar" />
        </div>
        <div className="hx-splash-location">Lomé, Togo · Afrique de l’Ouest</div>
      </div>
    </div>
  );
};

export default HorizonXpertSplash;
