import type {LocaleCode,LocaleCopy,PageKind} from './hxTranslations';
import {divisions} from './content';

export type PublicSearchCategory = 'pole'|'page'|'project'|'ecosystem';
export type PublicSearchFilter = 'all'|PublicSearchCategory;

export interface PublicSearchEntry {
  id:string;
  title:string;
  description:string;
  keywords:string[];
  href:string;
  category:PublicSearchCategory;
}

export interface PublicSearchCopy {
  openSearch:string;
  placeholder:string;
  submit:string;
  label:string;
  title:string;
  intro:string;
  resultsFor:string;
  result:string;
  results:string;
  all:string;
  poles:string;
  pages:string;
  projects:string;
  ecosystems:string;
  noQuery:string;
  noResults:string;
  noResultsHint:string;
  scopeNote:string;
  openResult:string;
  popular:string;
  popularTerms:string[];
}

const searchCopy:Record<LocaleCode,PublicSearchCopy> = {
  fr:{
    openSearch:'Ouvrir la recherche',placeholder:'Rechercher un secteur, un service, un projet…',submit:'Rechercher',label:'Recherche publique',
    title:'Que recherchez-vous ?',intro:'Explorez les activités, les pôles stratégiques, les solutions et les projets présentés par HORIZONXPERT.',
    resultsFor:'Résultats pour',result:'résultat',results:'résultats',all:'Tout',poles:'Pôles stratégiques',pages:'Pages et services',projects:'Projets',ecosystems:'Écosystèmes',
    noQuery:'Saisissez un mot-clé pour commencer votre recherche.',noResults:'Aucun résultat correspondant à votre recherche.',noResultsHint:'Essayez un terme plus général, par exemple commerce, équipements, agriculture ou services.',
    scopeNote:'Cette recherche couvre les contenus publics actuellement publiés. Les catalogues de produits, les fournisseurs et les données de compte seront intégrés lorsque leurs modules seront connectés.',
    openResult:'Consulter',popular:'Recherches fréquentes',popularTerms:['Commerce','Équipements','Agriculture','Services numériques','EQUIPMALL','NENYO']
  },
  en:{
    openSearch:'Open search',placeholder:'Search a sector, service or project…',submit:'Search',label:'Public search',
    title:'What are you looking for?',intro:'Explore HORIZONXPERT activities, strategic poles, solutions and featured projects.',
    resultsFor:'Results for',result:'result',results:'results',all:'All',poles:'Strategic poles',pages:'Pages and services',projects:'Projects',ecosystems:'Ecosystems',
    noQuery:'Enter a keyword to start searching.',noResults:'No results match your search.',noResultsHint:'Try a broader term such as trade, equipment, agriculture or services.',
    scopeNote:'This search currently covers published public content. Product catalogues, suppliers and account data will be added when their modules are connected.',
    openResult:'View',popular:'Popular searches',popularTerms:['Trade','Equipment','Agriculture','Digital services','EQUIPMALL','NENYO']
  },
  es:{
    openSearch:'Abrir búsqueda',placeholder:'Buscar un sector, servicio o proyecto…',submit:'Buscar',label:'Búsqueda pública',
    title:'¿Qué está buscando?',intro:'Explore las actividades, áreas estratégicas, soluciones y proyectos destacados de HORIZONXPERT.',
    resultsFor:'Resultados para',result:'resultado',results:'resultados',all:'Todo',poles:'Áreas estratégicas',pages:'Páginas y servicios',projects:'Proyectos',ecosystems:'Ecosistemas',
    noQuery:'Introduzca una palabra clave para comenzar.',noResults:'No hay resultados para su búsqueda.',noResultsHint:'Pruebe un término más general como comercio, equipos, agricultura o servicios.',
    scopeNote:'Esta búsqueda cubre actualmente el contenido público publicado. Los catálogos de productos, proveedores y datos de cuenta se añadirán cuando sus módulos estén conectados.',
    openResult:'Consultar',popular:'Búsquedas populares',popularTerms:['Comercio','Equipos','Agricultura','Servicios digitales','EQUIPMALL','NENYO']
  },
  pt:{
    openSearch:'Abrir pesquisa',placeholder:'Pesquisar um setor, serviço ou projeto…',submit:'Pesquisar',label:'Pesquisa pública',
    title:'O que procura?',intro:'Explore as atividades, áreas estratégicas, soluções e projetos em destaque da HORIZONXPERT.',
    resultsFor:'Resultados para',result:'resultado',results:'resultados',all:'Tudo',poles:'Áreas estratégicas',pages:'Páginas e serviços',projects:'Projetos',ecosystems:'Ecossistemas',
    noQuery:'Introduza uma palavra-chave para iniciar a pesquisa.',noResults:'Não foram encontrados resultados.',noResultsHint:'Experimente um termo mais geral, como comércio, equipamentos, agricultura ou serviços.',
    scopeNote:'Esta pesquisa abrange atualmente o conteúdo público publicado. Catálogos de produtos, fornecedores e dados de conta serão adicionados quando os respetivos módulos estiverem ligados.',
    openResult:'Consultar',popular:'Pesquisas populares',popularTerms:['Comércio','Equipamentos','Agricultura','Serviços digitais','EQUIPMALL','NENYO']
  },
  zh:{
    openSearch:'打开搜索',placeholder:'搜索行业、服务或项目…',submit:'搜索',label:'公开搜索',
    title:'您正在寻找什么？',intro:'探索 HORIZONXPERT 的业务活动、战略领域、解决方案和重点项目。',
    resultsFor:'搜索结果：',result:'条结果',results:'条结果',all:'全部',poles:'战略领域',pages:'页面与服务',projects:'项目',ecosystems:'数字生态系统',
    noQuery:'请输入关键词开始搜索。',noResults:'没有找到匹配的结果。',noResultsHint:'请尝试更广泛的词语，例如贸易、设备、农业或服务。',
    scopeNote:'目前搜索范围为已发布的公开内容。产品目录、供应商和账户数据将在相应模块接通后加入。',
    openResult:'查看',popular:'热门搜索',popularTerms:['贸易','设备','农业','数字服务','EQUIPMALL','NENYO']
  },
  hi:{
    openSearch:'खोज खोलें',placeholder:'क्षेत्र, सेवा या परियोजना खोजें…',submit:'खोजें',label:'सार्वजनिक खोज',
    title:'आप क्या खोज रहे हैं?',intro:'HORIZONXPERT की गतिविधियों, रणनीतिक क्षेत्रों, समाधानों और प्रमुख परियोजनाओं को देखें।',
    resultsFor:'इसके परिणाम',result:'परिणाम',results:'परिणाम',all:'सभी',poles:'रणनीतिक क्षेत्र',pages:'पृष्ठ और सेवाएँ',projects:'परियोजनाएँ',ecosystems:'इकोसिस्टम',
    noQuery:'खोज शुरू करने के लिए कोई कीवर्ड दर्ज करें।',noResults:'आपकी खोज से कोई परिणाम नहीं मिला।',noResultsHint:'व्यापार, उपकरण, कृषि या सेवाओं जैसे व्यापक शब्द का प्रयास करें।',
    scopeNote:'यह खोज अभी प्रकाशित सार्वजनिक सामग्री को कवर करती है। उत्पाद कैटलॉग, आपूर्तिकर्ता और खाते का डेटा संबंधित मॉड्यूल जुड़ने पर जोड़ा जाएगा।',
    openResult:'देखें',popular:'लोकप्रिय खोजें',popularTerms:['व्यापार','उपकरण','कृषि','डिजिटल सेवाएँ','EQUIPMALL','NENYO']
  },
  ar:{
    openSearch:'فتح البحث',placeholder:'ابحث عن قطاع أو خدمة أو مشروع…',submit:'بحث',label:'البحث العام',
    title:'ما الذي تبحث عنه؟',intro:'استكشف أنشطة HORIZONXPERT ومجالاتها الاستراتيجية وحلولها ومشروعاتها الرئيسية.',
    resultsFor:'نتائج البحث عن',result:'نتيجة',results:'نتائج',all:'الكل',poles:'المجالات الاستراتيجية',pages:'الصفحات والخدمات',projects:'المشروعات',ecosystems:'الأنظمة الرقمية',
    noQuery:'أدخل كلمة مفتاحية لبدء البحث.',noResults:'لم يتم العثور على نتائج مطابقة.',noResultsHint:'جرّب مصطلحاً أوسع مثل التجارة أو المعدات أو الزراعة أو الخدمات.',
    scopeNote:'يشمل هذا البحث حالياً المحتوى العام المنشور. ستُضاف كتالوجات المنتجات والموردون وبيانات الحساب عند ربط وحداتها.',
    openResult:'عرض',popular:'عمليات بحث شائعة',popularTerms:['التجارة','المعدات','الزراعة','الخدمات الرقمية','EQUIPMALL','NENYO']
  },
  ja:{
    openSearch:'検索を開く',placeholder:'分野、サービス、プロジェクトを検索…',submit:'検索',label:'公開検索',
    title:'何をお探しですか？',intro:'HORIZONXPERT の事業、戦略分野、ソリューション、重点プロジェクトをご覧ください。',
    resultsFor:'検索結果：',result:'件',results:'件',all:'すべて',poles:'戦略分野',pages:'ページとサービス',projects:'プロジェクト',ecosystems:'エコシステム',
    noQuery:'検索するキーワードを入力してください。',noResults:'一致する結果はありません。',noResultsHint:'貿易、設備、農業、サービスなど、より広い語句をお試しください。',
    scopeNote:'現在は公開済みコンテンツを検索します。商品カタログ、サプライヤー、アカウント情報は各モジュールの接続後に追加されます。',
    openResult:'表示',popular:'よく検索される項目',popularTerms:['貿易','設備','農業','デジタルサービス','EQUIPMALL','NENYO']
  },
  ru:{
    openSearch:'Открыть поиск',placeholder:'Поиск по отрасли, услуге или проекту…',submit:'Поиск',label:'Публичный поиск',
    title:'Что вы ищете?',intro:'Изучите направления деятельности HORIZONXPERT, стратегические направления, решения и приоритетные проекты.',
    resultsFor:'Результаты по запросу',result:'результат',results:'результатов',all:'Все',poles:'Стратегические направления',pages:'Страницы и услуги',projects:'Проекты',ecosystems:'Экосистемы',
    noQuery:'Введите ключевое слово, чтобы начать поиск.',noResults:'По вашему запросу ничего не найдено.',noResultsHint:'Попробуйте более общий запрос: торговля, оборудование, сельское хозяйство или услуги.',
    scopeNote:'Сейчас поиск охватывает опубликованные общедоступные материалы. Каталоги товаров, поставщики и данные аккаунтов будут добавлены после подключения соответствующих модулей.',
    openResult:'Открыть',popular:'Популярные запросы',popularTerms:['Торговля','Оборудование','Сельское хозяйство','Цифровые услуги','EQUIPMALL','NENYO']
  },
  he:{
    openSearch:'פתיחת חיפוש',placeholder:'חיפוש תחום, שירות או פרויקט…',submit:'חיפוש',label:'חיפוש ציבורי',
    title:'מה אתם מחפשים?',intro:'גלו את הפעילויות, התחומים האסטרטגיים, הפתרונות והפרויקטים המרכזיים של HORIZONXPERT.',
    resultsFor:'תוצאות עבור',result:'תוצאה',results:'תוצאות',all:'הכול',poles:'תחומים אסטרטגיים',pages:'עמודים ושירותים',projects:'פרויקטים',ecosystems:'מערכות אקולוגיות',
    noQuery:'הזינו מילת מפתח כדי להתחיל בחיפוש.',noResults:'לא נמצאו תוצאות לחיפוש זה.',noResultsHint:'נסו מונח רחב יותר כמו מסחר, ציוד, חקלאות או שירותים.',
    scopeNote:'החיפוש מכסה כעת תוכן ציבורי שפורסם. קטלוגי מוצרים, ספקים ונתוני חשבון יתווספו לאחר חיבור המודולים המתאימים.',
    openResult:'צפייה',popular:'חיפושים פופולריים',popularTerms:['מסחר','ציוד','חקלאות','שירותים דיגיטליים','EQUIPMALL','NENYO']
  }
};

