import {ArrowUpRight,Globe2,Network,ShoppingCart} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {ECOSYSTEM_DIRECTORY} from '../lib/ecosystems';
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

  return (
    <div className={`hx-ecosystem-grid${compact?' is-compact':''}`}>
      {ECOSYSTEM_DIRECTORY.map(item=>{
        const Icon = icons[item.icon];
        const action = <>{item.cta[language]}<ArrowUpRight size={16}/></>;
        return (
          <article className={`hx-ecosystem-card hx-ecosystem-card--${item.tone}`} key={item.id}>
            <div className="hx-ecosystem-card-top">
              <span className="hx-ecosystem-mark"><Icon size={25}/></span>
              <span className="hx-ecosystem-status">{item.status[language]}</span>
            </div>
            <div className="hx-ecosystem-card-type">{item.type[language]}</div>
            <h3>{item.name}</h3>
            <p>{item.description[language]}</p>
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
