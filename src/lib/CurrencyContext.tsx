import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLanguage } from './Language';
import type { LocaleCode } from './hxTranslations';

export type CurrencyCode =
  | 'XOF'
  | 'EUR'
  | 'USD'
  | 'GBP'
  | 'CHF'
  | 'CAD'
  | 'XAF'
  | 'GHS'
  | 'NGN'
  | 'MAD'
  | 'ZAR'
  | 'AED';

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  nameFr: string;
  nameEn: string;
  flag: string;
  decimals: number;
  /** Units of this currency per 1 XOF (fallback reference rate). */
  ratePerXof: number;
  isFixedParity?: boolean;
}

/**
 * Official BCEAO fixed parity: 1 EUR = 655.957 XOF (exact).
 * 1 XAF = 1 XOF (exact parity between UEMOA and CEMAC CFA Francs).
 * Other rates are conservative reference rates updated automatically via open.er-api.com when available.
 */
export const CURRENCY_CATALOG: Record<CurrencyCode, CurrencyMeta> = {
  XOF: { code: 'XOF', symbol: 'FCFA', nameFr: 'Franc CFA (UEMOA)', nameEn: 'CFA Franc (WAEMU)', flag: '🇹🇬', decimals: 0, ratePerXof: 1, isFixedParity: true },
  EUR: { code: 'EUR', symbol: '€', nameFr: 'Euro', nameEn: 'Euro', flag: '🇪🇺', decimals: 0, ratePerXof: 1 / 655.957, isFixedParity: true },
  USD: { code: 'USD', symbol: '$', nameFr: 'Dollar US', nameEn: 'US Dollar', flag: '🇺🇸', decimals: 0, ratePerXof: 1 / 605 },
  GBP: { code: 'GBP', symbol: '£', nameFr: 'Livre Sterling', nameEn: 'British Pound', flag: '🇬🇧', decimals: 0, ratePerXof: 1 / 765 },
  CHF: { code: 'CHF', symbol: 'CHF', nameFr: 'Franc Suisse', nameEn: 'Swiss Franc', flag: '🇨🇭', decimals: 0, ratePerXof: 1 / 695 },
  CAD: { code: 'CAD', symbol: 'CA$', nameFr: 'Dollar Canadien', nameEn: 'Canadian Dollar', flag: '🇨🇦', decimals: 0, ratePerXof: 1 / 435 },
  XAF: { code: 'XAF', symbol: 'FCFA', nameFr: 'Franc CFA (CEMAC)', nameEn: 'CFA Franc (CEMAC)', flag: '🇨🇲', decimals: 0, ratePerXof: 1, isFixedParity: true },
  GHS: { code: 'GHS', symbol: 'GH₵', nameFr: 'Cedi Ghanéen', nameEn: 'Ghanaian Cedi', flag: '🇬🇭', decimals: 0, ratePerXof: 1 / 42 },
  NGN: { code: 'NGN', symbol: '₦', nameFr: 'Naira Nigérian', nameEn: 'Nigerian Naira', flag: '🇳🇬', decimals: 0, ratePerXof: 2.55 },
  MAD: { code: 'MAD', symbol: 'MAD', nameFr: 'Dirham Marocain', nameEn: 'Moroccan Dirham', flag: '🇲🇦', decimals: 0, ratePerXof: 1 / 61 },
  ZAR: { code: 'ZAR', symbol: 'R', nameFr: 'Rand Sud-Africain', nameEn: 'South African Rand', flag: '🇿🇦', decimals: 0, ratePerXof: 1 / 33 },
  AED: { code: 'AED', symbol: 'AED', nameFr: 'Dirham EAU', nameEn: 'UAE Dirham', flag: '🇦🇪', decimals: 0, ratePerXof: 1 / 165 },
};

export const CURRENCY_LIST: CurrencyMeta[] = Object.values(CURRENCY_CATALOG);

interface CountryProfile {
  countryCode: string;
  countryNameFr: string;
  countryNameEn: string;
  flag: string;
  currency: CurrencyCode;
  officialLocale: LocaleCode;
}

