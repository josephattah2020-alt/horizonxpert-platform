export type EquipmallMetricAvailability = 'live' | 'unavailable';

export type EquipmallPublicMetrics = {
  availability: EquipmallMetricAvailability;
  activeOffers: number | null;
  languages: number | null;
  pilotCountries: string[];
  earnActive: boolean | null;
  escrowActive: boolean | null;
  portalUrl: string;
  source: 'live-api' | 'unavailable';
  verifiedAt: string | null;
  scope: string;
  error?: string;
};

const CACHE_KEY = 'hx_eqm_public_metrics_v4';
const CACHE_TTL_MS = 10 * 60 * 1000;
const OFFICIAL_EQUIPMALL_URL = 'https://equipmall-superapp.phattah6.workers.dev/';

/**
 * V4 P0 (AUD-005): Never fabricate live metrics or active service flags when the API is
 * unconfigured or unreachable. Return an explicit `unavailable` state with scope & error.
 */
export const UNAVAILABLE_EQUIPMALL_METRICS: EquipmallPublicMetrics = {
  availability: 'unavailable',
  activeOffers: null,
  languages: null,
  pilotCountries: ['Togo', 'Mali'],
  earnActive: null,
  escrowActive: null,
  portalUrl: OFFICIAL_EQUIPMALL_URL,
  source: 'unavailable',
  verifiedAt: null,
  scope: 'Plateforme EQUIPMALL distincte — indicateurs temps réel soumis à API live',
  error: 'API publique EQUIPMALL non configurée ou temporairement indisponible'
};

/**
 * Legacy alias retained only for backwards compatibility with older imports;
 * strictly carries the honest `unavailable` contract (no hardcoded 925 or true flags).
 */
export const VERIFIED_EQUIPMALL_BASELINE: EquipmallPublicMetrics = UNAVAILABLE_EQUIPMALL_METRICS;

export async function fetchEquipmallPublicMetrics(): Promise<EquipmallPublicMetrics> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { ts: number; data: EquipmallPublicMetrics };
      if (
        parsed?.ts &&
        Date.now() - parsed.ts < CACHE_TTL_MS &&
        parsed.data?.availability === 'live'
      ) {
        return parsed.data;
      }
    }
  } catch {
    // ignore storage read issues
  }

  const endpoint = (import.meta.env.VITE_EQUIPMALL_PUBLIC_METRICS_URL || '').trim();
  if (!endpoint) {
    return UNAVAILABLE_EQUIPMALL_METRICS;
  }

  try {
    const res = await fetch(endpoint, { headers: { Accept: 'application/json' } });
    if (!res.ok) {
      return {
        ...UNAVAILABLE_EQUIPMALL_METRICS,
        error: `Réponse API EQUIPMALL non exploitable (HTTP ${res.status})`
      };
    }
    const json = await res.json();
    const parsedOffers = Number(json.activeOffers ?? json.offers_count);
    const parsedLanguages = Number(json.languages);

    const live: EquipmallPublicMetrics = {
      availability: 'live',
      activeOffers: Number.isFinite(parsedOffers) && parsedOffers >= 0 ? parsedOffers : null,
      languages: Number.isFinite(parsedLanguages) && parsedLanguages > 0 ? parsedLanguages : null,
      pilotCountries: Array.isArray(json.pilotCountries) ? json.pilotCountries.map(String) : [],
      earnActive: typeof json.earnActive === 'boolean' ? json.earnActive : null,
      escrowActive: typeof json.escrowActive === 'boolean' ? json.escrowActive : null,
      portalUrl:
        typeof json.portalUrl === 'string' && json.portalUrl.startsWith('http')
          ? json.portalUrl
          : OFFICIAL_EQUIPMALL_URL,
      source: 'live-api',
      verifiedAt: typeof json.updatedAt === 'string' ? json.updatedAt : new Date().toISOString().slice(0, 10),
      scope: 'Données retournées en direct par l’API publique EQUIPMALL'
    };

    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: live }));
    } catch {
      // ignore storage write issues
    }
    return live;
  } catch {
    return {
      ...UNAVAILABLE_EQUIPMALL_METRICS,
      error: 'Connexion impossible à l’API publique EQUIPMALL'
    };
  }
}
