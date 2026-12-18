import {useEffect,useState} from 'react';
import {ArrowUpRight,Megaphone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {getPublicContent,localizePublicContent,type PublicContentItem} from '../lib/publicContent';
import '../public-services.css';

export function PublicPartnerStrip(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [items,setItems]=useState<PublicContentItem[]>([]);
  const [brokenLogos,setBrokenLogos]=useState<Record<string,boolean>>({});
  useEffect(()=>{let active=true;void getPublicContent('partner').then(data=>{if(active)setItems(data);});return()=>{active=false;};},[]);
  if(!items.length)return null;
  const partners=items.map(item=>localizePublicContent(item,locale));
  return <section className="hx-partner-strip"><div className="container"><div className="hx-partner-strip-heading"><span>{fr?'RÉSEAU DE PARTENAIRES':'PARTNER NETWORK'}</span><h2>{fr?'Institutions de référence & programmes visés':'Reference institutions & target programs'}</h2><p style={{margin:'6px 0 0',fontSize:13,color:'#64748b',maxWidth:720}}>{fr?'Institutions et programmes économiques de référence en Afrique de l’Ouest dans lesquels s’inscrit la vision d’HORIZONXPERT (hors partenariat contractuel officiellement annoncé).':'Reference economic institutions and programs in West Africa aligned with HORIZONXPERT’s vision (excluding formally announced contractual partnerships).'}</p></div><div className="hx-partner-marquee"><div className="hx-partner-track">{[0,1].map(copy=><div className="hx-partner-track-group" key={copy} aria-hidden={copy===1}><>{partners.map(partner=><div className="hx-partner-logo" key={`${copy}-${partner.slug}`}>{partner.image_url&&!brokenLogos[partner.slug]?<img src={partner.image_url} alt={partner.image_alt||partner.title} loading="lazy" onError={()=>setBrokenLogos(prev=>({...prev,[partner.slug]:true}))} style={{height:44,maxWidth:130,width:'auto',objectFit:'contain'}}/>:<span style={{width:38,height:38,borderRadius:10,background:'#0b1736',color:'#fb923c',display:'grid',placeItems:'center',fontWeight:900,fontSize:12,flexShrink:0}}>{partner.title.slice(0,4).toUpperCase()}</span>}<strong>{partner.title}</strong></div>)}</></div>)}</div></div></div></section>;
}


export function PublicAnnouncements(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [items,setItems]=useState<PublicContentItem[]>([]);
  useEffect(()=>{let active=true;void getPublicContent('announcement').then(data=>{if(active)setItems(data);});return()=>{active=false;};},[]);
  if(!items.length)return null;
  return <section className="hx-announcements"><div className="container"><div className="hx-services-section-heading"><div><span className="eyebrow"><span className="orange-line"/>{fr?'ACTUALITÉS & PUBLICATIONS':'NEWS & UPDATES'}</span><h2>{fr?'Les dernières informations HORIZONXPERT.':'Latest HORIZONXPERT updates.'}</h2></div></div><div className="hx-announcements-grid">{items.slice(0,3).map(item=>{const content=localizePublicContent(item,locale);const target=`/content/${encodeURIComponent(content.slug)}`;return <article key={item.slug}>{content.image_url&&<img src={content.image_url} alt={content.image_alt||content.title} loading="lazy"/>}<div><span>{fr?'ACTUALITÉ':'UPDATE'}</span><h3>{content.title}</h3><p>{content.excerpt}</p>{target.startsWith('/')?<Link to={target}>{content.target_label|| (fr?'En savoir plus':'Read more')}<ArrowUpRight size={14}/></Link>:<a href={target} target="_blank" rel="noopener noreferrer">{content.target_label|| (fr?'En savoir plus':'Read more')}<ArrowUpRight size={14}/></a>}</div></article>;})}</div></div></section>;
}

export function PublicCampaignStrip(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [items,setItems]=useState<PublicContentItem[]>([]);
  useEffect(()=>{let active=true;void getPublicContent('campaign').then(data=>{if(active)setItems(data);});return()=>{active=false;};},[]);
  if(!items.length)return null;
  return <section className="hx-campaign-strip" aria-label={fr?'Annonces sponsorisées':'Sponsored announcements'}><div className="container"><span className="hx-campaign-label"><Megaphone size={15}/>{fr?'ANNONCE':'SPONSORED'}</span><div className="hx-campaign-items"><div className="hx-campaign-track">{[0,1].map(copy=><div className="hx-campaign-track-group" key={copy} aria-hidden={copy===1}>{items.map(item=>{const content=localizePublicContent(item,locale);const target=content.target_url||'/contact';return <div className="hx-campaign-item" key={`${copy}-${item.slug}`}><strong>{content.title}</strong><span>{content.excerpt}</span>{target.startsWith('/')?<Link to={target}>{content.target_label}<ArrowUpRight size={14}/></Link>:<a href={target} target="_blank" rel="noopener noreferrer">{content.target_label}<ArrowUpRight size={14}/></a>}</div>;})}</div>)}</div></div></div></section>;
}
