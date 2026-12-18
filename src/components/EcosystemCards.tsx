import {useEffect,useState} from 'react';
import {ArrowUpRight,Globe2,Network,ShoppingCart} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {ECOSYSTEM_DIRECTORY} from '../lib/ecosystems';
import {fetchEquipmallPublicMetrics,VERIFIED_EQUIPMALL_BASELINE,type EquipmallPublicMetrics} from '../lib/equipmallLiveBridge';
import '../ecosystem-directory.css';

const icons = {
  globe: Globe2,
  commerce: ShoppingCart,
  network: Network,
};

export default function EcosystemCards({compact=false}:{compact?:boolean}) {
  const {locale} = useLanguage();
  const fr = locale === 'fr';
  const language = fr ? 'fr' : 'en';
  const [eqm, setEqm] = useState<EquipmallPublicMetrics>(VERIFIED_EQUIPMALL_BASELINE);

  useEffect(() => {
    let alive = true;
    void fetchEquipmallPublicMetrics().then(data => { if (alive) setEqm(data); });
    return () => { alive = false; };
  }, []);

  return (
    <div className={`hx-ecosystem-grid${compact?' is-compact':''}`}>
      {ECOSYSTEM_DIRECTORY.map(item=>{
        const Icon = icons[item.icon];
        const action = <>{item.cta[language]}<ArrowUpRight size={16}/></>;
        const isEquipmall = item.id === 'equipmall';
        return (
          <article className={`hx-ecosystem-card hx-ecosystem-card--${item.tone}`} key={item.id}>
            <div className="hx-ecosystem-card-top">
              <span className="hx-ecosystem-mark"><Icon size={25}/></span>
              <span className="hx-ecosystem-status">{isEquipmall ? (fr ? `Live · ${eqm.activeOffers}+ offres` : `Live · ${eqm.activeOffers}+ offers`) : item.status[language]}</span>
            </div>
            <div className="hx-ecosystem-card-type">{item.type[language]}</div>
            <h3>{item.name}</h3>
            <p>{item.description[language]}</p>
            {isEquipmall && (
              <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:8,marginBottom:4}}>
                <span style={{fontSize:11,fontWeight:700,background:'#fff7ed',color:'#c2410c',border:'1px solid #fed7aa',borderRadius:999,padding:'3px 9px'}}>
                  {eqm.activeOffers}+ {fr?'offres actives':'live offers'}
                </span>
                <span style={{fontSize:11,fontWeight:700,background:'#eff6ff',color:'#1d4ed8',border:'1px solid #bfdbfe',borderRadius:999,padding:'3px 9px'}}>
                  {fr?'Escrow MTCN & EARN':'MTCN Escrow & EARN'}
                </span>
                <span style={{fontSize:11,fontWeight:700,background:'#f0fdf4',color:'#15803d',border:'1px solid #bbf7d0',borderRadius:999,padding:'3px 9px'}}>
                  {eqm.languages} {fr?'langues':'languages'}
                </span>
              </div>
            )}
            <div className="hx-ecosystem-card-footer">
              <span>{fr?'PORTAIL / ÉCOSYSTÈME':'PORTAL / ECOSYSTEM'}</span>
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">{action}</a>
              ) : (
                <Link to={item.href}>{action}</Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
