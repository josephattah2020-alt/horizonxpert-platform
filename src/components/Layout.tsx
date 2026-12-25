import { GlobalCmsAnnouncementBar, ActiveRouteCmsSection } from './CmsPageBridge';
import FooterExtras from './FooterExtras';
import PortalAppChrome from './PortalAppChrome';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Globe2,
  Coins, Menu, X, UserRound, ArrowRight, Search, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { CURRENCY_LIST, useCurrency, type CurrencyCode } from '../lib/CurrencyContext';
import { HORIZONXPERT_CONTACT } from '../lib/contact';
import { supportedLocales, localeLabels, localeFlags, type LocaleCode } from '../lib/hxTranslations';
import { getPublicSearchCopy } from '../lib/publicSearch';
import { getV4Copy } from '../lib/v4I18n';
import PublicSearchForm from './PublicSearchForm';
import '../hx-languages.css';
import '../public-search.css';

const FOOTER_LEGAL_LABELS: Record<string, { crowdfunding: string; legal: string; privacy: string; terms: string }> = {
  fr: {
    crowdfunding: 'Crowdfunding & Pitch IA',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    terms: 'CGU & Cadre commercial'
  },
  en: {
    crowdfunding: 'Crowdfunding & AI Pitch',
    legal: 'Legal Notice',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use'
  },
  es: {
    crowdfunding: 'Crowdfunding y Pitch IA',
    legal: 'Aviso legal',
    privacy: 'Privacidad',
    terms: 'Condiciones de uso'
  },
  pt: {
    crowdfunding: 'Crowdfunding e Pitch IA',
    legal: 'Aviso legal',
    privacy: 'Privacidade',
    terms: 'Termos de uso'
  }
};

export function Brand() {
  const { t } = useLanguage();
  return (
    <Link to="/" className="brand" aria-label={t.brandAlt}>
      <img
        src="/horizonxpert-logo.webp?v=7.0.0"
        alt="HORIZONXPERT — Solutions Multisectorielles"
        className="brand-full-logo"
        width="1440"
        height="480"
        decoding="async"
      />
    </Link>
  );
}

