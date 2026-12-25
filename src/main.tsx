import React, { Suspense, lazy, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './lib/Language';
import { CurrencyProvider } from './lib/CurrencyContext';
import { SiteCmsProvider, useCmsSeoOverride, useCmsGeoProfile } from './lib/siteCms';
import { PublicVisitAndTagsTracker } from './lib/visitTracker';
import { resolveRouteSeo } from './lib/seoConfig';
import './styles.css';
import './hx-horizontal-rails.css';
import './hx-v3-overhaul.css';
import './hx-v4-design-system.css';
import './hx-v61-ux.css';
import './hx-v63-editorial.css';
import './hx-v67-brand.css';
import Layout from './components/Layout';
import HorizonXpertSplash from './components/HorizonXpertSplash';
import Home from './pages/Home';
import { ContentPage, DivisionsPage, DivisionPage, Contact, Workspace, NotFound } from './pages/Pages';

const SearchPage = lazy(() => import('./pages/Search'));
const ContentDetail = lazy(() => import('./pages/ContentDetail'));
const RequestsPage = lazy(() => import('./pages/RequestsPage'));
const CrowdfundingPage = lazy(() => import('./pages/CrowdfundingPage'));
const AdsPage = lazy(() => import('./pages/AdsPage'));
const InvestmentPage = lazy(() => import('./pages/InvestmentPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const AgroPlateauxProjectPage = lazy(() => import('./pages/AgroPlateauxProjectPage'));
const GoshenEphraimProjectPage = lazy(() => import('./pages/GoshenEphraimProjectPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
import PublicServicesPage from './components/PublicServices';
const EcosystemHubPage = lazy(() => import('./pages/EcosystemHubPage'));
const AdminControlCenter = lazy(() => import('./pages/AdminControlCenter'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const FaqGuidePage = lazy(() => import('./pages/FaqGuidePage'));
const FounderStoryPage = lazy(() => import('./pages/FounderStoryPage'));
const PressKitPage = lazy(() => import('./pages/PressKitPage'));

function RouteLoading() {
  const { locale } = useLanguage();
  return (
    <section role="status" aria-live="polite" style={{ minHeight: '45vh', display: 'grid', placeItems: 'center', color: '#536578', fontSize: 14 }}>
      {locale === 'fr' ? 'Chargement de l’espace…' : 'Loading workspace…'}
    </section>
  );
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function Metadata() {
  const { locale } = useLanguage();
  const { pathname } = useLocation();
  const seoOverride = useCmsSeoOverride(pathname, locale);
  const geoProfile = useCmsGeoProfile();

  useEffect(() => {
    const baseSeo = resolveRouteSeo(pathname, locale);
    const seo = {
      ...baseSeo,
      title: seoOverride?.title || baseSeo.title,
      description: seoOverride?.description || baseSeo.description,
      keywords: seoOverride?.keywords || baseSeo.keywords,
      ogImage: seoOverride?.ogImage || baseSeo.ogImage,
      robots:
        typeof seoOverride?.noindex === 'boolean'
          ? seoOverride.noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
          : baseSeo.robots,
    };
    document.documentElement.lang = locale || 'fr';
    document.title = seo.title;

    upsertMeta('meta[name="description"]', 'name', 'description', seo.description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
    upsertMeta('meta[name="robots"]', 'name', 'robots', seo.robots);

    upsertMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonicalUrl);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', seo.ogLocale);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage);

    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seo.canonicalUrl);
    if (geoProfile) {
      let ld = document.getElementById('hx-live-geo-jsonld');
      if (!ld) {
        ld = document.createElement('script');
        ld.id = 'hx-live-geo-jsonld';
        ld.setAttribute('type', 'application/ld+json');
        document.head.appendChild(ld);
      }
      const md = (geoProfile.metadata || {}) as Record<string, string>;
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: geoProfile.title || 'HORIZONXPERT',
        description: (locale === 'en' ? geoProfile.translations?.en?.body : geoProfile.translations?.fr?.body) || geoProfile.body || geoProfile.excerpt,
        url: 'https://horizonxpert-portal.phattah6.workers.dev/',
        areaServed: md.geo_focus || 'Togo, West Africa',
        sameAs: [
          'https://equipmall-superapp.phattah6.workers.dev/',
          'https://nenyo-sovereign-os.phattah6.workers.dev/',
        ],
      });
    }
  }, [pathname, locale, seoOverride, geoProfile]);

  return <PublicVisitAndTagsTracker locale={locale} />;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LanguageProvider>
      <CurrencyProvider>
        <SiteCmsProvider>
        <BrowserRouter>
          <HorizonXpertSplash />
          <Metadata />
          <Routes>
            <Route
              path="admin"
              element={
                <Suspense fallback={<RouteLoading />}>
                  <AdminControlCenter />
                </Suspense>
              }
            />
            <Route
              element={
                <Suspense fallback={<RouteLoading />}>
                  <Layout />
                </Suspense>
              }
            >
              <Route index element={<Home />} />
              <Route path="about" element={<ContentPage kind="about" />} />
              <Route path="founder" element={<Suspense fallback={<RouteLoading />}><FounderStoryPage /></Suspense>} />
              <Route path="our-story" element={<Suspense fallback={<RouteLoading />}><FounderStoryPage /></Suspense>} />
              <Route path="press" element={<Suspense fallback={<RouteLoading />}><PressKitPage /></Suspense>} />
              <Route path="divisions" element={<DivisionsPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/agro-industrie-plateaux" element={<Suspense fallback={<RouteLoading />}><AgroPlateauxProjectPage /></Suspense>} />
              <Route path="projects/danyi-wetrope" element={<Navigate to="/projects/agro-industrie-plateaux" replace />} />
              <Route path="projects/goshen-ephraim" element={<Suspense fallback={<RouteLoading />}><GoshenEphraimProjectPage /></Suspense>} />
              <Route path="ecosystems" element={<EcosystemHubPage />} />
              <Route path="divisions/:slug" element={<DivisionPage />} />
              <Route path="modules" element={<Navigate to="/solutions" replace />} />
              <Route path="modules/:code" element={<Navigate to="/solutions" replace />} />
              <Route path="global-trade" element={<DivisionPage trade />} />
              <Route path="equipmall" element={<ContentPage kind="equipmall" />} />
              <Route path="solutions" element={<PublicServicesPage />} />
              <Route path="partners" element={<Suspense fallback={<RouteLoading />}><PartnersPage /></Suspense>} />
              <Route path="news" element={<NewsPage />} />
              <Route path="contact" element={<Contact />} />
              <Route path="faq" element={<Suspense fallback={<RouteLoading />}><FaqGuidePage initialTab="faq" /></Suspense>} />
              <Route path="guide" element={<Suspense fallback={<RouteLoading />}><FaqGuidePage initialTab="guide" /></Suspense>} />
              <Route path="search" element={<SearchPage />} />
              <Route path="content/:slug" element={<ContentDetail />} />
              <Route path="requests" element={<RequestsPage />} />
              <Route
                path="crowdfunding/equipmall-lome" element={<Suspense fallback={<RouteLoading />}><CrowdfundingPage /></Suspense>} />
              <Route path="crowdfunding"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <CrowdfundingPage />
                  </Suspense>
                }
              />
              <Route
                path="ads"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <AdsPage />
                  </Suspense>
                }
              />
              <Route path="invest" element={<InvestmentPage />} />
              <Route
                path="mentions-legales"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <LegalPage kind="legal" />
                  </Suspense>
                }
              />
              <Route
                path="confidentialite"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <LegalPage kind="privacy" />
                  </Suspense>
                }
              />
              <Route
                path="cgu"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <LegalPage kind="terms" />
                  </Suspense>
                }
              />
              <Route path="en" element={<Home />} />
              <Route path="en/about" element={<ContentPage kind="about" />} />
              <Route path="en/founder" element={<Suspense fallback={<RouteLoading />}><FounderStoryPage /></Suspense>} />
              <Route path="en/press" element={<Suspense fallback={<RouteLoading />}><PressKitPage /></Suspense>} />
              <Route path="en/projects" element={<ProjectsPage />} />
              <Route path="en/projects/agro-industrie-plateaux" element={<Suspense fallback={<RouteLoading />}><AgroPlateauxProjectPage /></Suspense>} />
              <Route path="en/projects/goshen-ephraim" element={<Suspense fallback={<RouteLoading />}><GoshenEphraimProjectPage /></Suspense>} />
              <Route path="en/invest" element={<InvestmentPage />} />
              <Route path="es" element={<Home />} />
              <Route path="pt" element={<Home />} />
              <Route path="account" element={<Workspace />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
        </SiteCmsProvider>
      </CurrencyProvider>
    </LanguageProvider>
  </React.StrictMode>
);