const COUNTRY_MAP: Record<string, CountryProfile> = {
  TG: { countryCode: 'TG', countryNameFr: 'Togo', countryNameEn: 'Togo', flag: '🇹🇬', currency: 'XOF', officialLocale: 'fr' },
  BJ: { countryCode: 'BJ', countryNameFr: 'Bénin', countryNameEn: 'Benin', flag: '🇧🇯', currency: 'XOF', officialLocale: 'fr' },
  BF: { countryCode: 'BF', countryNameFr: 'Burkina Faso', countryNameEn: 'Burkina Faso', flag: '🇧🇫', currency: 'XOF', officialLocale: 'fr' },
  CI: { countryCode: 'CI', countryNameFr: 'Côte d’Ivoire', countryNameEn: 'Côte d’Ivoire', flag: '🇨🇮', currency: 'XOF', officialLocale: 'fr' },
  SN: { countryCode: 'SN', countryNameFr: 'Sénégal', countryNameEn: 'Senegal', flag: '🇸🇳', currency: 'XOF', officialLocale: 'fr' },
  ML: { countryCode: 'ML', countryNameFr: 'Mali', countryNameEn: 'Mali', flag: '🇲🇱', currency: 'XOF', officialLocale: 'fr' },
  NE: { countryCode: 'NE', countryNameFr: 'Niger', countryNameEn: 'Niger', flag: '🇳🇪', currency: 'XOF', officialLocale: 'fr' },
  GW: { countryCode: 'GW', countryNameFr: 'Guinée-Bissau', countryNameEn: 'Guinea-Bissau', flag: '🇬🇼', currency: 'XOF', officialLocale: 'pt' },
  CM: { countryCode: 'CM', countryNameFr: 'Cameroun', countryNameEn: 'Cameroon', flag: '🇨🇲', currency: 'XAF', officialLocale: 'fr' },
  GA: { countryCode: 'GA', countryNameFr: 'Gabon', countryNameEn: 'Gabon', flag: '🇬🇦', currency: 'XAF', officialLocale: 'fr' },
  CG: { countryCode: 'CG', countryNameFr: 'Congo', countryNameEn: 'Congo', flag: '🇨🇬', currency: 'XAF', officialLocale: 'fr' },
  TD: { countryCode: 'TD', countryNameFr: 'Tchad', countryNameEn: 'Chad', flag: '🇹🇩', currency: 'XAF', officialLocale: 'fr' },
  CF: { countryCode: 'CF', countryNameFr: 'Centrafrique', countryNameEn: 'CAR', flag: '🇨🇫', currency: 'XAF', officialLocale: 'fr' },
  GH: { countryCode: 'GH', countryNameFr: 'Ghana', countryNameEn: 'Ghana', flag: '🇬🇭', currency: 'GHS', officialLocale: 'en' },
  NG: { countryCode: 'NG', countryNameFr: 'Nigeria', countryNameEn: 'Nigeria', flag: '🇳🇬', currency: 'NGN', officialLocale: 'en' },
  MA: { countryCode: 'MA', countryNameFr: 'Maroc', countryNameEn: 'Morocco', flag: '🇲🇦', currency: 'MAD', officialLocale: 'fr' },
  ZA: { countryCode: 'ZA', countryNameFr: 'Afrique du Sud', countryNameEn: 'South Africa', flag: '🇿🇦', currency: 'ZAR', officialLocale: 'en' },
  FR: { countryCode: 'FR', countryNameFr: 'France', countryNameEn: 'France', flag: '🇫🇷', currency: 'EUR', officialLocale: 'fr' },
  BE: { countryCode: 'BE', countryNameFr: 'Belgique', countryNameEn: 'Belgium', flag: '🇧🇪', currency: 'EUR', officialLocale: 'fr' },
  LU: { countryCode: 'LU', countryNameFr: 'Luxembourg', countryNameEn: 'Luxembourg', flag: '🇱🇺', currency: 'EUR', officialLocale: 'fr' },
  DE: { countryCode: 'DE', countryNameFr: 'Allemagne', countryNameEn: 'Germany', flag: '🇩🇪', currency: 'EUR', officialLocale: 'en' },
  NL: { countryCode: 'NL', countryNameFr: 'Pays-Bas', countryNameEn: 'Netherlands', flag: '🇳🇱', currency: 'EUR', officialLocale: 'en' },
  IT: { countryCode: 'IT', countryNameFr: 'Italie', countryNameEn: 'Italy', flag: '🇮🇹', currency: 'EUR', officialLocale: 'en' },
  ES: { countryCode: 'ES', countryNameFr: 'Espagne', countryNameEn: 'Spain', flag: '🇪🇸', currency: 'EUR', officialLocale: 'es' },
  PT: { countryCode: 'PT', countryNameFr: 'Portugal', countryNameEn: 'Portugal', flag: '🇵🇹', currency: 'EUR', officialLocale: 'pt' },
  CH: { countryCode: 'CH', countryNameFr: 'Suisse', countryNameEn: 'Switzerland', flag: '🇨🇭', currency: 'CHF', officialLocale: 'fr' },
  GB: { countryCode: 'GB', countryNameFr: 'Royaume-Uni', countryNameEn: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', officialLocale: 'en' },
  US: { countryCode: 'US', countryNameFr: 'États-Unis', countryNameEn: 'United States', flag: '🇺🇸', currency: 'USD', officialLocale: 'en' },
  CA: { countryCode: 'CA', countryNameFr: 'Canada', countryNameEn: 'Canada', flag: '🇨🇦', currency: 'CAD', officialLocale: 'fr' },
  AE: { countryCode: 'AE', countryNameFr: 'Émirats Arabes Unis', countryNameEn: 'UAE', flag: '🇦🇪', currency: 'AED', officialLocale: 'en' },
  BR: { countryCode: 'BR', countryNameFr: 'Brésil', countryNameEn: 'Brazil', flag: '🇧🇷', currency: 'USD', officialLocale: 'pt' },
};

const TZ_COUNTRY_FALLBACK: Record<string, string> = {
  'Africa/Lome': 'TG',
  'Africa/Porto-Novo': 'BJ',
  'Africa/Abidjan': 'CI',
  'Africa/Dakar': 'SN',
  'Africa/Bamako': 'ML',
  'Africa/Ouagadougou': 'BF',
  'Africa/Niamey': 'NE',
  'Africa/Douala': 'CM',
  'Africa/Libreville': 'GA',
  'Africa/Accra': 'GH',
  'Africa/Lagos': 'NG',
  'Africa/Casablanca': 'MA',
  'Africa/Johannesburg': 'ZA',
  'Europe/Paris': 'FR',
  'Europe/Brussels': 'BE',
  'Europe/Luxembourg': 'LU',
  'Europe/Berlin': 'DE',
  'Europe/Amsterdam': 'NL',
  'Europe/Madrid': 'ES',
  'Europe/Lisbon': 'PT',
  'Europe/Zurich': 'CH',
  'Europe/London': 'GB',
  'America/New_York': 'US',
  'America/Chicago': 'US',
  'America/Los_Angeles': 'US',
  'America/Toronto': 'CA',
  'America/Montreal': 'CA',
  'Asia/Dubai': 'AE',
};

const LS_CURRENCY = 'hx-currency';
const LS_CURRENCY_MANUAL = 'hx-currency-manual';
const LS_GEO_CACHE = 'hx-geo-profile-v1';
const LS_FX_CACHE = 'hx-fx-rates-v1';

const isCurrency = (val: string | null | undefined): val is CurrencyCode =>
  !!val && val in CURRENCY_CATALOG;

function inferCountryFromBrowser(): CountryProfile {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const code = TZ_COUNTRY_FALLBACK[tz];
    if (code && COUNTRY_MAP[code]) return COUNTRY_MAP[code];
    const lang = (navigator.language || '').toUpperCase();
    const region = lang.split('-')[1];
    if (region && COUNTRY_MAP[region]) return COUNTRY_MAP[region];
  } catch {
    // Ignore restricted environments.
  }
  return COUNTRY_MAP.TG;
}

