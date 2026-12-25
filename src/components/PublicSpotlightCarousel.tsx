import {useEffect,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {getPublicContent,localizePublicContent,type PublicContentItem} from '../lib/publicContent';
import '../public-services.css';

export default function PublicSpotlightCarousel(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [items,setItems]=useState<PublicContentItem[]>([]);
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{let alive=true;void getPublicContent('banner').then(data=>{if(alive){setItems(data.filter(x=>!x.slug.startsWith('cms-')&&!x.metadata?.cms_block));setActive(0);}});return()=>{alive=false;};},[]);
  useEffect(()=>{
    if(paused||items.length<2)return;
    const timer=window.setInterval(()=>setActive(current=>(current+1)%items.length),6500);
    return()=>window.clearInterval(timer);
  },[items.length,paused]);
  if(!items.length)return null;
  const rawItem=localizePublicContent(items[active%items.length],locale);
  const isLegacyEquipmall=/equipmall/i.test(rawItem.slug+rawItem.title)&&/en construction|in development/i.test(rawItem.title+rawItem.excerpt);
  const item=isLegacyEquipmall?{
    ...rawItem,
    title:fr?'EQUIPMALL — Marketplace B2B/B2C opérationnelle.':'EQUIPMALL — Live B2B/B2C Marketplace.',
    excerpt:fr?'Équipements pro, solaire, BTP, électroménager, paiement sécurisé MTCN et réseau de boutiques affiliées EQUIPMALL EARN.':'Pro equipment, solar, construction, appliances, secure MTCN escrow and EQUIPMALL EARN affiliate shops.',
    target_url:'https://equipmall-superapp.phattah6.workers.dev/',
    target_label:fr?'Ouvrir EQUIPMALL':'Open EQUIPMALL'
  }:rawItem;
  const target=item.target_url||'/solutions';
  const safeImage=item.image_url.replace(/[\"\\\n\r]/g,'');
  return <section className="hx-spotlight" aria-roledescription="carousel" aria-label={fr?'À la une':'Featured'}>
    <div className="container hx-spotlight-shell" style={{backgroundImage:`linear-gradient(90deg,rgba(7,27,90,.96) 0%,rgba(7,27,90,.83) 54%,rgba(7,27,90,.24) 100%),url("${safeImage}")`}}>
      <div className="hx-spotlight-copy"><span className="hx-spotlight-kicker">{fr?'À LA UNE · HORIZONXPERT':'FEATURED · HORIZONXPERT'}</span><h2>{item.title}</h2><p>{item.excerpt}</p>
        {target.startsWith('/')?<Link className="hx-spotlight-link" to={target}>{item.target_label}<ArrowUpRight size={17}/></Link>:<a className="hx-spotlight-link" href={target} target="_blank" rel="noopener noreferrer">{item.target_label}<ArrowUpRight size={17}/></a>}
      </div>
      <div className="hx-spotlight-controls"><button type="button" onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?(fr?'Reprendre':'Resume'):(fr?'Pause':'Pause')}</button><span>{String(active+1).padStart(2,'0')} <i>/</i> {String(items.length).padStart(2,'0')}</span><div><button type="button" aria-label={fr?'Élément précédent':'Previous item'} onClick={()=>setActive(current=>(current-1+items.length)%items.length)}><ArrowLeft size={17}/></button><button type="button" aria-label={fr?'Élément suivant':'Next item'} onClick={()=>setActive(current=>(current+1)%items.length)}><ArrowRight size={17}/></button></div></div>
    </div>
  </section>;
}
