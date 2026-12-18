import {lazy,Suspense,useState,type FormEvent} from 'react';
import {Link,useParams} from 'react-router-dom';
import {ArrowUpRight,ArrowLeft,Layers3,LockKeyhole,ArrowRight,Check,Globe2,MapPin,Phone,Mail,MessageCircle} from 'lucide-react';
import {useLanguage} from '../lib/Language';
import {divisions,imageUrl} from '../lib/content';
import {DivisionCards} from './Home';
import type {PageKind} from '../lib/hxTranslations';
import {HORIZONXPERT_CONTACT} from '../lib/contact';
import {ECOSYSTEM_URLS} from '../lib/ecosystems';
const UserAccount = lazy(()=>import('../components/UserAccount'));

export function ContentPage({kind}:{kind:PageKind}) {
  const {t} = useLanguage();
  const page = t.pages[kind];
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link className="back-link" to="/"><ArrowLeft size={15}/>{t.back}</Link>
          <span className="eyebrow">{page.label}</span>
          <h1>{page.title}</h1>
          <p>{page.text}</p>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <div>
            <span className="eyebrow">HORIZONXPERT / {page.label}</span>
            <h2>{kind==='equipmall'?t.ecosystemTitle:t.divisionTitle}</h2>
            <p>{kind==='equipmall'?t.roadmap:t.divisionText}</p>
            {kind === 'equipmall' ? (
              <a className="button" href={ECOSYSTEM_URLS.equipmall} target="_blank" rel="noopener noreferrer">
                {t.ecosystemCta}<ArrowUpRight size={17}/>
              </a>
            ) : (
              <Link className="button" to="/contact">{t.contact}<ArrowUpRight size={17}/></Link>
            )}
          </div>
          <div className="detail-list">
            {page.items.map((item,index)=>(
              <Link to={'/contact?topic='+encodeURIComponent(item)} key={item}>
                <span>0{index+1}</span><h3>{item}</h3><ArrowUpRight size={21}/>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {kind==='about'&&(
        <section className="section hx-founder hx-founder--compact" aria-labelledby="hx-founder-heading">
          <div className="container hx-founder-grid">
            <div className="hx-founder-portrait"><img src="/portrait-fondateur-horizonxpert.png" loading="lazy" alt={t.founder.alt}/></div>
            <div className="hx-founder-copy">
              <span className="eyebrow">{t.founder.eyebrow}</span>
              <h2 id="hx-founder-heading">{t.founder.title}</h2>
              <p className="hx-founder-lead">{t.founder.paragraphs[0]}</p>
              <div className="hx-founder-signature"><strong>Sefa Kossi Joseph ATTAH</strong><span>{t.founder.role}</span></div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function DivisionsPage() {
  const {t,locale} = useLanguage();
  const fr=locale==='fr';
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{t.divisionLabel}</span>
        <h1 className="page-title">{t.divisionTitle}</h1>
        <p className="page-intro">{t.divisionText}</p>
        
        <DivisionCards/>
        <div className="hx-public-activity-cta"><div><strong>{fr?'Vous avez un besoin commercial ou technique ?':'Do you have a commercial or technical requirement?'}</strong><p>{fr?'Consultez nos offres et présentez votre cahier des charges.':'Explore our services and share your specifications.'}</p></div><Link className="button" to="/solutions">{fr?'Voir les offres et services':'View services and offerings'}<ArrowUpRight size={17}/></Link></div>
      </div>
    </section>
  );
}

export function DivisionPage({trade=false}:{trade?:boolean}) {
  const {slug} = useParams();
  const {t} = useLanguage();
  const requestedSlug = trade ? 'global-trade' : (slug === 'materials' ? 'equipment' : slug);
  const index = divisions.findIndex(division=>division.slug===requestedSlug);
  if(index<0) return <NotFound/>;
  const division = divisions[index];
  return (
    <>
      <section className="division-detail">
        <img src={imageUrl(division.image,1800)} alt=""/>
        <div className="container">
          <Link className="back-link" to="/divisions"><ArrowLeft size={15}/>{t.nav[1]}</Link>
          <span className="eyebrow">HORIZONXPERT / 0{index+1}</span>
          <h1>{t.divisionNames[index]}</h1>
          <p>{t.divisionDescriptions[index]}</p>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <div>
            <span className="eyebrow">{t.divisionLabel}</span>
            <h2>{t.divisionDescriptions[index]}</h2>
            <p>{t.divisionText}</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:10,marginTop:16}}>
              <Link to={"/requests?topic="+encodeURIComponent("Pôle : "+t.divisionNames[index])} className="button">{t.contact}<ArrowUpRight size={17}/></Link>
              <Link to="/solutions" className="button button-ghost">{t.nav[3]}</Link>
              <Link to="/crowdfunding" className="button button-ghost">Crowdfunding</Link>
              <Link to="/ads" className="button button-ghost">Régie Pub</Link>
            </div>
            <p style={{marginTop:12,fontSize:13,color:"#64748b"}}>Lien direct du pôle : <code>/divisions/{division.slug}</code></p>
          </div>
          <div className="detail-list">
            {t.divisionSpecifics[index].map(item=>(
              <div key={item}><Check size={20}/><h3>{item}</h3></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function Workspace({admin=false}:{admin?:boolean}) {
  return <Suspense fallback={<section className="section"><div className="container"><p role="status">Chargement de votre espace…</p></div></section>}><UserAccount admin={admin}/></Suspense>;
}

export function Contact() {
  const {t} = useLanguage();
  const [topic,setTopic] = useState(()=>new URLSearchParams(window.location.search).get('topic')||'');
  const [state,setState] = useState<'idle'|'sending'|'success'|'error'|'preview'>('idle');

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = new URLSearchParams();
    data.forEach((value,key)=>body.append(key,String(value)));

    // Vite's local preview cannot receive Netlify Forms submissions.
    // Do not display a false success message while testing locally.
    if (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.port === '5173') {
      setState('preview');
      return;
    }

    setState('sending');
    try {
      const response = await fetch('/',{
        method:'POST',
        headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body:body.toString()
      });
      if(!response.ok) throw new Error('submission');
      setState('success');
      form.reset();
      setTopic('');
    } catch {
      setState('error');
    }
  }

  return (
    <section className="section">
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">{t.contactEyebrow}</span>
          <h1 className="page-title">{t.contactTitle}</h1>
          <p className="page-intro">{t.contactText}</p>
          <div className="contact-details">
            <div className="contact-detail">
              <MapPin size={21} aria-hidden="true"/>
              <div>
                <strong>{t.contactAddressLabel}</strong>
                <p>{HORIZONXPERT_CONTACT.address}</p>
                <a href={HORIZONXPERT_CONTACT.mapUrl} target="_blank" rel="noreferrer">{t.contactMapAction}<ArrowUpRight size={14}/></a>
              </div>
            </div>
            <div className="contact-detail">
              <Phone size={21} aria-hidden="true"/>
              <div>
                <strong>{t.contactPhoneLabel}</strong>
                {HORIZONXPERT_CONTACT.phones.map(phone=>(
                  <div className="contact-phone-row" key={phone.tel}>
                    <span>{phone.label}</span>
                    <span className="contact-actions">
                      <a href={'tel:'+phone.tel}>{t.contactCallAction}</a>
                      <a href={'https://wa.me/'+phone.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={13}/>{t.contactWhatsappAction}</a>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="contact-detail">
              <Mail size={21} aria-hidden="true"/>
              <div>
                <strong>{t.emailLabel}</strong>
                <div style={{display:'flex',flexDirection:'column',gap:4,marginTop:4}}>
                  <a href={'mailto:'+HORIZONXPERT_CONTACT.email}>{HORIZONXPERT_CONTACT.email}</a>
                  <a href={'mailto:'+HORIZONXPERT_CONTACT.email} style={{display:'inline-flex',alignItems:'center',gap:4}}>{t.contactEmailAction}<ArrowUpRight size={14}/></a>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-note"><Globe2 size={24}/>{t.contactNote}</div>
        </div>
        <form className="contact-form" name="horizonxpert-contact" method="POST" action="/" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit}>
          <input type="hidden" name="form-name" value="horizonxpert-contact"/>
          <p hidden><label>{t.botField}<input name="bot-field" tabIndex={-1} autoComplete="off"/></label></p>
          <h2>{t.contactFormTitle}</h2>
          <label htmlFor="name">{t.nameCompany}</label>
          <input id="name" name="name" required maxLength={160} autoComplete="organization"/>
          <label htmlFor="email">{t.emailLabel}</label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={254}/>
          <label htmlFor="topic">{t.subject}</label>
          <input id="topic" name="topic" value={topic} onChange={event=>setTopic(event.target.value)} required maxLength={160}/>
          <label htmlFor="message">{t.message}</label>
          <textarea id="message" name="message" required minLength={20} maxLength={5000} rows={5}/>
          <p className="form-hint">{t.privacyHint}</p>
          <button className="button" type="submit" disabled={state==='sending'}>
            {state==='sending'?t.sending:t.sendInquiry}<ArrowUpRight size={17}/>
          </button>
          <div aria-live="polite">
            {state==='success'&&<p className="form-feedback">{t.successMessage}</p>}
            {state==='error'&&<p className="form-error" role="alert">{t.errorMessage}</p>}
            {state==='preview'&&<p className="form-hint" role="status">{t.formPreviewNotice}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}

export function NotFound() {
  const {t} = useLanguage();
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 className="page-title">{t.notFound}</h1>
        <Link to="/" className="button">{t.back}<ArrowRight size={18}/></Link>
      </div>
    </section>
  );
}