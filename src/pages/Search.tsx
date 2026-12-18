import {useEffect,useMemo,useState} from 'react';
import {Link,useNavigate,useSearchParams} from 'react-router-dom';
import {ArrowUpRight,Search as SearchIcon} from 'lucide-react';
import {useLanguage} from '../lib/Language';
import {buildPublicSearchIndex,getPublicSearchCopy,searchPublicContent,type PublicSearchCategory,type PublicSearchFilter} from '../lib/publicSearch';
import PublicSearchForm from '../components/PublicSearchForm';
import {readPublicContent,localizePublicContent,type PublicContentItem} from '../lib/publicContent';

const filters:PublicSearchFilter[]=['all','pole','page','project','ecosystem'];

export default function SearchPage(){
  const {t,locale}=useLanguage();
  const [params]=useSearchParams();
  const navigate=useNavigate();
  const query=(params.get('q')||'').trim();
  const copy=getPublicSearchCopy(locale);
  const [activeFilter,setActiveFilter]=useState<PublicSearchFilter>('all');
  const [live,setLive]=useState<PublicContentItem[]>([]);
  const [catalogueAvailable,setCatalogueAvailable]=useState<boolean|null>(null);
  useEffect(()=>{let alive=true;void Promise.all([readPublicContent('service'),readPublicContent('announcement')]).then(parts=>{if(alive){setLive(parts.flatMap(p=>p.items));setCatalogueAvailable(parts.every(p=>p.available));}});return()=>{alive=false;};},[]);
  const index=useMemo(()=>[...buildPublicSearchIndex(t,locale),...live.map(item=>{const c=localizePublicContent(item,locale);return {id:`cms-${item.slug}`,title:c.title,description:c.excerpt,keywords:[c.body,c.category,item.slug],href:`/content/${encodeURIComponent(item.slug)}`,category:'page' as const};})],[t,locale,live]);
  const results=useMemo(()=>searchPublicContent(index,query),[index,query]);

  useEffect(()=>setActiveFilter('all'),[query]);

  const categoryLabels:Record<PublicSearchCategory,string>={
    pole:copy.poles,
    page:copy.pages,
    project:copy.projects,
    ecosystem:copy.ecosystems
  };
  const visibleResults=activeFilter==='all'?results:results.filter(item=>item.category===activeFilter);
  const filterLabels:Record<PublicSearchFilter,string>={
    all:copy.all,
    pole:copy.poles,
    page:copy.pages,
    project:copy.projects,
    ecosystem:copy.ecosystems
  };

  return (
    <section className="section hx-search-page">
      <div className="container">
        <span className="eyebrow"><span className="orange-line"/>{copy.label}</span>
        <h1 className="page-title">{query?`${copy.resultsFor} “${query}”`:copy.title}</h1>
        <p className="page-intro">{copy.intro}</p>
        <PublicSearchForm variant="page" initialValue={query}/>
        <p className="hx-search-scope-note">{copy.scopeNote}</p>{catalogueAvailable===false&&<p role="status">{locale==='fr'?'Recherche limitée aux pages institutionnelles disponibles : le catalogue dynamique est indisponible.':'Search is limited to available institutional pages: the dynamic catalogue is unavailable.'}</p>}

        {!query?(
          <div className="hx-search-empty">
            <div className="hx-search-empty-icon"><SearchIcon size={24}/></div>
            <h2>{copy.noQuery}</h2>
            <span className="hx-search-popular-label">{copy.popular}</span>
            <div className="hx-search-popular-terms">
              {copy.popularTerms.map(term=><button type="button" key={term} onClick={()=>navigate(`/search?q=${encodeURIComponent(term)}`)}>{term}</button>)}
            </div>
          </div>
        ):results.length===0?(
          <div className="hx-search-empty" role="status">
            <div className="hx-search-empty-icon"><SearchIcon size={24}/></div>
            <h2>{copy.noResults}</h2>
            <p>{copy.noResultsHint}</p>
            <div className="hx-search-popular-terms">
              {copy.popularTerms.slice(0,4).map(term=><button type="button" key={term} onClick={()=>navigate(`/search?q=${encodeURIComponent(term)}`)}>{term}</button>)}
            </div>
          </div>
        ):(
          <div className="hx-search-results-section">
            <div className="hx-search-results-topline">
              <strong>{results.length} {results.length===1?copy.result:copy.results}</strong>
            </div>
            <div className="hx-search-filters" aria-label={copy.label}>
              {filters.map(filter=>{
                const count=filter==='all'?results.length:results.filter(item=>item.category===filter).length;
                if(filter!=='all'&&count===0) return null;
                return <button type="button" key={filter} className={activeFilter===filter?'is-active':''} aria-pressed={activeFilter===filter} onClick={()=>setActiveFilter(filter)}>{filterLabels[filter]} <span>{count}</span></button>;
              })}
            </div>
            {visibleResults.length===0?(
              <div className="hx-search-filter-empty">{copy.noResults}</div>
            ):(
              <div className="hx-search-results-grid">
                {visibleResults.map(entry=>(
                  <Link className="hx-search-result-card" to={entry.href} key={entry.id}>
                    <span className="hx-search-result-category">{categoryLabels[entry.category]}</span>
                    <h2>{entry.title}</h2>
                    <p>{entry.description}</p>
                    <span className="hx-search-result-action">{copy.openResult}<ArrowUpRight size={16}/></span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
