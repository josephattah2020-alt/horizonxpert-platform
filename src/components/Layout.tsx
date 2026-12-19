import FooterExtras from './FooterExtras';
import PortalAppChrome from './PortalAppChrome';
import {useEffect,useState} from 'react';
import {Link,NavLink,Outlet,useLocation} from 'react-router-dom';
import {ArrowUpRight,ChevronDown,Globe2,Menu,X,UserRound,ArrowRight,Search} from 'lucide-react';
import {useLanguage} from '../lib/Language';
import {HORIZONXPERT_CONTACT} from '../lib/contact';
import {supportedLocales,localeLabels,localeFlags,type LocaleCode} from '../lib/hxTranslations';
import {getPublicSearchCopy} from '../lib/publicSearch';
import PublicSearchForm from './PublicSearchForm';
import '../hx-languages.css';
import '../public-search.css';

export function Brand() {
  const {t} = useLanguage();
  return (
    <Link to="/" className="brand" aria-label={t.brandAlt}>
      <img
        src="/horizonxpert-logo.webp?v=2.4.8"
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
  const {t,locale,setLanguage} = useLanguage();
  const [open,setOpen] = useState(false);
  const [searchOpen,setSearchOpen] = useState(false);
  const location = useLocation();
  const searchCopy=getPublicSearchCopy(locale);
  const navItems=[
    {url:'/about',label:t.nav[0]},
    {url:'/divisions',label:t.nav[1]},
    {url:'/ecosystems',label:locale==='fr'?'Écosystèmes':locale==='en'?'Ecosystems':t.nav[2]},
    {url:'/solutions',label:locale==='fr'?'Offres & services':locale==='en'?'Services & solutions':t.nav[3]},
    {url:'/partners',label:t.nav[4]},
    {url:'/invest',label:locale==='fr'?'Investisseurs':'Investors'}
  ];

  useEffect(() => {
    setOpen(false);
    window.scrollTo({top:0,behavior:'instant'});
  },[location.pathname,location.search]);

  useEffect(()=>{setSearchOpen(false);},[location.pathname,location.search]);

  return (
    <>
      <a className="skip" href="#main">{t.skipToContent}</a>
      <div className="utility">
        <div className="container">
          <span>{t.utilityTagline}</span>
          <Link to="/account"><UserRound size={13}/>{t.account}<ArrowUpRight size={12}/></Link>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Brand/>
          <nav className={open?'nav is-open':'nav'} aria-label={t.navAria}>
            {navItems.map((item,i)=>(
              <NavLink key={item.url} to={item.url}>
                {item.label}{i===1&&<ChevronDown size={14} className="chevron" aria-hidden="true"/>}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button type="button" className="public-search-toggle" aria-label={searchCopy.openSearch} aria-expanded={searchOpen} onClick={()=>setSearchOpen(value=>!value)}>
              <Search size={18} aria-hidden="true"/>
            </button>
            <div className="hx-language-picker">
              <Globe2 size={16} aria-hidden="true"/>
              <span className="hx-locale-code">{locale.toUpperCase()}</span>
              <ChevronDown size={13} className="hx-locale-arrow" aria-hidden="true"/>
              <select
                aria-label={t.chooseLanguage}
                value={locale}
                onChange={event=>setLanguage(event.target.value as LocaleCode)}
              >
                {supportedLocales.map(code=>(
                  <option key={code} value={code}>{localeFlags[code]} {localeLabels[code]}</option>
                ))}
              </select>
            </div>
            <Link className="button button-small" to="/contact">{t.contactUs}<ArrowUpRight size={15}/></Link>
            <button className="menu-toggle" aria-expanded={open} aria-label={t.toggleMenu} onClick={()=>setOpen(!open)}>
              {open?<X/>:<Menu/>}
            </button>
          </div>
        </div>
        <nav className="hx-quick-rail" aria-label="Accès rapide"><Link to="/ecosystems">Écosystèmes</Link><a href="https://equipmall-superapp.phattah6.workers.dev/" target="_blank" rel="noopener noreferrer" className="is-accent">EQUIPMALL ↗</a><Link to="/divisions">Secteurs</Link><Link to="/solutions">Offres &amp; services</Link><Link to="/invest">Investisseurs</Link><Link to="/crowdfunding">Crowdfunding</Link><Link to="/partners">Partenaires</Link><Link to="/requests">Mes demandes</Link><Link to="/ads">Régie Pub</Link><Link to="/contact">Contact</Link></nav>
        {searchOpen&&<div className="public-search-panel"><div className="container"><PublicSearchForm variant="header"/></div></div>}
      </header>
      <main id="main"><Outlet/></main>
      <section className="contact-strip">
        <div className="container">
          <div>
            <span className="eyebrow">HORIZONXPERT</span>
            <h2>{t.cta}</h2>
            <p>{t.ctaText}</p>
          </div>
          <Link to="/contact" className="button">{t.contact}<ArrowUpRight size={18}/></Link>
        </div>
      </section>
      <footer>
        <div className="container footer-main">
          <div className="footer-brand-block"><Brand/><p>{t.footer}</p><FooterExtras/></div>
          <div className="footer-links">
            <Link to="/about">{t.nav[0]}</Link>
            <Link to="/divisions">{t.nav[1]}</Link>
            <Link to="/global-trade">{t.globalTrade}</Link>
            <Link to="/ecosystems">{locale==='fr'?'Écosystèmes':'Ecosystems'}</Link>
            <Link to="/solutions">{locale==='fr'?'Offres & services':locale==='en'?'Services & solutions':t.nav[3]}</Link>
            <Link to="/partners">{t.nav[4]}</Link>
            <Link to="/invest">{locale==='fr'?'Investisseurs':'Investors'}</Link>
            <Link to="/requests">{locale==='fr'?'Mes demandes':'My requests'}</Link>
            <Link to="/contact">{t.contact}<ArrowRight size={13}/></Link>
          </div>
          <div className="footer-contact">
            <strong>{t.contactUs}</strong>
            <a href={HORIZONXPERT_CONTACT.mapUrl} target="_blank" rel="noreferrer">{HORIZONXPERT_CONTACT.address} · RCCM: {HORIZONXPERT_CONTACT.rccm} · NIF: {HORIZONXPERT_CONTACT.nif}</a>
            {HORIZONXPERT_CONTACT.phones.map(phone=><a key={phone.tel} href={'tel:'+phone.tel}>{phone.label}</a>)}
            <a href={'mailto:'+HORIZONXPERT_CONTACT.email}>{HORIZONXPERT_CONTACT.email}</a>
            {HORIZONXPERT_CONTACT.socials.map(s=><a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>)}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} HORIZONXPERT. {t.rights}</span>
          <div style={{display:'flex',flexWrap:'wrap',gap:'14px',alignItems:'center'}}><Link to="/mentions-legales">{locale==='fr'?'Mentions légales':'Legal notice'}</Link><Link to="/confidentialite">{locale==='fr'?'Confidentialité':'Privacy'}</Link><Link to="/cgu">{locale==='fr'?'CGU':'Terms'}</Link><Link to="/account">{t.account}</Link><span>{locale.toUpperCase()}</span></div>
        </div>
              
      </footer>
      <PortalAppChrome/>
    </>
  );
}