export function getPublicSearchCopy(locale:LocaleCode):PublicSearchCopy {
  return searchCopy[locale] || searchCopy.en;
}

const pageRoutes:Record<PageKind,string> = {
  about:'/about',
  equipmall:'/equipmall',
  solutions:'/solutions',
  partners:'/partners'
};

const poleAliases:Record<string,string[]> = {
  'global-trade':['trade','commerce','marches','markets','sourcing','procurement','approvisionnement','import','export','negoce'],
  equipment:['equipment','machines','materiels','materials','industrie','industry','infrastructure','installation','maintenance','energie','energy'],
  agriculture:['agriculture','agro-industrie','agroindustry','agro-industrial','farming','livestock','elevage','transformation','green economy'],
  intelligence:['engineering','ingenierie','consulting','conseil','digital','numerique','technology','technologie','innovation','professional services'],
  'territorial-development':['territorial development','developpement territorial','inclusion','employment','emploi','jobs','impact','project finance','financement de projets'],
  'commercial-distribution':['distribution','commercial networks','reseaux commerciaux','franchise','wholesale','retail','representation','agencies','agences commerciales']
};

export function buildPublicSearchIndex(t:LocaleCopy,locale:LocaleCode):PublicSearchEntry[] {
  const entries:PublicSearchEntry[] = [];
  const homeDescription = `${t.intro} ${t.hero.join(' ')} ${t.visionTitle} ${t.visionText}`;
  entries.push({
    id:'group-overview',title:t.nav[0] || 'HORIZONXPERT',description:homeDescription,
    keywords:['HORIZONXPERT','group','groupe','company','entreprise','multisector','multisectoriel','international','global'],
    href:'/about',category:'page'
  });

  (Object.keys(pageRoutes) as PageKind[]).forEach(kind=>{
    const page=t.pages[kind];
    const category:PublicSearchCategory = kind==='equipmall'?'ecosystem':'page';
    entries.push({
      id:`page-${kind}`,title:page.title,description:page.text,
      keywords:[page.label,...page.items,t.nav.join(' '),kind,kind==='equipmall'?'EQUIPMALL marketplace equipment materials suppliers services':''],
      href:pageRoutes[kind],category
    });
  });

  entries.push({
    id:'public-contact',title:t.contactTitle,description:t.contactText,
    keywords:[t.contact,t.contactUs,t.subject,t.message,'contact','partnership','partenariat','quote','request','demande'],
    href:'/contact',category:'page'
  });

  entries.push({
    id:'all-poles',title:t.divisionTitle,description:t.divisionText,
    keywords:[t.divisionLabel,t.allDivisions,'activities','activites','sectors','secteurs','business areas'],
    href:'/divisions',category:'page'
  });

  divisions.forEach((division,index)=>{
    const specifics=t.divisionSpecifics[index] || [];
    entries.push({
      id:`pole-${division.slug}`,
      title:t.divisionNames[index] || division.name,
      description:t.divisionDescriptions[index] || '',
      keywords:[division.slug,division.name,...specifics,...(poleAliases[division.slug] || []),`P${index+1}`],
      href:`/divisions/${division.slug}`,
      category:'pole'
    });
  });

  const projectText = locale==='fr'
    ? 'Dossier prioritaire de HORIZONXPERT. Le périmètre, les bénéficiaires, le modèle économique, les besoins et les indicateurs doivent être documentés avant toute présentation de financement.'
    : 'HORIZONXPERT priority dossier. Scope, beneficiaries, business model, needs and indicators are to be documented before any funding presentation.';
  entries.push({
    id:'project-nenyo',title:'NENYO',description:projectText,
    keywords:['NENYO','priority portfolio','portefeuille prioritaire','project','projet','territorial development','impact'],
    href:'/contact?topic=NENYO',category:'project'
  });

  const equipmallText = locale==='fr'
    ? 'Écosystème numérique en développement pour connecter acheteurs, fournisseurs et prestataires autour des équipements, matériaux, approvisionnements, commerce international et services professionnels.'
    : 'Digital ecosystem in development to connect buyers, suppliers and service providers around equipment, materials, procurement, international trade and professional services.';
  entries.push({
    id:'ecosystem-equipmall',title:'EQUIPMALL',description:equipmallText,
    keywords:['EQUIPMALL','digital ecosystem','ecosysteme numerique','marketplace','buyers','acheteurs','suppliers','fournisseurs','equipment','equipements','materials','materiaux','procurement','approvisionnement','trade','commerce'],
    href:'/equipmall',category:'ecosystem'
  });

  entries.push({
    id:'ecosystem-directory',
    title:locale==='fr'?'Écosystèmes numériques HORIZONXPERT':'HORIZONXPERT digital ecosystems',
    description:locale==='fr'?'Portail central, EQUIPMALL et NENYO : périmètres, statuts et accès aux plateformes et projets indépendants.':'Central portal, EQUIPMALL and NENYO: scope, status and entry points for independent platforms and projects.',
    keywords:['ecosystems','ecosystemes','platforms','plateformes','multisite','digital ecosystem','HORIZONXPERT','EQUIPMALL','NENYO'],
    href:'/ecosystems',category:'ecosystem'
  });

  entries.push({
    id:'services-directory',
    title:locale==='fr'?'Offres et services HORIZONXPERT':'HORIZONXPERT services and offerings',
    description:locale==='fr'?'Catalogue public des domaines d’intervention : sourcing, approvisionnement, équipements, maintenance, agriculture, ingénierie, distribution et structuration de projets.':'Public catalogue of sourcing, procurement, equipment, maintenance, agriculture, engineering, distribution and project-structuring services.',
    keywords:['offres','services','catalogue','sourcing','approvisionnement','équipements','machines','maintenance','agriculture','ingénierie','distribution','commercial','services','procurement','equipment','engineering'],
    href:'/solutions',category:'page'
  });

  entries.push({id:'investment-center',title:locale==='fr'?'Investisseurs et financement':'Investors and financing',description:locale==='fr'?'Portefeuille de projets et modalités de prise de contact.':'Project portfolio and contact process.',keywords:['investisseurs','investors','funding','financement','bailleurs','EQUIPMALL','NENYO'],href:'/invest',category:'page'});
  entries.push({id:'business-desk',title:locale==='fr'?'Demandes commerciales':'Business requests',description:locale==='fr'?'Déposer une demande et suivre sa réponse dans votre compte.':'Submit a request and track its response in your account.',keywords:['devis','demande','quote','request','service'],href:'/requests',category:'page'});
  return entries;
}

