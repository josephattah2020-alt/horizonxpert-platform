import FooterExtras from './FooterExtras';
import PortalAppChrome from './PortalAppChrome';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Globe2, Menu, X, UserRound, ArrowRight, Search, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { HORIZONXPERT_CONTACT } from '../lib/contact';
import { supportedLocales, localeLabels, localeFlags, type LocaleCode } from '../lib/hxTranslations';
import { getPublicSearchCopy } from '../lib/publicSearch';
import { getV4Copy } from '../lib/v4I18n';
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
  const copy = getV4Copy(locale);
  const searchCopy = getPublicSearchCopy(locale);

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
          <span>{copy.utility}</span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
            <Link to="/account">
              <UserRound size={13} />
              {fr ? 'Mon espace / Compte' : t.account}
            </Link>
            <Link to="/admin">
              <ShieldCheck size={13} />
              {fr ? 'Administration' : 'Admin'}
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
      <main id="main">
        <Outlet />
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
                src="/horizonxpert-logo-dark.webp?v=4.0.0"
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
            <Link to="/divisions">{copy.nav.activities}</Link>
            <Link to="/projects">{copy.nav.projects}</Link>
            <Link to="/ecosystems">{copy.nav.ecosystems}</Link>
            <Link to="/partners">{copy.nav.partners}</Link>
            <Link to="/invest">{copy.nav.investors}</Link>
            <Link to="/news">{copy.nav.news}</Link>
            <Link to="/solutions">{fr ? 'Offres & services' : 'Services & solutions'}</Link>
            <Link to="/account">{fr ? 'Créer un compte / Mon espace' : 'Account / Sign up'}</Link>
            <Link to="/admin">{fr ? 'Espace Administration' : 'Administration'}</Link>
            <Link to="/contact">
              {copy.nav.contactCta}
              <ArrowRight size={13} />
            </Link>
          </div>
          <div className="footer-contact">
            <strong>{copy.footerHeadquarters}</strong>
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
            <Link to="/account">{fr ? 'Mon espace' : t.account}</Link>
            <Link to="/admin">{fr ? 'Admin' : 'Admin'}</Link>
            <span>{locale.toUpperCase()}</span>
          </div>
        </div>
      </footer>
      <PortalAppChrome />
    </>
  );
}
