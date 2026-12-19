export type EquipmallPublicMetrics = {
  activeOffers: number;
  languages: number;
  pilotCountries: string[];
  earnActive: boolean;
  escrowActive: boolean;
  portalUrl: string;
  source: 'live' | 'verified-baseline';
  updatedAt: string;
};

const CACHE_KEY = 'hx_eqm_public_metrics_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

export const VERIFIED_EQUIPMALL_BASELINE: EquipmallPublicMetrics = {
  activeOffers: 925,
  languages: 12,
  pilotCountries: ['Togo', 'Mali'],
  earnActive: true,
  escrowActive: true,
  portalUrl: 'https://equipmall-superapp.phattah6.workers.dev/',
  source: 'verified-baseline',
  updatedAt: '2026-12-18'
};

export async function fetchEquipmallPublicMetrics(): Promise<EquipmallPublicMetrics> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { ts: number; data: EquipmallPublicMetrics };
      if (parsed?.ts && Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data?.activeOffers) {
        return parsed.data;
      }
    }
  } catch {}

  const endpoint = (import.meta.env.VITE_EQUIPMALL_PUBLIC_METRICS_URL || '').trim();
  if (endpoint) {
    try {
      const res = await fetch(endpoint, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const json = await res.json();
        const live: EquipmallPublicMetrics = {
          activeOffers: Number(json.activeOffers || json.offers_count || VERIFIED_EQUIPMALL_BASELINE.activeOffers),
          languages: Number(json.languages || VERIFIED_EQUIPMALL_BASELINE.languages),
          pilotCountries: Array.isArray(json.pilotCountries) ? json.pilotCountries : VERIFIED_EQUIPMALL_BASELINE.pilotCountries,
          earnActive: json.earnActive !== false,
          escrowActive: json.escrowActive !== false,
          portalUrl: typeof json.portalUrl === 'string' && json.portalUrl.startsWith('http') ? json.portalUrl : VERIFIED_EQUIPMALL_BASELINE.portalUrl,
          source: 'live',
          updatedAt: new Date().toISOString().slice(0, 10)
        };
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: live }));
        } catch {}
        return live;
      }
    } catch {}
  }

  return VERIFIED_EQUIPMALL_BASELINE;
}
