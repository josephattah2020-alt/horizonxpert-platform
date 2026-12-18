import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=process.cwd();
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const layout=read('src/components/Layout.tsx');
const home=read('src/pages/Home.tsx');
const main=read('src/main.tsx');
const searchPage=read('src/pages/Search.tsx');
const searchForm=read('src/components/PublicSearchForm.tsx');
const searchLib=read('src/lib/publicSearch.ts');
const content=read('src/lib/content.ts');
const searchCss=read('src/public-search.css');
const packageJson=JSON.parse(read('package.json'));

const checks=[
  ['public header exposes an accessible search toggle',()=>assert.match(layout,/public-search-toggle[\s\S]*aria-label=\{searchCopy\.openSearch\}/)],
  ['public header opens a real search form',()=>assert.match(layout,/PublicSearchForm variant="header"/)],
  ['homepage displays a prominent search form',()=>assert.match(home,/PublicSearchForm variant="hero"/)],
  ['search form uses the search landmark and native search input',()=>{assert.match(searchForm,/role="search"/);assert.match(searchForm,/type="search"/);}],
  ['search submits a query to the public search route',()=>assert.match(searchForm,/navigate\(`\/search\?q=\$\{encodeURIComponent\(query\)\}`\)/)],
  ['public search route is registered',()=>assert.match(main,/<Route path="search" element=\{<SearchPage\/>\}\/>/)],
  ['search result pages are excluded from indexing',()=>assert.match(main,/\['\/account','\/admin','\/search'\]/)],
  ['search page reads the q URL parameter',()=>assert.match(searchPage,/params\.get\('q'\)/)],
  ['search page provides category filters',()=>assert.match(searchPage,/hx-search-filters[\s\S]*aria-pressed/)],
  ['search index includes the six strategic divisions',()=>{for(const slug of ['global-trade','equipment','agriculture','intelligence','territorial-development','commercial-distribution']) assert.ok(content.includes(`slug:'${slug}'`) || content.includes(`slug:"${slug}"`),`missing ${slug}`);assert.match(searchLib,/divisions\.forEach/);}],
  ['search index includes published group pages and priority projects',()=>{for(const term of ['about','equipmall','solutions','partners','project-nenyo','ecosystem-equipmall']) assert.ok(searchLib.includes(term),`missing ${term}`);}],
  ['search normalizes accents and punctuation',()=>{assert.match(searchLib,/normalize\('NFD'\)/);assert.match(searchLib,/replace\(\/\[\^\\p\{L\}\\p\{N\}\]\+\/gu/);}],
  ['search ranks title, keywords and description matches',()=>{assert.match(searchLib,/title\.includes\(token\)/);assert.match(searchLib,/keywords\.includes\(token\)/);assert.match(searchLib,/description\.includes\(token\)/);}],
  ['public search copy covers all ten supported locales',()=>{for(const locale of ['fr','en','es','pt','zh','hi','ar','ja','ru','he']) assert.match(searchLib,new RegExp(`\\n  ${locale}:\\{`),`missing locale ${locale}`);}],
  ['search styling includes mobile responsive rules',()=>assert.match(searchCss,/@media\(max-width:700px\)/)],
  ['public search does not query private Supabase tables',()=>{assert.doesNotMatch(searchLib,/supabase|hx_admin|auth\.users/i);assert.doesNotMatch(searchPage,/supabase|hx_admin|auth\.users/i);}],
  ['static test suite includes this public search regression suite',()=>assert.match(packageJson.scripts['test:static'],/test-hx-public-search-v2-4-12\.mjs/)],
  ['package version advances to 2.4.20 without dropping public search',()=>assert.equal(packageJson.version,'2.4.20')]
];

let passed=0;
for(const [label,run] of checks){
  try{run();passed++;console.log(`PASS - ${label}`);}
  catch(error){console.error(`FAIL - ${label}`);console.error(error?.message||error);process.exitCode=1;}
}
console.log(`HORIZONXPERT PUBLIC SEARCH V2.4.12 static checks: ${passed}/${checks.length} passed`);
if(passed!==checks.length) process.exitCode=1;
