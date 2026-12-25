import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { supabase } from './supabase';

export interface PublicAnalyticsTags {
  ga4_id?: string;
  gtm_id?: string;
  gsc_verification?: string;
  meta_pixel_id?: string;
  cf_analytics_token?: string;
}

const SESSION_KEY = 'hx_anon_session_v1';
const TAGS_CACHE_KEY = 'hx_public_analytics_tags_v1';

function getAnonSessionHash(): string {
  try {
    let existing = sessionStorage.getItem(SESSION_KEY);
    if (!existing) {
      existing = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(SESSION_KEY, existing);
    }
    return existing;
  } catch {
    return 's_anon';
  }
}

function detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  const w = window.innerWidth || 0;
  if (w > 0 && w <= 767) return 'mobile';
  if (w > 767 && w <= 1024) return 'tablet';
  return 'desktop';
}

function normalizeReferrer(): string {
  try {
    if (!document.referrer) return 'direct';
    const refUrl = new URL(document.referrer);
    if (refUrl.hostname === window.location.hostname) return 'internal';
    return refUrl.hostname.replace(/^www\./, '').slice(0, 120);
  } catch {
    return 'direct';
  }
}

function injectPublicTags(tags: PublicAnalyticsTags) {
  if (typeof document === 'undefined') return;

  // 1. Google Search Console verification meta tag
  if (tags.gsc_verification && /^[\w-]{10,120}$/.test(tags.gsc_verification.trim())) {
    const val = tags.gsc_verification.trim();
    let meta = document.querySelector('meta[name="google-site-verification"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'google-site-verification');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', val);
  }

  // 2. Google Analytics 4 (gtag.js)
  if (tags.ga4_id && /^G-[A-Z0-9]{5,20}$/i.test(tags.ga4_id.trim())) {
    const gaId = tags.ga4_id.trim().toUpperCase();
    if (!document.getElementById('hx-ga4-script')) {
      const s = document.createElement('script');
      s.id = 'hx-ga4-script';
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);

      const inline = document.createElement('script');
      inline.id = 'hx-ga4-init';
      inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`;
      document.head.appendChild(inline);
    }
  }

  // 3. Google Tag Manager
  if (tags.gtm_id && /^GTM-[A-Z0-9]{4,16}$/i.test(tags.gtm_id.trim())) {
    const gtmId = tags.gtm_id.trim().toUpperCase();
    if (!document.getElementById('hx-gtm-script')) {
      const s = document.createElement('script');
      s.id = 'hx-gtm-script';
      s.textContent = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`;
      document.head.appendChild(s);
    }
  }

  // 4. Meta Pixel
  if (tags.meta_pixel_id && /^\d{8,20}$/.test(tags.meta_pixel_id.trim())) {
    const px = tags.meta_pixel_id.trim();
    if (!document.getElementById('hx-meta-pixel')) {
      const s = document.createElement('script');
      s.id = 'hx-meta-pixel';
      s.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${px}');fbq('track','PageView');`;
      document.head.appendChild(s);
    }
  }

  // 5. Cloudflare Web Analytics
  if (tags.cf_analytics_token && /^[a-f0-9]{20,64}$/i.test(tags.cf_analytics_token.trim())) {
    const token = tags.cf_analytics_token.trim();
    if (!document.getElementById('hx-cf-beacon')) {
      const s = document.createElement('script');
      s.id = 'hx-cf-beacon';
      s.defer = true;
      s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', JSON.stringify({ token }));
      document.head.appendChild(s);
    }
  }
}

export function PublicVisitAndTagsTracker({ locale }: { locale: string }) {
  const { pathname } = useLocation();
  const lastLoggedRef = useRef<string>('');
  const tagsLoadedRef = useRef(false);

  // Load and inject configured public tracking tags once
  useEffect(() => {
    if (tagsLoadedRef.current) return;
    tagsLoadedRef.current = true;

    try {
      const cached = sessionStorage.getItem(TAGS_CACHE_KEY);
      if (cached) injectPublicTags(JSON.parse(cached) as PublicAnalyticsTags);
    } catch {
      // ignore
    }

    if (!supabase) return;
    void supabase
      .from('hx_public_content_items')
      .select('metadata')
      .eq('slug', 'cms-site-analytics-tags')
      .eq('status', 'published')
      .maybeSingle()
      .then(({ data }) => {
        const tags = (data?.metadata as { analytics_tags?: PublicAnalyticsTags } | null)?.analytics_tags;
        if (tags && typeof tags === 'object') {
          try {
            sessionStorage.setItem(TAGS_CACHE_KEY, JSON.stringify(tags));
          } catch {
            // ignore
          }
          injectPublicTags(tags);
        }
      });
  }, []);

  // Log public page visits silently (skip /admin)
  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    const key = `${pathname}|${locale}`;
    if (lastLoggedRef.current === key) return;
    lastLoggedRef.current = key;

    // Fire GA4 page_view if loaded
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag === 'function') {
      w.gtag('event', 'page_view', { page_path: pathname, page_title: document.title });
    }

    if (!supabase) return;
    const payload = {
      path: pathname.slice(0, 300),
      page_title: (document.title || pathname).slice(0, 180),
      referrer: normalizeReferrer(),
      locale: (locale || 'fr').slice(0, 10),
      device_type: detectDeviceType(),
      session_hash: getAnonSessionHash(),
    };
    void supabase.from('hx_page_visits').insert(payload).then(() => {});
  }, [pathname, locale]);

  return null;
}