export function normalizePublicSearchText(value:string):string {
  return value
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g,'')
    .replace(/[^\p{L}\p{N}]+/gu,' ')
    .trim();
}

export function searchPublicContent(entries:PublicSearchEntry[],query:string):PublicSearchEntry[] {
  const normalizedQuery=normalizePublicSearchText(query);
  const tokens=normalizedQuery.split(/\s+/).filter(Boolean);
  if(tokens.length===0) return [];

  return entries.map(entry=>{
    const title=normalizePublicSearchText(entry.title);
    const description=normalizePublicSearchText(entry.description);
    const keywords=normalizePublicSearchText(entry.keywords.join(' '));
    let score=0;
    let matched=0;

    for(const token of tokens){
      if(title.includes(token)){score+=12;matched+=1;}
      else if(keywords.includes(token)){score+=6;matched+=1;}
      else if(description.includes(token)){score+=3;matched+=1;}
    }

    if(matched===tokens.length) score+=tokens.length*4;
    else score-=((tokens.length-matched)*2);
    if(title===normalizedQuery) score+=20;
    else if(title.startsWith(normalizedQuery)) score+=8;
    return {entry,score,matched};
  })
    .filter(result=>result.matched>0 && result.score>0)
    .sort((a,b)=>b.score-a.score || a.entry.title.localeCompare(b.entry.title))
    .map(result=>result.entry);
}
