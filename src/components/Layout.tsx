import FooterExtras from './FooterExtras';
import PortalAppChrome from './PortalAppChrome';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Globe2, Menu, X, UserRound, ArrowRight, Search } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { HORIZONXPERT_CONTACT } from '../lib/contact';
import { supportedLocales, localeLabels, localeFlags, type LocaleCode } from '../lib/hxTranslations';
import { getPublicSearchCopy } from '../lib/publicSearch';
import PublicSearchForm from './PublicSearchForm';
import '../hx-languages.css';
import '../public-search.css';

export function Brand() {
  const { t } = useLanguage();
  return (
    <Link to="/" className="brand" aria-label={t.brandAlt}>
      <img
        src="/horizonxpert-logo.webp?v=4.0.0"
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
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const fr = locale === 'fr';
  const searchCopy = getPublicSearchCopy(locale);

  // Architecture de navigation V4 : 7 entrées institutionnelles prioritaires
  const navItems = [
    { url: '/about', label: fr ? 'Le groupe' : 'The Group' },
    { url: '/divisions', label: fr ? 'Nos activités' : 'Activities' },
    { url: '/projects', label: fr ? 'Nos projets' : 'Projects' },
    { url: '/ecosystems', label: fr ? 'Nos écosystèmes' : 'Ecosystems' },
    { url: '/invest', label: fr ? 'Investisseurs' : 'Investors' },
    { url: '/partners', label: fr ? 'Partenaires' : 'Partners' },
    { url: '/news', label: fr ? 'Actualités' : 'News' },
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
          <span>
            {fr
              ? 'Lomé, Togo · Entreprise immatriculée (RCCM & NIF) · Rayonnement régional et international'
              : 'Lomé, Togo · Registered company (RCCM & NIF) · Regional & international reach'}
          </span>
          <Link to="/account">
            <UserRound size={13} />
            {t.account}
            <ArrowUpRight size={12} />
          </Link>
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
                value={locale}
                onChange={(event) => setLanguage(event.target.value as LocaleCode)}
              >
                {supportedLocales.map((code) => (
                  <option key={code} value={code}>
                    {localeFlags[code]} {localeLabels[code]}
                  </option>
                ))}
              </select>
            </div>
            <Link className="button button-small" to="/contact">
              {fr ? 'Entrer en relation' : 'Get in touch'}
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
      <main id="main">
        <Outlet />
      </main>
      <section className="contact-strip">
        <div className="container">
          <div>
            <span className="eyebrow">HORIZONXPERT · LOMÉ, TOGO</span>
            <h2>
              {fr
                ? 'Échangeons sur un projet, un approvisionnement ou un partenariat.'
                : 'Let us discuss a project, procurement need or partnership.'}
            </h2>
            <p>{t.ctaText}</p>
          </div>
          <Link to="/contact" className="button button-champagne">
            {fr ? 'Entrer en relation' : 'Get in touch'}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <footer>
        <div className="container footer-main">
          <div className="footer-brand-block">
            <Link to="/" aria-label={t.brandAlt}>
              <img
                src="/horizonxpert-logo-dark.webp?v=4.0.0"
                alt="HORIZONXPERT — Solutions Multisectorielles"
                className="hx-v4-footer-logo"
                width="1200"
                height="432"
                loading="lazy"
              />
            </Link>
            <p>{t.footer}</p>
            <FooterExtras />
          </div>
          <div className="footer-links">
            <Link to="/about">{fr ? 'Le groupe' : 'The Group'}</Link>
            <Link to="/divisions">{fr ? 'Nos activités' : 'Activities'}</Link>
            <Link to="/projects">{fr ? 'Nos projets' : 'Projects'}</Link>
            <Link to="/ecosystems">{fr ? 'Nos écosystèmes' : 'Ecosystems'}</Link>
            <Link to="/invest">{fr ? 'Investisseurs & Data Room' : 'Investors & Data Room'}</Link>
            <Link to="/partners">{fr ? 'Partenaires' : 'Partners'}</Link>
            <Link to="/news">{fr ? 'Actualités' : 'News'}</Link>
            <Link to="/solutions">{fr ? 'Offres & services' : 'Services & solutions'}</Link>
            <Link to="/crowdfunding">Crowdfunding</Link>
            <Link to="/requests">{fr ? 'Mes demandes' : 'My requests'}</Link>
            <Link to="/ads">{fr ? 'Régie publicitaire' : 'Advertising'}</Link>
            <Link to="/contact">
              {fr ? 'Entrer en relation' : 'Contact'}
              <ArrowRight size={13} />
            </Link>
          </div>
          <div className="footer-contact">
            <strong>{fr ? 'Siège & coordonnées officielles' : 'Headquarters & official details'}</strong>
            <a href={HORIZONXPERT_CONTACT.mapUrl} target="_blank" rel="noreferrer">
              {HORIZONXPERT_CONTACT.address} · RCCM: {HORIZONXPERT_CONTACT.rccm} · NIF: {HORIZONXPERT_CONTACT.nif}
            </a>
            {HORIZONXPERT_CONTACT.phones.map((phone) => (
              <a key={phone.tel} href={'tel:' + phone.tel}>
                {phone.label}
              </a>
            ))}
            <a href={'mailto:' + HORIZONXPERT_CONTACT.email}>{HORIZONXPERT_CONTACT.email}</a>
            {HORIZONXPERT_CONTACT.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} HORIZONXPERT. {t.rights}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
            <Link to="/mentions-legales">{fr ? 'Mentions légales' : 'Legal notice'}</Link>
            <Link to="/confidentialite">{fr ? 'Confidentialité' : 'Privacy'}</Link>
            <Link to="/cgu">{fr ? 'CGU' : 'Terms'}</Link>
            <Link to="/account">{t.account}</Link>
            <span>{locale.toUpperCase()}</span>
          </div>
        </div>
      </footer>
      <PortalAppChrome />
    </>
  );
}