export interface CurrencyContextValue {
  currency: CurrencyCode;
  currencyMeta: CurrencyMeta;
  setCurrency: (code: CurrencyCode) => void;
  country: CountryProfile;
  isAutoDetected: boolean;
  ratesPerXof: Record<CurrencyCode, number>;
  ratesSource: 'live' | 'reference';
  ratesUpdatedAt: string | null;
  convertFromXof: (amountXof: number, target?: CurrencyCode) => number;
  convertBetween: (amount: number, from: CurrencyCode, to: CurrencyCode) => number;
  formatFromXof: (amountXof: number, opts?: { compact?: boolean; target?: CurrencyCode; includeDecimals?: boolean }) => string;
  formatXofReference: (amountXof: number, compact?: boolean) => string;
  resetToAutoLocation: () => void;
}

const DEFAULT_RATES: Record<CurrencyCode, number> = Object.fromEntries(
  CURRENCY_LIST.map((c) => [c.code, c.ratePerXof])
) as Record<CurrencyCode, number>;

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: 'XOF',
  currencyMeta: CURRENCY_CATALOG.XOF,
  setCurrency: () => {},
  country: COUNTRY_MAP.TG,
  isAutoDetected: true,
  ratesPerXof: DEFAULT_RATES,
  ratesSource: 'reference',
  ratesUpdatedAt: null,
  convertFromXof: (v) => v,
  convertBetween: (v) => v,
  formatFromXof: (v) => `${Math.round(v).toLocaleString('fr-FR')} FCFA`,
  formatXofReference: (v) => `${Math.round(v).toLocaleString('fr-FR')} FCFA`,
  resetToAutoLocation: () => {},
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const { locale, setAutoLanguage } = useLanguage();

  const [country, setCountry] = useState<CountryProfile>(() => {
    try {
      const cached = localStorage.getItem(LS_GEO_CACHE);
      if (cached) {
        const parsed = JSON.parse(cached) as { code?: string; ts?: number };
        if (parsed.code && COUNTRY_MAP[parsed.code] && parsed.ts && Date.now() - parsed.ts < 86400_000) {
          return COUNTRY_MAP[parsed.code];
        }
      }
    } catch {
      // Ignore storage errors.
    }
    return inferCountryFromBrowser();
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(LS_CURRENCY);
      if (isCurrency(saved)) return saved;
    } catch {
      // Ignore storage errors.
    }
    return country.currency;
  });

  const [isAutoDetected, setIsAutoDetected] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LS_CURRENCY_MANUAL) !== '1';
    } catch {
      return true;
    }
  });

  const [ratesPerXof, setRatesPerXof] = useState<Record<CurrencyCode, number>>(() => {
    try {
      const cached = localStorage.getItem(LS_FX_CACHE);
      if (cached) {
        const parsed = JSON.parse(cached) as { rates?: Partial<Record<CurrencyCode, number>>; ts?: number };
        if (parsed.rates && parsed.ts && Date.now() - parsed.ts < 43200_000) {
          return { ...DEFAULT_RATES, ...parsed.rates, XOF: 1, XAF: 1, EUR: 1 / 655.957 };
        }
      }
    } catch {
      // Ignore storage errors.
    }
    return DEFAULT_RATES;
  });

  const [ratesSource, setRatesSource] = useState<'live' | 'reference'>('reference');
  const [ratesUpdatedAt, setRatesUpdatedAt] = useState<string | null>(null);

  // 1. Privacy-friendly IP country detection (no browser geolocation permission prompt)
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2400);

    async function detectGeo() {
      try {
        const cached = localStorage.getItem(LS_GEO_CACHE);
        if (cached) {
          const parsed = JSON.parse(cached) as { code?: string; ts?: number };
          if (parsed.code && COUNTRY_MAP[parsed.code] && parsed.ts && Date.now() - parsed.ts < 86400_000) {
            const prof = COUNTRY_MAP[parsed.code];
            if (active) {
              setCountry(prof);
              if (localStorage.getItem(LS_CURRENCY_MANUAL) !== '1') {
                setCurrencyState(prof.currency);
              }
              setAutoLanguage(prof.officialLocale);
            }
            return;
          }
        }
      } catch {
        // Ignore storage read errors.
      }

      try {
        const res = await fetch('https://get.geojs.io/v1/ip/country.json', { signal: controller.signal });
        if (!res.ok) return;
        const data = (await res.json()) as { country?: string; name?: string };
        const code = (data.country || '').toUpperCase();
        if (!active || !code) return;
        const profile: CountryProfile = COUNTRY_MAP[code] || {
          countryCode: code,
          countryNameFr: data.name || code,
          countryNameEn: data.name || code,
          flag: '🌍',
          currency: 'USD',
          officialLocale: 'en',
        };
        setCountry(profile);
        try {
          localStorage.setItem(LS_GEO_CACHE, JSON.stringify({ code: profile.countryCode, ts: Date.now() }));
        } catch {
          // Optional cache.
        }
        const manualCurrency = (() => {
          try {
            return localStorage.getItem(LS_CURRENCY_MANUAL) === '1';
          } catch {
            return false;
          }
        })();
        if (!manualCurrency) {
          setCurrencyState(profile.currency);
          setIsAutoDetected(true);
        }
        setAutoLanguage(profile.officialLocale);
      } catch {
        // Silent graceful fallback to timezone/browser profile.
      } finally {
        window.clearTimeout(timer);
      }
    }

    void detectGeo();
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [setAutoLanguage]);

  // 2. Live exchange rate refresh (cached 12h, BCEAO fixed EUR/XOF parity preserved)
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3000);

    async function refreshRates() {
      try {
        const cached = localStorage.getItem(LS_FX_CACHE);
        if (cached) {
          const parsed = JSON.parse(cached) as { rates?: Partial<Record<CurrencyCode, number>>; ts?: number; updatedAt?: string };
          if (parsed.rates && parsed.ts && Date.now() - parsed.ts < 43200_000) {
            if (active) {
              setRatesPerXof({ ...DEFAULT_RATES, ...parsed.rates, XOF: 1, XAF: 1, EUR: 1 / 655.957 });
              setRatesSource('live');
              setRatesUpdatedAt(parsed.updatedAt || null);
            }
            return;
          }
        }
        const res = await fetch('https://open.er-api.com/v6/latest/XOF', { signal: controller.signal });
        if (!res.ok) return;
        const json = (await res.json()) as { rates?: Record<string, number>; time_last_update_utc?: string };
        if (!active || !json.rates) return;
        const next: Record<CurrencyCode, number> = { ...DEFAULT_RATES };
        for (const item of CURRENCY_LIST) {
          if (item.code === 'XOF' || item.code === 'XAF') {
            next[item.code] = 1;
          } else if (item.code === 'EUR') {
            next.EUR = 1 / 655.957;
          } else if (typeof json.rates[item.code] === 'number' && json.rates[item.code] > 0) {
            next[item.code] = json.rates[item.code];
          }
        }
        const updatedAt = json.time_last_update_utc ? json.time_last_update_utc.slice(0, 16) : new Date().toISOString().slice(0, 10);
        setRatesPerXof(next);
        setRatesSource('live');
        setRatesUpdatedAt(updatedAt);
        try {
          localStorage.setItem(LS_FX_CACHE, JSON.stringify({ rates: next, ts: Date.now(), updatedAt }));
        } catch {
          // Optional cache.
        }
      } catch {
        // Keep conservative built-in reference rates silently.
      } finally {
        window.clearTimeout(timer);
      }
    }

    void refreshRates();
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    setIsAutoDetected(false);
    try {
      localStorage.setItem(LS_CURRENCY, code);
      localStorage.setItem(LS_CURRENCY_MANUAL, '1');
    } catch {
      // Optional storage.
    }
  };

  const resetToAutoLocation = () => {
    try {
      localStorage.removeItem(LS_CURRENCY_MANUAL);
      localStorage.removeItem(LS_CURRENCY);
    } catch {
      // Optional storage.
    }
    setCurrencyState(country.currency);
    setIsAutoDetected(true);
  };

  const value = useMemo<CurrencyContextValue>(() => {
    const numLocale = locale === 'fr' ? 'fr-FR' : locale === 'es' ? 'es-ES' : locale === 'pt' ? 'pt-PT' : 'en-US';

    const convertFromXof = (amountXof: number, target: CurrencyCode = currency) =>
      amountXof * (ratesPerXof[target] ?? DEFAULT_RATES[target]);

    const convertBetween = (amount: number, from: CurrencyCode, to: CurrencyCode) => {
      if (from === to) return amount;
      const fromRate = ratesPerXof[from] ?? DEFAULT_RATES[from];
      const toRate = ratesPerXof[to] ?? DEFAULT_RATES[to];
      return (amount / fromRate) * toRate;
    };

    const formatNumber = (val: number, maxFrac = 0) =>
      new Intl.NumberFormat(numLocale, { maximumFractionDigits: maxFrac, minimumFractionDigits: maxFrac > 0 ? maxFrac : 0 }).format(val);

    const formatFromXof = (
      amountXof: number,
      opts?: { compact?: boolean; target?: CurrencyCode; includeDecimals?: boolean }
    ) => {
      const target = opts?.target ?? currency;
      const meta = CURRENCY_CATALOG[target];
      const converted = convertFromXof(amountXof, target);
      const abs = Math.abs(converted);
      const sign = converted < 0 ? '-' : '';

      if (opts?.compact) {
        if (abs >= 1_000_000_000) {
          const v = formatNumber(abs / 1_000_000_000, 2);
          return target === 'XOF' || target === 'XAF' ? `${sign}${v} Md ${meta.symbol}` : `${sign}${meta.symbol}${v}B`;
        }
        if (abs >= 1_000_000) {
          const v = formatNumber(abs / 1_000_000, abs >= 100_000_000 ? 1 : 2);
          return target === 'XOF' || target === 'XAF'
            ? `${sign}${v} M ${meta.symbol}`
            : target === 'EUR' || target === 'CHF' || target === 'MAD' || target === 'AED'
              ? `${sign}${v} M ${meta.symbol}`
              : `${sign}${meta.symbol}${v}M`;
        }
        if (abs >= 1_000) {
          const v = formatNumber(abs / 1_000, 1);
          return target === 'XOF' || target === 'XAF'
            ? `${sign}${v} k ${meta.symbol}`
            : target === 'EUR' || target === 'CHF' || target === 'MAD' || target === 'AED'
              ? `${sign}${v} k${meta.symbol}`
              : `${sign}${meta.symbol}${v}k`;
        }
      }

      const formatted = formatNumber(abs, opts?.includeDecimals ? 2 : 0);
      if (target === 'XOF' || target === 'XAF' || target === 'EUR' || target === 'CHF' || target === 'MAD' || target === 'AED') {
        return `${sign}${formatted} ${meta.symbol}`;
      }
      return `${sign}${meta.symbol}${formatted}`;
    };

    const formatXofReference = (amountXof: number, compact = false) =>
      formatFromXof(amountXof, { compact, target: 'XOF' });

    return {
      currency,
      currencyMeta: CURRENCY_CATALOG[currency],
      setCurrency,
      country,
      isAutoDetected,
      ratesPerXof,
      ratesSource,
      ratesUpdatedAt,
      convertFromXof,
      convertBetween,
      formatFromXof,
      formatXofReference,
      resetToAutoLocation,
    };
  }, [currency, country, isAutoDetected, locale, ratesPerXof, ratesSource, ratesUpdatedAt]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export const useCurrency = () => useContext(CurrencyContext);
