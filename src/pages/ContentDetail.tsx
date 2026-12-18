import {useEffect,useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {readPublicContent,localizePublicContent,type PublicContentItem} from '../lib/publicContent';
import {useLanguage} from '../lib/Language';
export default function ContentDetail(){
 const {slug}=useParams();const {locale}=useLanguage();const fr=locale==='fr';
 const [result,setResult]=useState<{item:PublicContentItem|undefined;available:boolean}|null>(null);
 useEffect(()=>{let live=true;setResult(null);void Promise.all([readPublicContent('service'),readPublicContent('announcement')]).then(parts=>{if(live)setResult({item:parts.flatMap(p=>p.items).find(x=>x.slug===slug),available:parts.every(p=>p.available)});});return()=>{live=false;};},[slug]);
 const item=result?.item?localizePublicContent(result.item,locale):null;
 return <section className="section"><div className="container"><Link to="/solutions">← {fr?'Offres et services':'Services'}</Link>{!item?<p role="status">{!result?(fr?'Chargement…':'Loading…'):!result.available?(fr?'Catalogue indisponible.':'Catalogue unavailable.'):(fr?'Contenu non disponible ou archivé.':'Content unavailable or archived.')}</p>:<><span className="eyebrow">{item.category||'HORIZONXPERT'}</span><h1 className="page-title">{item.title}</h1><p className="page-intro">{item.excerpt}</p>{item.image_url&&<img className="hx-detail-cover" src={item.image_url} alt={item.image_alt} decoding="async"/>}<p style={{whiteSpace:'pre-wrap',maxWidth:850}}>{item.body}</p>{item.content_type==='service'&&<><p>{item.status_label} — {fr?'Disponibilité et conditions à confirmer.':'Availability and terms subject to confirmation.'}</p><Link className="button" to={`/requests?topic=${encodeURIComponent(item.title.slice(0,160))}`}>{fr?'Déposer une demande':'Submit an enquiry'}</Link></>}</>}</div></section>;
}
