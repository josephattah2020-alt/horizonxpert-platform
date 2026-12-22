import React, { Suspense, lazy, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './lib/Language';
import type { MetaPage } from './lib/hxTranslations';
import './styles.css';
import './hx-horizontal-rails.css';
import './hx-v3-overhaul.css';
import './hx-v4-design-system.css';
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
const NewsPage = lazy(() => import('./pages/NewsPage'));
import PublicServicesPage from './components/PublicServices';
const EcosystemHubPage = lazy(() => import('./pages/EcosystemHubPage'));
const AdminControlCenter = lazy(() => import('./pages/AdminControlCenter'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));

function RouteLoading() {
  const { locale } = useLanguage();
  return (
    <section role="status" aria-live="polite" style={{ minHeight: '45vh', display: 'grid', placeItems: 'center', color: '#536578', fontSize: 14 }}>
      {locale === 'fr' ? 'Chargement de l’espace…' : 'Loading workspace…'}
    </section>
  );
}

const siteName = 'HORIZONXPERT';
const routeMetaKey: Record<string, MetaPage> = {
  '/': 'home',
  '/about': 'about',
  '/divisions': 'divisions',
  '/ecosystems': 'divisions',
  '/equipmall': 'equipmall',
  '/solutions': 'solutions',
  '/partners': 'partners',
  '/contact': 'contact',
  '/search': 'home',
  '/account': 'account',
  '/admin': 'admin',
};

function Metadata() {
  const { t, locale } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const key =
      routeMetaKey[pathname] ||
      (pathname.startsWith('/divisions/') || pathname.startsWith('/modules/') || pathname === '/modules'
        ? 'divisions'
        : 'home');
    const customTitles: Record<string, string> = {
      '/projects': locale === 'fr' ? 'Nos projets' : 'Projects',
      '/invest': locale === 'fr' ? 'Investisseurs & Data Room' : 'Investors & Data Room',
      '/news': locale === 'fr' ? 'Actualités & Publications' : 'News & Publications',
      '/mentions-legales': locale === 'fr' ? 'Mentions légales' : 'Legal Notice',
      '/confidentialite': locale === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy',
      '/cgu': locale === 'fr' ? 'Conditions Générales d’Utilisation' : 'Terms of Use',
      '/search':
        locale === 'fr'
          ? 'Recherche'
          : locale === 'es'
          ? 'Búsqueda'
          : locale === 'pt'
          ? 'Pesquisa'
          : locale === 'zh'
          ? '搜索'
          : locale === 'ja'
          ? '検索'
          : locale === 'ru'
          ? 'Поиск'
          : locale === 'ar'
          ? 'بحث'
          : locale === 'he'
          ? 'חיפוש'
          : locale === 'hi'
          ? 'खोज'
          : 'Search',
    };

    document.title = `${customTitles[pathname] || t.metaTitles[key]} — ${siteName}`;

    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    const pageDescription =
      pathname === '/projects'
        ? locale === 'fr'
          ? 'Portefeuille projets HORIZONXPERT : équipements, commerce, agro-industrie, plateformes numériques EQUIPMALL et NENYO, classés selon 9 statuts officiels.'
          : 'HORIZONXPERT project portfolio: equipment, trade, agro-industry, EQUIPMALL and NENYO platforms classified under 9 official maturity statuses.'
        : pathname === '/invest'
        ? locale === 'fr'
          ? 'Espace investisseurs HORIZONXPERT : 5 instruments de participation et Data Room à accès contrôlé.'
          : 'HORIZONXPERT Investor Portal: 5 financing instruments and controlled-access Data Room.'
        : pathname === '/solutions'
        ? locale === 'fr'
          ? 'Offres et services HORIZONXPERT : commerce, sourcing, approvisionnement, équipements, maintenance, agriculture, ingénierie, distribution et structuration de projets.'
          : 'HORIZONXPERT services and offerings: trade, sourcing, procurement, equipment, maintenance, agriculture, engineering, distribution and project structuring.'
        : t.metaDescription;
    description.setAttribute('content', pageDescription);

    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageDescription);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', locale);

    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute(
      'content',
      ['/account', '/admin', '/search'].includes(pathname) || pathname === '/requests' ? 'noindex, nofollow' : 'index, follow'
    );
  }, [pathname, locale, t]);

  return null;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LanguageProvider>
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
            <Route path="divisions" element={<DivisionsPage />} />
            <Route path="projects" element={<ProjectsPage />} />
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
            <Route path="search" element={<SearchPage />} />
            <Route path="content/:slug" element={<ContentDetail />} />
            <Route path="requests" element={<RequestsPage />} />
            <Route
              path="crowdfunding"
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
            <Route path="account" element={<Workspace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  </React.StrictMode>
);
