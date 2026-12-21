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
              <span className="hx-ecosystem-status">{isEquipmall ? (eqm.availability === 'live' && eqm.activeOffers !== null ? (fr ? `Live · ${eqm.activeOffers} offres (${eqm.verifiedAt})` : `Live · ${eqm.activeOffers} offers (${eqm.verifiedAt})`) : item.status[language]) : item.status[language]}</span>
            </div>
            <div className="hx-ecosystem-card-type">{item.type[language]}</div>
            <h3>{item.name}</h3>
            <p>{item.description[language]}</p>
            {isEquipmall && (
              <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:8,marginBottom:4}}>
                <span style={{fontSize:11,fontWeight:700,background:'#F6F4EF',color:'#071B3A',border:'1px solid #DCE2E9',borderRadius:999,padding:'3px 9px'}}>
                  {eqm.availability === 'live' && eqm.activeOffers !== null
                    ? `${eqm.activeOffers} ${fr?'offres vérifiées':'verified offers'}`
                    : (fr ? 'Plateforme distincte · API live sur demande' : 'Distinct platform · Live API on request')}
                </span>
                {eqm.availability === 'live' && eqm.languages !== null && (
                  <span style={{fontSize:11,fontWeight:700,background:'#ecfdf5',color:'#065f46',border:'1px solid #a7f3d0',borderRadius:999,padding:'3px 9px'}}>
                    {eqm.languages} {fr?'langues':'languages'}
                  </span>
                )}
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