export default function Layout() {
  const { t, locale, setLanguage } = useLanguage();
  const { currency, setCurrency, country } = useCurrency();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const copy = getV4Copy(locale);
  const searchCopy = getPublicSearchCopy(locale);
  const legalLabels = FOOTER_LEGAL_LABELS[locale] || FOOTER_LEGAL_LABELS.en;

  const navItems = [
    { url: '/about', label: copy.nav.company },
    { url: '/divisions', label: copy.nav.activities },
    { url: '/projects', label: copy.nav.projects },
    { url: '/ecosystems', label: copy.nav.ecosystems },
    { url: '/partners', label: copy.nav.partners },
    { url: '/invest', label: copy.nav.investors },
    { url: '/news', label: copy.nav.news },
  ];

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.search]);

  useEffect(() => {
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  return (
    <>
      <a className="skip" href="#main">
        {t.skipToContent}
      </a>
      <div className="utility">
        <div className="container">
          <div className="hx-utility-left">
            <span className="hx-utility-tagline">{copy.utility}</span>
            <span className="hx-utility-geo">{country.flag} {locale === 'fr' ? country.countryNameFr : country.countryNameEn} · {currency}</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
            <Link to="/account">
              <UserRound size={13} />
              {copy.accountLink}
            </Link>
            <Link to="/admin">
              <ShieldCheck size={13} />
              {copy.adminLink}
            </Link>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Brand />
          <nav className={open ? 'nav is-open' : 'nav'} aria-label={t.navAria}>
            {navItems.map((item) => (
              <NavLink key={item.url} to={item.url}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="public-search-toggle"
              aria-label={searchCopy.openSearch}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((value) => !value)}
            >
              <Search size={18} aria-hidden="true" />
            </button>
            <div className="hx-language-picker">
              <Globe2 size={16} aria-hidden="true" />
              <span className="hx-locale-code">{locale.toUpperCase()}</span>
              <ChevronDown size={13} className="hx-locale-arrow" aria-hidden="true" />
              <select
                aria-label={t.chooseLanguage}
                value={supportedLocales.includes(locale) ? locale : 'en'}
                onChange={(event) => setLanguage(event.target.value as LocaleCode)}
              >
                {supportedLocales.map((code) => (
                  <option key={code} value={code}>
                    {localeFlags[code]} {localeLabels[code]}
                  </option>
                ))}
              </select>
            </div>
            <div className="hx-language-picker hx-currency-picker" title={locale === 'fr' ? 'Devise d’affichage' : 'Display currency'}>
              <Coins size={15} aria-hidden="true" />
              <span className="hx-locale-code">{currency}</span>
              <ChevronDown size={13} className="hx-locale-arrow" aria-hidden="true" />
              <select
                aria-label={locale === 'fr' ? 'Choisir la devise' : 'Choose currency'}
                value={currency}
                onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
              >
                {CURRENCY_LIST.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.flag} {item.code} — {locale === 'fr' ? item.nameFr : item.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <Link className="button button-small" to="/contact">
              {copy.nav.contactCta}
              <ArrowUpRight size={15} />
            </Link>
            <button
              className="menu-toggle"
              aria-expanded={open}
              aria-label={t.toggleMenu}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="public-search-panel">
            <div className="container">
              <PublicSearchForm variant="header" />
            </div>
          </div>
        )}
      </header>
      <a href="#hx-main-content" className="hx-skip-link">{locale === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}</a>
      <GlobalCmsAnnouncementBar /><main id="hx-main-content">
        <ActiveRouteCmsSection /><Outlet />
      </main>
      <section className="contact-strip">
        <div className="container">
          <div>
            <span className="eyebrow">HORIZONXPERT · LOMÉ, TOGO</span>
            <h2>{copy.sections.finalTitle}</h2>
            <p>{copy.sections.finalText}</p>
          </div>
          <Link to="/contact" className="button button-champagne">
            {copy.sections.finalBtn}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <footer>
        <div className="container footer-main">
          <div className="footer-brand-block">
            <Link to="/" aria-label={t.brandAlt}>
              <img
                src="/horizonxpert-logo-dark.webp?v=7.0.0"
                alt="HORIZONXPERT — Solutions Multisectorielles"
                className="hx-v4-footer-logo"
                width="1200"
                height="432"
                loading="lazy"
              />
            </Link>
            <p>{copy.heroSignature}</p>
            <FooterExtras />
          </div>
          <div className="footer-links">
            <Link to="/about">{copy.nav.company}</Link>
            <Link to="/founder">{locale === 'fr' ? 'Le Fondateur' : 'Founder Story'}</Link>
            <Link to="/press">{locale === 'fr' ? 'Kit Média' : 'Press Kit'}</Link>
            <Link to="/divisions">{copy.nav.activities}</Link>
            <Link to="/projects">{copy.nav.projects}</Link>
            <Link to="/crowdfunding">{legalLabels.crowdfunding}</Link>
            <Link to="/ecosystems">{copy.nav.ecosystems}</Link>
            <Link to="/partners">{copy.nav.partners}</Link>
            <Link to="/invest">{copy.nav.investors}</Link>
            <Link to="/news">{copy.nav.news}</Link>
            <Link to="/solutions">{copy.servicesLink}</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/guide">Guide pratique</Link>
            <a href="https://equipmall-superapp.phattah6.workers.dev/" target="_blank" rel="noopener noreferrer">EQUIPMALL ↗</a>
            <a href="https://nenyo-sovereign-os.phattah6.workers.dev/" target="_blank" rel="noopener noreferrer">NENYO ↗</a>
            <Link to="/account">{copy.accountFooterLink}</Link>
            <Link to="/admin">{copy.adminFooterLink}</Link>
            <Link to="/contact">
              {copy.nav.contactCta} <ArrowRight size={13} />
            </Link>
          </div>
          <div className="footer-contact">
            <strong>{copy.footerHeadquarters}</strong>
            <span>{HORIZONXPERT_CONTACT.address}</span>
            <span>RCCM : {HORIZONXPERT_CONTACT.rccm}</span>
            <span>NIF : {HORIZONXPERT_CONTACT.nif}</span>
            <a href={`mailto:${HORIZONXPERT_CONTACT.email}`}>{HORIZONXPERT_CONTACT.email}</a>
            <a href={`tel:${HORIZONXPERT_CONTACT.phones[0].tel}`}>{HORIZONXPERT_CONTACT.phones[0].label}</a>
            <a href={`tel:${HORIZONXPERT_CONTACT.phones[1].tel}`}>{HORIZONXPERT_CONTACT.phones[1].label}</a>
          </div>
        </div>
        <div
          className="container footer-bottom"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'center' }}
        >
          <span>
            © {new Date().getFullYear()} HORIZONXPERT · {copy.utility}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <Link to="/mentions-legales" style={{ color: 'inherit', textDecoration: 'none' }}>
              {legalLabels.legal}
            </Link>
            <Link to="/confidentialite" style={{ color: 'inherit', textDecoration: 'none' }}>
              {legalLabels.privacy}
            </Link>
            <Link to="/cgu" style={{ color: 'inherit', textDecoration: 'none' }}>
              {legalLabels.terms}
            </Link>
          </div>
        </div>
      </footer>
      <PortalAppChrome />
    </>
  );
}
