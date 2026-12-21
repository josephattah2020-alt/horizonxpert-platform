import {copy} from './content';

export type LocaleCode = 'fr' | 'en' | 'zh' | 'es' | 'pt' | 'hi' | 'ar' | 'ja' | 'ru' | 'he';
export const supportedLocales: LocaleCode[] = ['fr','en','es','pt'];
export const localeLabels: Record<LocaleCode,string> = {"fr": "Français", "en": "English", "zh": "中文", "es": "Español", "pt": "Português", "hi": "हिन्दी", "ar": "العربية", "ja": "日本語", "ru": "Русский", "he": "עברית"};
export const localeFlags: Record<LocaleCode,string> = {"fr": "🇫🇷", "en": "🇬🇧", "zh": "🇨🇳", "es": "🇪🇸", "pt": "🇵🇹", "hi": "🇮🇳", "ar": "🇸🇦", "ja": "🇯🇵", "ru": "🇷🇺", "he": "🇮🇱"};

export type PageKind = 'about' | 'equipmall' | 'solutions' | 'partners';
export type MetaPage = 'home' | 'about' | 'divisions' | 'equipmall' | 'solutions' | 'partners' | 'contact' | 'account' | 'admin';

export interface PageTranslation {
  label: string;
  title: string;
  text: string;
  items: string[];
}

export interface FounderTranslation {
  eyebrow: string;
  title: string;
  welcome: string;
  paragraphs: string[];
  closing: string;
  role: string;
  alt: string;
}

export interface LocaleUI {
  skipToContent: string;
  utilityTagline: string;
  navAria: string;
  contactUs: string;
  contactEyebrow: string;
  brandAlt: string;
  chooseLanguage: string;
  toggleMenu: string;
  globalTrade: string;
  divisionNames: string[];
  divisionSpecifics: string[][];
  heroAlt: string;
  equipmentAlt: string;
  industryTagline: string;
  equipmentTag: string;
  materialsTag: string;
  servicesTag: string;
  globalPerspective: string;
  poweredBy: string;
  founder: FounderTranslation;
  contactNote: string;
  contactFormTitle: string;
  nameCompany: string;
  emailLabel: string;
  privacyHint: string;
  sendInquiry: string;
  sending: string;
  successMessage: string;
  errorMessage: string;
  contactTeam: string;
  botField: string;
  contactAddressLabel: string;
  contactPhoneLabel: string;
  contactMapAction: string;
  contactCallAction: string;
  contactWhatsappAction: string;
  contactEmailAction: string;
  formPreviewNotice: string;
  pages: Record<PageKind, PageTranslation>;
  metaTitles: Record<MetaPage, string>;
  metaDescription: string;
}

export type LocaleCopy = typeof copy.en & LocaleUI;

export const extraTranslations: Record<Exclude<LocaleCode,'fr'|'en'>,Partial<typeof copy.en>> = {
  "es": {
    "nav": [
      "El grupo",
      "Nuestras divisiones",
      "Ecosistemas digitales",
      "Soluciones",
      "Socios"
    ],
    "contact": "Hablemos de su proyecto",
    "account": "Mi espacio",
    "eyebrow": "UN GRUPO. UNA VISIÓN. NUEVAS POSIBILIDADES.",
    "hero": [
      "Conectar recursos.",
      "Impulsar los intercambios.",
      "Construir el futuro."
    ],
    "intro": "Un ecosistema internacional que conecta equipos, materiales, comercio e inteligencia para ampliar sus oportunidades.",
    "discover": "Descubra nuestro ecosistema",
    "explore": "Explore nuestras divisiones",
    "scroll": "EXPLORAR HORIZONXPERT",
    "badge": "Empresa registrada en Togo desde 2025 · Fase de estructuración.",
    "pillars": [
      "6 polos estratégicos",
      "NENYO y EQUIPMALL en preparación",
      "Inversores y socios por movilizar"
    ],
    "divisionLabel": "NUESTRAS ÁREAS DE EXPERIENCIA",
    "divisionTitle": "Seis pilares estratégicos. Una ambición común.",
    "divisionText": "Competencias complementarias que crean valor en cada etapa de su desarrollo.",
    "allDivisions": "Todas nuestras divisiones",
    "learn": "Explorar esta división",
    "divisionDescriptions": [
      "Equipos adecuados para proyectos importantes.",
      "Materiales fiables que cumplen sus exigencias.",
      "Abrimos mercados y acercamos oportunidades.",
      "Convertimos información en decisiones fundamentadas."
    ],
    "ecosystemLabel": "NUESTRO PRIMER ECOSISTEMA DIGITAL",
    "ecosystemTitle": "Los recursos que necesita. Las conexiones que marcan la diferencia.",
    "ecosystemText": "EQUIPMALL reúne equipos, materiales y servicios profesionales en un ecosistema digital.",
    "ecosystemCta": "Descubrir EQUIPMALL",
    "vision": "MÁS QUE UN GRUPO, UNA CONEXIÓN.",
    "visionTitle": "Su ambición no tiene fronteras. La nuestra tampoco.",
    "visionText": "Creamos puentes entre empresas, recursos y mercados para impulsar nuevas oportunidades.",
    "groupCta": "Conocer HORIZONXPERT",
    "cta": "Construyamos su próxima oportunidad.",
    "ctaText": "¿Tiene un proyecto, una alianza o una visión que compartir? Hablemos.",
    "footer": "Conectar recursos. Crear valor.",
    "rights": "Todos los derechos reservados.",
    "contactTitle": "Demos una nueva dimensión a su proyecto.",
    "contactText": "Cuéntenos sus necesidades de equipos, abastecimiento, comercio internacional o colaboración.",
    "subject": "Asunto",
    "message": "Su proyecto",
    "admin": "Administración",
    "notFound": "Esta página no existe.",
    "back": "Volver al inicio",
    "soon": "En preparación",
    "foundation": "Base de la plataforma",
    "empty": "Este espacio está en desarrollo.",
    "emptyText": "Los módulos se habilitarán progresivamente. Esta versión aún no está conectada a cuentas, transacciones ni datos de producción.",
    "contactAction": "Preparar un mensaje",
    "send": "Abrir mi aplicación de correo",
    "emailHint": "Su aplicación de correo se abrirá con el mensaje preparado. No se envía automáticamente.",
    "accountTitle": "Su futuro espacio profesional",
    "adminTitle": "Gestión de su ecosistema",
    "modules": [
      "Perfil de la empresa",
      "Solicitudes y abastecimiento",
      "Proveedores y socios",
      "Documentos y servicios"
    ],
    "adminModules": [
      "Gestión de usuarios",
      "Catálogo y proveedores",
      "Solicitudes comerciales",
      "Análisis e informes"
    ],
    "roadmap": "Los accesos seguros y los datos operativos se integrarán en una próxima fase."
  },
  "pt": {
    "nav": [
      "O grupo",
      "Nossas divisões",
      "Ecossistemas digitais",
      "Soluções",
      "Parceiros"
    ],
    "contact": "Vamos falar do seu projeto",
    "account": "Minha área",
    "eyebrow": "UM GRUPO. UMA VISÃO. NOVAS POSSIBILIDADES.",
    "hero": [
      "Conectar recursos.",
      "Acelerar negócios.",
      "Construir o futuro."
    ],
    "intro": "Um ecossistema internacional que conecta equipamentos, materiais, comércio e inteligência para ampliar as suas oportunidades.",
    "discover": "Conheça nosso ecossistema",
    "explore": "Explore nossas divisões",
    "scroll": "EXPLORAR HORIZONXPERT",
    "badge": "Empresa registada no Togo desde 2025 · Fase de estruturação.",
    "pillars": [
      "6 polos estratégicos",
      "NENYO e EQUIPMALL em preparação",
      "Investidores e parceiros a mobilizar"
    ],
    "divisionLabel": "NOSSAS ÁREAS DE ATUAÇÃO",
    "divisionTitle": "Seis pilares estratégicos. Uma ambição comum.",
    "divisionText": "Competências complementares para gerar valor em cada etapa do seu desenvolvimento.",
    "allDivisions": "Todas as divisões",
    "learn": "Explorar divisão",
    "divisionDescriptions": [
      "Equipamentos adequados para projetos importantes.",
      "Materiais confiáveis à altura das suas exigências.",
      "Abrir mercados e aproximar oportunidades.",
      "Transformar informação em decisões melhores."
    ],
    "ecosystemLabel": "NOSSO PRIMEIRO ECOSSISTEMA DIGITAL",
    "ecosystemTitle": "Os recursos de que precisa. As conexões que fazem a diferença.",
    "ecosystemText": "O EQUIPMALL reúne equipamentos, materiais e serviços profissionais em um ecossistema digital.",
    "ecosystemCta": "Conhecer o EQUIPMALL",
    "vision": "MAIS QUE UM GRUPO, UMA LIGAÇÃO.",
    "visionTitle": "Sua ambição vai além das fronteiras. A nossa também.",
    "visionText": "Construímos pontes entre empresas, recursos e mercados para criar oportunidades.",
    "groupCta": "Conheça a HORIZONXPERT",
    "cta": "Vamos construir sua próxima oportunidade.",
    "ctaText": "Tem um projeto, uma parceria ou uma visão? Vamos conversar.",
    "footer": "Conectar recursos. Criar valor.",
    "rights": "Todos os direitos reservados.",
    "contactTitle": "Dê uma nova dimensão ao seu projeto.",
    "contactText": "Conte-nos suas necessidades: equipamentos, abastecimento, comércio internacional ou parcerias.",
    "subject": "Assunto",
    "message": "Seu projeto",
    "admin": "Administração",
    "notFound": "Esta página não existe.",
    "back": "Voltar ao início",
    "soon": "Em preparação",
    "foundation": "Base da plataforma",
    "empty": "Este espaço está a ser preparado.",
    "emptyText": "Os módulos serão disponibilizados gradualmente. Esta versão ainda não está ligada a contas, transações ou dados de produção.",
    "contactAction": "Preparar uma mensagem",
    "send": "Abrir meu aplicativo de e-mail",
    "emailHint": "Seu aplicativo de e-mail será aberto com a mensagem preparada. Nenhuma mensagem é enviada automaticamente.",
    "accountTitle": "Sua futura área profissional",
    "adminTitle": "Gestão do seu ecossistema",
    "modules": [
      "Perfil da empresa",
      "Solicitações e abastecimento",
      "Fornecedores e parceiros",
      "Documentos e serviços"
    ],
    "adminModules": [
      "Gestão de utilizadores",
      "Catálogo e fornecedores",
      "Solicitações comerciais",
      "Análises e relatórios"
    ],
    "roadmap": "Os acessos seguros e os dados operacionais serão integrados numa próxima fase."
  },
  "zh": {
    "nav": [
      "集团介绍",
      "业务部门",
      "数字生态系统",
      "解决方案",
      "合作伙伴"
    ],
    "contact": "洽谈您的项目",
    "account": "我的空间",
    "eyebrow": "一个平台。一种愿景。无限可能。",
    "hero": [
      "连接资源。",
      "促进贸易。",
      "共创未来。"
    ],
    "intro": "国际化生态系统，连接设备、材料、贸易与商业智慧，帮助您拓展发展机遇。",
    "discover": "探索我们的生态系统",
    "explore": "了解业务部门",
    "scroll": "探索 HORIZONXPERT",
    "badge": "2025年在多哥注册 · 目前处于筹备阶段",
    "pillars": [
      "6 个战略支柱",
      "NENYO 与 EQUIPMALL 正在筹备",
      "正在寻求投资者与合作伙伴"
    ],
    "divisionLabel": "我们的专业领域",
    "divisionTitle": "六大战略支柱，共同发展。",
    "divisionText": "整合多领域专业能力，在发展各阶段为您创造更多价值。",
    "allDivisions": "查看所有部门",
    "learn": "了解该部门",
    "divisionDescriptions": [
      "为重要项目提供合适设备。",
      "满足需求的可靠材料。",
      "开拓市场，拉近商机。",
      "将信息转化为明智决策。"
    ],
    "ecosystemLabel": "我们的首个数字生态系统",
    "ecosystemTitle": "您需要的资源。真正有价值的连接。",
    "ecosystemText": "EQUIPMALL 数字生态系统汇集设备、材料和专业服务。",
    "ecosystemCta": "了解 EQUIPMALL",
    "vision": "不仅是集团，更是连接。",
    "visionTitle": "您的雄心不止于国界。我们的愿景同样如此。",
    "visionText": "我们连接企业、资源与市场，共同创造发展机遇。",
    "groupCta": "认识 HORIZONXPERT",
    "cta": "共同创造下一个机遇。",
    "ctaText": "有项目、合作构想或发展愿景？欢迎交流。",
    "footer": "连接资源，创造价值。",
    "rights": "版权所有。",
    "contactTitle": "为您的项目创造更多可能。",
    "contactText": "告诉我们您的设备、采购、国际贸易或合作需求。",
    "subject": "主题",
    "message": "项目介绍",
    "admin": "管理后台",
    "notFound": "此页面不存在。",
    "back": "返回首页",
    "soon": "筹备中",
    "foundation": "平台基础",
    "empty": "此空间正在建设中。",
    "emptyText": "各模块将逐步开放。当前版本尚未连接账户、交易或生产数据。",
    "contactAction": "准备消息",
    "send": "打开电子邮件应用",
    "emailHint": "系统将打开您的邮件应用并预填消息；不会自动发送。",
    "accountTitle": "您的未来专业工作空间",
    "adminTitle": "生态系统管理",
    "modules": [
      "企业资料",
      "需求与采购",
      "供应商与合作伙伴",
      "文件与服务"
    ],
    "adminModules": [
      "用户管理",
      "目录与供应商",
      "商业咨询",
      "分析与报告"
    ],
    "roadmap": "安全访问和业务数据将在后续阶段接入。"
  },
  "hi": {
    "nav": [
      "समूह का परिचय",
      "हमारे विभाग",
      "डिजिटल इकोसिस्टम",
      "समाधान",
      "साझेदार"
    ],
    "contact": "अपने प्रोजेक्ट पर चर्चा करें",
    "account": "मेरा खाता",
    "eyebrow": "एक समूह। एक दृष्टि। नए अवसर।",
    "hero": [
      "संसाधनों को जोड़ना।",
      "व्यापार को गति देना।",
      "भविष्य का निर्माण करना।"
    ],
    "intro": "उपकरण, सामग्री, व्यापार और व्यावसायिक ज्ञान को जोड़ने वाला अंतरराष्ट्रीय नेटवर्क, जो आपके अवसरों का विस्तार करता है।",
    "discover": "हमारा पारिस्थितिकी तंत्र देखें",
    "explore": "हमारे विभाग देखें",
    "scroll": "HORIZONXPERT को जानें",
    "badge": "2025 में टोगो में पंजीकृत · संरचना और शुरुआत की तैयारी",
    "pillars": [
      "6 रणनीतिक स्तंभ",
      "NENYO और EQUIPMALL तैयारी में",
      "निवेशक और साझेदार आमंत्रित"
    ],
    "divisionLabel": "हमारी विशेषज्ञता",
    "divisionTitle": "छह रणनीतिक स्तंभ। एक साझा दृष्टि。",
    "divisionText": "आपके विकास के हर चरण में अधिक मूल्य देने के लिए पूरक विशेषज्ञताएँ।",
    "allDivisions": "सभी विभाग",
    "learn": "विभाग देखें",
    "divisionDescriptions": [
      "महत्वपूर्ण परियोजनाओं के लिए सही उपकरण।",
      "आपकी आवश्यकताओं के अनुरूप विश्वसनीय सामग्री।",
      "नए बाजार और नए अवसर।",
      "जानकारी से बेहतर निर्णय।"
    ],
    "ecosystemLabel": "हमारा पहला डिजिटल पारिस्थितिकी तंत्र",
    "ecosystemTitle": "आपकी ज़रूरत के संसाधन। महत्वपूर्ण संपर्क।",
    "ecosystemText": "EQUIPMALL उपकरण, सामग्री और पेशेवर सेवाओं को एक डिजिटल मंच पर जोड़ता है।",
    "ecosystemCta": "EQUIPMALL देखें",
    "vision": "एक समूह से अधिक, एक जुड़ाव।",
    "visionTitle": "आपके सपनों की कोई सीमा नहीं। हमारे प्रयासों की भी नहीं।",
    "visionText": "हम कंपनियों, संसाधनों और बाजारों के बीच संपर्क बनाते हैं।",
    "groupCta": "HORIZONXPERT के बारे में जानें",
    "cta": "अगले अवसर को साथ मिलकर बनाएं।",
    "ctaText": "कोई परियोजना या साझेदारी का विचार है? हमसे बात करें।",
    "footer": "संसाधन जोड़ना। मूल्य बनाना।",
    "rights": "सर्वाधिकार सुरक्षित।",
    "contactTitle": "अपने प्रोजेक्ट को नई दिशा दें।",
    "contactText": "उपकरण, खरीद, अंतरराष्ट्रीय व्यापार या साझेदारी की अपनी आवश्यकता बताएं।",
    "subject": "विषय",
    "message": "आपकी परियोजना",
    "admin": "प्रशासन",
    "notFound": "यह पृष्ठ उपलब्ध नहीं है।",
    "back": "मुखपृष्ठ पर लौटें",
    "soon": "तैयारी में",
    "foundation": "प्लेटफ़ॉर्म की आधार संरचना",
    "empty": "यह स्थान अभी तैयार किया जा रहा है।",
    "emptyText": "मॉड्यूल चरणबद्ध तरीके से उपलब्ध होंगे। यह संस्करण अभी खातों, लेन-देन या उत्पादन डेटा से जुड़ा नहीं है।",
    "contactAction": "संदेश तैयार करें",
    "send": "मेरा ईमेल ऐप खोलें",
    "emailHint": "आपका ईमेल ऐप तैयार संदेश के साथ खुलेगा। संदेश अपने-आप नहीं भेजा जाएगा।",
    "accountTitle": "आपका भावी व्यावसायिक कार्यक्षेत्र",
    "adminTitle": "आपके पारिस्थितिकी तंत्र का प्रबंधन",
    "modules": [
      "कंपनी प्रोफ़ाइल",
      "अनुरोध और खरीद",
      "आपूर्तिकर्ता और साझेदार",
      "दस्तावेज़ और सेवाएँ"
    ],
    "adminModules": [
      "उपयोगकर्ता प्रबंधन",
      "कैटलॉग और आपूर्तिकर्ता",
      "व्यावसायिक पूछताछ",
      "विश्लेषण और रिपोर्ट"
    ],
    "roadmap": "सुरक्षित पहुँच और व्यावसायिक डेटा अगले चरण में जोड़े जाएंगे।"
  },
  "ar": {
    "nav": [
      "عن المؤسسة",
      "قطاعاتنا",
      "الأنظمة الرقمية",
      "الحلول",
      "الشركاء"
    ],
    "contact": "لنتحدث عن مشروعك",
    "account": "مساحتي",
    "eyebrow": "مؤسسة واحدة. رؤية واحدة. فرص جديدة.",
    "hero": [
      "ربط الموارد.",
      "تسريع التبادل التجاري.",
      "بناء المستقبل."
    ],
    "intro": "منظومة دولية تربط المعدات والمواد والتجارة والمعرفة لتوسيع آفاق طموحاتكم.",
    "discover": "اكتشف منظومتنا",
    "explore": "استكشف قطاعاتنا",
    "scroll": "اكتشف HORIZONXPERT",
    "badge": "مسجلة في توغو منذ 2025 · مرحلة الهيكلة والاستعداد للإطلاق",
    "pillars": [
      "6 ركائز استراتيجية",
      "NENYO وEQUIPMALL قيد الإعداد",
      "نسعى إلى مستثمرين وشركاء"
    ],
    "divisionLabel": "مجالات خبرتنا",
    "divisionTitle": "ست ركائز استراتيجية. رؤية مشتركة.",
    "divisionText": "خبرات متكاملة تضيف قيمة في كل مرحلة من مراحل تطور أعمالكم.",
    "allDivisions": "جميع القطاعات",
    "learn": "استكشف القطاع",
    "divisionDescriptions": [
      "المعدات المناسبة للمشاريع المهمة.",
      "مواد موثوقة تلبي احتياجاتكم.",
      "فتح الأسواق وتقريب الفرص.",
      "تحويل المعلومات إلى قرارات مدروسة."
    ],
    "ecosystemLabel": "أول منظومة رقمية لدينا",
    "ecosystemTitle": "الموارد التي تحتاجها. والعلاقات التي تصنع الفارق.",
    "ecosystemText": "تجمع EQUIPMALL المعدات والمواد والخدمات المهنية ضمن منظومة رقمية واحدة.",
    "ecosystemCta": "اكتشف EQUIPMALL",
    "vision": "أكثر من مؤسسة، جسر للتواصل.",
    "visionTitle": "طموحكم يتجاوز الحدود. وكذلك طموحنا.",
    "visionText": "نبني جسورًا بين الشركات والموارد والأسواق لخلق فرص جديدة.",
    "groupCta": "تعرّف على HORIZONXPERT",
    "cta": "لنبنِ فرصتكم القادمة معًا.",
    "ctaText": "هل لديكم مشروع أو شراكة أو رؤية؟ يسعدنا التواصل.",
    "footer": "ربط الموارد. خلق القيمة.",
    "rights": "جميع الحقوق محفوظة.",
    "contactTitle": "امنح مشروعك آفاقًا جديدة.",
    "contactText": "أخبرنا باحتياجاتك من المعدات أو التوريد أو التجارة الدولية أو الشراكات.",
    "subject": "الموضوع",
    "message": "مشروعك",
    "admin": "الإدارة",
    "notFound": "هذه الصفحة غير موجودة.",
    "back": "العودة إلى الصفحة الرئيسية",
    "soon": "قيد الإعداد",
    "foundation": "أساس المنصة",
    "empty": "يجري إعداد هذه المساحة.",
    "emptyText": "سيتم فتح الوحدات تدريجيًا. هذا الإصدار غير متصل بعد بالحسابات أو المعاملات أو بيانات الإنتاج.",
    "contactAction": "إعداد رسالة",
    "send": "فتح تطبيق البريد الإلكتروني",
    "emailHint": "سيُفتح تطبيق البريد برسالتك المُعدّة، ولن تُرسل تلقائيًا.",
    "accountTitle": "مساحتك المهنية المستقبلية",
    "adminTitle": "إدارة منظومتك",
    "modules": [
      "ملف الشركة",
      "الطلبات والتوريد",
      "الموردون والشركاء",
      "المستندات والخدمات"
    ],
    "adminModules": [
      "إدارة المستخدمين",
      "الكتالوج والموردون",
      "الطلبات التجارية",
      "التحليلات والتقارير"
    ],
    "roadmap": "سيتم دمج الوصول الآمن وبيانات الأعمال في مرحلة لاحقة."
  },
  "ja": {
    "nav": [
      "企業概要",
      "事業部門",
      "デジタルエコシステム",
      "ソリューション",
      "パートナー"
    ],
    "contact": "プロジェクトのご相談",
    "account": "マイページ",
    "eyebrow": "ひとつの組織。ひとつのビジョン。新しい可能性。",
    "hero": [
      "資源をつなぐ。",
      "取引を加速する。",
      "未来を築く。"
    ],
    "intro": "設備、資材、貿易、ビジネスインテリジェンスを結ぶ国際的なエコシステムで、皆さまの可能性を広げます。",
    "discover": "エコシステムを見る",
    "explore": "事業部門を見る",
    "scroll": "HORIZONXPERTを探る",
    "badge": "2025年にトーゴで登録 · 事業立ち上げ準備段階",
    "pillars": [
      "6つの戦略的な柱",
      "NENYOとEQUIPMALLを準備中",
      "投資家・パートナーを募集"
    ],
    "divisionLabel": "専門分野",
    "divisionTitle": "6つの戦略の柱。ひとつの共通ビジョン。",
    "divisionText": "相互に補完する専門性で、事業の各段階に新たな価値を生み出します。",
    "allDivisions": "すべての事業部門",
    "learn": "部門を見る",
    "divisionDescriptions": [
      "重要なプロジェクトに適した設備。",
      "ニーズに応える信頼性の高い資材。",
      "新しい市場とビジネス機会をつなぐ。",
      "情報を確かな意思決定へ。"
    ],
    "ecosystemLabel": "最初のデジタルエコシステム",
    "ecosystemTitle": "必要な資源と、価値あるつながりを。",
    "ecosystemText": "EQUIPMALLは、設備、資材、専門サービスをつなぐデジタルエコシステムです。",
    "ecosystemCta": "EQUIPMALLを見る",
    "vision": "企業の枠を超え、つながりを生む。",
    "visionTitle": "皆さまの挑戦に国境はありません。私たちも同じです。",
    "visionText": "企業、資源、市場を結び、新たな機会を創出します。",
    "groupCta": "HORIZONXPERTについて",
    "cta": "次のビジネス機会をともに。",
    "ctaText": "プロジェクトや提携について、お気軽にご相談ください。",
    "footer": "資源をつなぎ、価値を創る。",
    "rights": "無断転載を禁じます。",
    "contactTitle": "プロジェクトに新たな可能性を。",
    "contactText": "設備、調達、国際貿易、提携に関するご要望をお聞かせください。",
    "subject": "件名",
    "message": "プロジェクト",
    "admin": "管理",
    "notFound": "ページが見つかりません。",
    "back": "ホームに戻る",
    "soon": "準備中",
    "foundation": "プラットフォームの基盤",
    "empty": "このスペースは現在準備中です。",
    "emptyText": "各モジュールは段階的に公開されます。このバージョンはアカウント、取引、本番データには接続されていません。",
    "contactAction": "メッセージを作成",
    "send": "メールアプリを開く",
    "emailHint": "メッセージを入力した状態でメールアプリが開きます。自動送信はされません。",
    "accountTitle": "今後提供予定のビジネススペース",
    "adminTitle": "エコシステムの管理",
    "modules": [
      "企業プロフィール",
      "依頼と調達",
      "供給業者とパートナー",
      "書類とサービス"
    ],
    "adminModules": [
      "ユーザー管理",
      "カタログと供給業者",
      "ビジネス問い合わせ",
      "分析とレポート"
    ],
    "roadmap": "安全なアクセスと業務データは今後の段階で統合されます。"
  },
  "ru": {
    "nav": [
      "О группе",
      "Наши подразделения",
      "Цифровые экосистемы",
      "Решения",
      "Партнёры"
    ],
    "contact": "Обсудим ваш проект",
    "account": "Личный кабинет",
    "eyebrow": "ОДНА ГРУППА. ЕДИНОЕ ВИДЕНИЕ. НОВЫЕ ВОЗМОЖНОСТИ.",
    "hero": [
      "Соединяем ресурсы.",
      "Ускоряем торговлю.",
      "Строим будущее."
    ],
    "intro": "Международная экосистема, объединяющая оборудование, материалы, торговлю и аналитику для развития ваших возможностей.",
    "discover": "Открыть нашу экосистему",
    "explore": "Изучить подразделения",
    "scroll": "ПОЗНАКОМИТЬСЯ С HORIZONXPERT",
    "badge": "Зарегистрирована в Того в 2025 году · этап структурирования",
    "pillars": [
      "6 стратегических направлений",
      "NENYO и EQUIPMALL в стадии подготовки",
      "Поиск инвесторов и партнеров"
    ],
    "divisionLabel": "НАШИ НАПРАВЛЕНИЯ",
    "divisionTitle": "Шесть стратегических направлений. Общая цель.",
    "divisionText": "Взаимодополняющие компетенции создают ценность на каждом этапе развития.",
    "allDivisions": "Все подразделения",
    "learn": "Подробнее",
    "divisionDescriptions": [
      "Подходящее оборудование для важных проектов.",
      "Надёжные материалы по вашим требованиям.",
      "Открываем рынки и создаём возможности.",
      "Превращаем информацию в решения."
    ],
    "ecosystemLabel": "НАША ПЕРВАЯ ЦИФРОВАЯ ЭКОСИСТЕМА",
    "ecosystemTitle": "Нужные ресурсы. Полезные связи.",
    "ecosystemText": "EQUIPMALL объединяет оборудование, материалы и профессиональные услуги в цифровой экосистеме.",
    "ecosystemCta": "Узнать об EQUIPMALL",
    "vision": "БОЛЬШЕ ЧЕМ ГРУППА — МЫ ОБЪЕДИНЯЕМ.",
    "visionTitle": "Ваши амбиции не знают границ. Наши тоже.",
    "visionText": "Мы строим мосты между компаниями, ресурсами и рынками.",
    "groupCta": "Узнать о HORIZONXPERT",
    "cta": "Создадим вашу следующую возможность.",
    "ctaText": "Есть проект, идея партнёрства или видение? Свяжитесь с нами.",
    "footer": "Объединяем ресурсы. Создаём ценность.",
    "rights": "Все права защищены.",
    "contactTitle": "Откройте новые возможности для проекта.",
    "contactText": "Расскажите о потребностях в оборудовании, закупках, международной торговле или партнёрстве.",
    "subject": "Тема",
    "message": "Ваш проект",
    "admin": "Администрирование",
    "notFound": "Страница не найдена.",
    "back": "Вернуться на главную",
    "soon": "В разработке",
    "foundation": "Основа платформы",
    "empty": "Этот раздел находится в разработке.",
    "emptyText": "Модули будут открываться постепенно. Эта версия пока не подключена к учётным записям, транзакциям и производственным данным.",
    "contactAction": "Подготовить сообщение",
    "send": "Открыть почтовое приложение",
    "emailHint": "Почтовое приложение откроется с подготовленным сообщением. Автоматическая отправка не выполняется.",
    "accountTitle": "Ваш будущий рабочий кабинет",
    "adminTitle": "Управление экосистемой",
    "modules": [
      "Профиль компании",
      "Запросы и снабжение",
      "Поставщики и партнёры",
      "Документы и услуги"
    ],
    "adminModules": [
      "Управление пользователями",
      "Каталог и поставщики",
      "Коммерческие запросы",
      "Аналитика и отчёты"
    ],
    "roadmap": "Безопасный доступ и рабочие данные будут интегрированы на следующем этапе."
  },
  "he": {
    "nav": [
      "על החברה",
      "תחומי הפעילות",
      "מערכות דיגיטליות",
      "פתרונות",
      "שותפים"
    ],
    "contact": "בואו נדבר על הפרויקט שלכם",
    "account": "האזור שלי",
    "eyebrow": "ארגון אחד. חזון אחד. אפשרויות חדשות.",
    "hero": [
      "מחברים משאבים.",
      "מאיצים מסחר.",
      "בונים את העתיד."
    ],
    "intro": "מערכת בינלאומית המחברת ציוד, חומרים, מסחר וידע עסקי כדי להרחיב את ההזדמנויות שלכם.",
    "discover": "גלו את המערכת שלנו",
    "explore": "גלו את תחומי הפעילות",
    "scroll": "גלו את HORIZONXPERT",
    "badge": "רשומה בטוגו מאז 2025 · שלב התארגנות והכנה להשקה",
    "pillars": [
      "6 עמודים אסטרטגיים",
      "NENYO ו-EQUIPMALL בשלבי הכנה",
      "גיוס משקיעים ושותפים"
    ],
    "divisionLabel": "תחומי המומחיות שלנו",
    "divisionTitle": "שישה עמודים אסטרטגיים. חזון משותף.",
    "divisionText": "מומחיות משלימה היוצרת ערך בכל שלב בהתפתחות העסק.",
    "allDivisions": "כל תחומי הפעילות",
    "learn": "לפרטים נוספים",
    "divisionDescriptions": [
      "ציוד מתאים לפרויקטים חשובים.",
      "חומרים אמינים בהתאם לצרכים שלכם.",
      "פותחים שווקים ומקרבים הזדמנויות.",
      "הופכים מידע להחלטות מושכלות."
    ],
    "ecosystemLabel": "המערכת הדיגיטלית הראשונה שלנו",
    "ecosystemTitle": "המשאבים הדרושים לכם. הקשרים שעושים את ההבדל.",
    "ecosystemText": "EQUIPMALL מחברת ציוד, חומרים ושירותים מקצועיים במערכת דיגיטלית אחת.",
    "ecosystemCta": "גלו את EQUIPMALL",
    "vision": "יותר מארגון — יוצרים חיבורים.",
    "visionTitle": "לשאיפות שלכם אין גבולות. גם לשלנו לא.",
    "visionText": "אנו בונים גשרים בין עסקים, משאבים ושווקים כדי ליצור הזדמנויות.",
    "groupCta": "הכירו את HORIZONXPERT",
    "cta": "ניצור יחד את ההזדמנות הבאה.",
    "ctaText": "יש לכם פרויקט, שותפות או חזון? נשמח לדבר.",
    "footer": "מחברים משאבים. יוצרים ערך.",
    "rights": "כל הזכויות שמורות.",
    "contactTitle": "תנו לפרויקט שלכם ממד חדש.",
    "contactText": "ספרו לנו על הצרכים שלכם בציוד, רכש, סחר בינלאומי או שותפויות.",
    "subject": "נושא",
    "message": "הפרויקט שלכם",
    "admin": "ניהול",
    "notFound": "העמוד אינו קיים.",
    "back": "חזרה לדף הבית",
    "soon": "בהכנה",
    "foundation": "תשתית הפלטפורמה",
    "empty": "האזור הזה נמצא בתהליך הכנה.",
    "emptyText": "המודולים ייפתחו בהדרגה. גרסה זו עדיין אינה מחוברת לחשבונות, לעסקאות או לנתוני ייצור.",
    "contactAction": "הכנת הודעה",
    "send": "פתיחת יישום הדוא״ל שלי",
    "emailHint": "יישום הדוא״ל ייפתח עם הודעה מוכנה. ההודעה לא תישלח אוטומטית.",
    "accountTitle": "האזור העסקי העתידי שלכם",
    "adminTitle": "ניהול המערכת האקולוגית",
    "modules": [
      "פרופיל החברה",
      "בקשות ורכש",
      "ספקים ושותפים",
      "מסמכים ושירותים"
    ],
    "adminModules": [
      "ניהול משתמשים",
      "קטלוג וספקים",
      "פניות עסקיות",
      "ניתוח ודוחות"
    ],
    "roadmap": "גישה מאובטחת ונתונים עסקיים ישולבו בשלב הבא."
  }
};

export const uiTranslations: Record<LocaleCode,LocaleUI> = {
  "fr": {
    "skipToContent": "Aller au contenu",
    "utilityTagline": "Entreprise immatriculée au Togo (RCCM & NIF) · Écosystème EQUIPMALL opérationnel.",
    "navAria": "Navigation principale",
    "contactUs": "Contactez-nous",
    "globalTrade": "Commerce international",
    "divisionNames": [
      "Équipements",
      "Matériaux",
      "Commerce international",
      "Intelligence & conseil"
    ],
    "divisionSpecifics": [
      [
        "Identifier les équipements adaptés",
        "Mettre en relation acheteurs et fournisseurs",
        "Préparer l’approvisionnement"
      ],
      [
        "Identifier les besoins en matériaux",
        "Rechercher des fournisseurs fiables",
        "Structurer les demandes de sourcing"
      ],
      [
        "Explorer de nouveaux marchés",
        "Développer des relations commerciales",
        "Coordonner les échanges internationaux"
      ],
      [
        "Analyser les marchés et les données",
        "Éclairer les décisions stratégiques",
        "Préparer des outils d’analyse"
      ]
    ],
    "heroAlt": "Port maritime, conteneurs et logistique internationale",
    "equipmentAlt": "Équipements industriels et de chantier",
    "industryTagline": "EQUIPMALL · écosystème numérique en développement.",
    "equipmentTag": "Équipements",
    "materialsTag": "Matériaux",
    "servicesTag": "Services",
    "globalPerspective": "PHASE DE STRUCTURATION",
    "founder": {
      "eyebrow": "LE MOT DU FONDATEUR",
      "title": "Une vision entrepreneuriale, des solutions concrètes.",
      "welcome": "Bienvenue chez HORIZONXPERT.",
      "paragraphs": [
        "J’ai créé HORIZONXPERT avec une conviction : les opportunités se développent lorsque les besoins rencontrent les bonnes compétences, les bons partenaires et des solutions adaptées.",
        "Mon parcours dans le négoce et l’intermédiation d’équipements, engagé depuis 2018, nourrit notre ambition de relier les entreprises, les ressources et les marchés au Togo, en Afrique et à l’international.",
        "À travers les projets en structuration et le développement de l’écosystème numérique EQUIPMALL, nous privilégions la confiance, l’écoute, la qualité de préparation et des relations durables."
      ],
      "closing": "Ensemble, connectons les opportunités et construisons l’avenir.",
      "role": "Fondateur et propriétaire de HORIZONXPERT — Entreprise individuelle",
      "alt": "Portrait de Sefa Kossi Joseph ATTAH, fondateur de HORIZONXPERT"
    },
    "contactNote": "Une conversation. De nouvelles perspectives.",
    "contactFormTitle": "Parlons de votre projet",
    "nameCompany": "Nom et entreprise",
    "emailLabel": "Adresse e-mail",
    "privacyHint": "Les informations transmises servent à traiter votre demande. Ne partagez aucune donnée confidentielle.",
    "sendInquiry": "Envoyer ma demande",
    "sending": "Envoi en cours…",
    "successMessage": "Merci. Votre demande a bien été reçue.",
    "errorMessage": "L’envoi a échoué. Votre message est conservé ; veuillez réessayer.",
    "contactTeam": "Contacter notre équipe",
    "botField": "Ne pas remplir ce champ",
    "pages": {
      "about": {
        "label": "Le groupe HORIZONXPERT",
        "title": "Commerce et services multisectoriels. Une croissance structurée.",
        "text": "HORIZONXPERT est une entreprise de commerce et de services multisectoriels enregistrée au Togo en 2025. Elle prépare le déploiement progressif de ses activités dans le négoce, la distribution, la représentation commerciale, l’approvisionnement et les services professionnels, avec des plateformes numériques et des projets distincts.",
        "items": [
          "Entreprise enregistrée au Togo en 2025",
          "Six pôles stratégiques en structuration",
          "Partenariats et financement à mobiliser"
        ]
      },
      "equipmall": {
        "label": "Écosystème EQUIPMALL",
        "title": "Un écosystème numérique en développement.",
        "text": "EQUIPMALL est un écosystème numérique distinct en développement, conçu pour rapprocher acheteurs, fournisseurs et prestataires autour des équipements, matériaux et services. Il conserve sa propre identité, son administration, son infrastructure et sa gestion financière.",
        "items": [
          "Marketplace professionnelle",
          "Réseau de fournisseurs",
          "Approvisionnement et services"
        ]
      },
      "solutions": {
        "label": "Solutions entreprises",
        "title": "Des capacités multisectorielles en préparation.",
        "text": "Les périmètres de services sont en préparation. Leur ouverture dépendra des études, des ressources disponibles, des partenariats et des validations propres à chaque activité.",
        "items": [
          "Équipements et approvisionnement",
          "Développement commercial international",
          "Intelligence et aide à la décision"
        ]
      },
      "partners": {
        "label": "Partenaires & investisseurs",
        "title": "Préparons ensemble le lancement des projets.",
        "text": "HORIZONXPERT recherche des échanges avec des investisseurs, institutions, partenaires techniques et financiers, fournisseurs et experts afin de préparer le lancement progressif de ses projets.",
        "items": [
          "Devenir partenaire fournisseur",
          "Explorer une alliance stratégique",
          "Échanger sur l’investissement"
        ]
      }
    },
    "metaTitles": {
      "home": "Accueil",
      "about": "Le groupe",
      "divisions": "Nos divisions",
      "equipmall": "EQUIPMALL",
      "solutions": "Solutions entreprises",
      "partners": "Partenaires & investisseurs",
      "contact": "Contact",
      "account": "Mon espace",
      "admin": "Administration"
    },
    "metaDescription": "HORIZONXPERT est une entreprise de commerce et de services multisectoriels enregistrée au Togo en 2025. Elle prépare le déploiement progressif de ses activités et plateformes.",
    "chooseLanguage": "Choisir la langue",
    "toggleMenu": "Ouvrir ou fermer le menu",
    "contactEyebrow": "CONTACT / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — accueil",
    "poweredBy": "PROPULSÉ PAR HORIZONXPERT",
    "contactAddressLabel": "Adresse",
    "contactPhoneLabel": "Téléphone / WhatsApp",
    "contactMapAction": "Voir sur la carte",
    "contactCallAction": "Appeler",
    "contactWhatsappAction": "Écrire sur WhatsApp",
    "contactEmailAction": "Envoyer un e-mail",
    "formPreviewNotice": "Le formulaire sera transmis après publication sur Cloudflare Workers. En prévisualisation locale, utilisez les coordonnées indiquées pour nous joindre."
  },
  "en": {
    "skipToContent": "Skip to content",
    "utilityTagline": "Registered in Togo (RCCM & NIF) · EQUIPMALL ecosystem live.",
    "navAria": "Main navigation",
    "contactUs": "Contact us",
    "globalTrade": "Global trade",
    "divisionNames": [
      "Equipment",
      "Materials",
      "Global trade",
      "Business intelligence"
    ],
    "divisionSpecifics": [
      [
        "Identify suitable equipment",
        "Connect buyers and suppliers",
        "Prepare procurement"
      ],
      [
        "Identify material requirements",
        "Find reliable suppliers",
        "Structure sourcing requests"
      ],
      [
        "Explore new markets",
        "Develop business relationships",
        "Coordinate international trade"
      ],
      [
        "Analyse markets and data",
        "Support strategic decisions",
        "Prepare analytical tools"
      ]
    ],
    "heroAlt": "Maritime port, shipping containers and international logistics",
    "equipmentAlt": "Industrial and construction equipment",
    "industryTagline": "EQUIPMALL · digital ecosystem in development.",
    "equipmentTag": "Equipment",
    "materialsTag": "Materials",
    "servicesTag": "Services",
    "globalPerspective": "STRUCTURING PHASE",
    "founder": {
      "eyebrow": "A WORD FROM THE FOUNDER",
      "title": "An entrepreneurial vision. Practical solutions.",
      "welcome": "Welcome to HORIZONXPERT.",
      "paragraphs": [
        "I founded HORIZONXPERT with a conviction: opportunities grow when needs meet the right expertise, the right partners and relevant solutions.",
        "My experience in equipment trading and brokerage, developed since 2018, informs our ambition to connect businesses, resources and markets in Togo, across Africa and internationally.",
        "Through our projects under development and the EQUIPMALL digital ecosystem, we value trust, attentive listening, disciplined preparation and lasting relationships."
      ],
      "closing": "Together, let us connect opportunities and build the future.",
      "role": "Founder and owner of HORIZONXPERT — Sole proprietorship",
      "alt": "Portrait of Sefa Kossi Joseph ATTAH, founder of HORIZONXPERT"
    },
    "contactNote": "One conversation. New perspectives.",
    "contactFormTitle": "Tell us about your project",
    "nameCompany": "Name and company",
    "emailLabel": "Email address",
    "privacyHint": "Your information is used to respond to your enquiry. Please do not share confidential data.",
    "sendInquiry": "Send my enquiry",
    "sending": "Sending…",
    "successMessage": "Thank you. Your enquiry has been received.",
    "errorMessage": "Submission failed. Your message is preserved; please try again.",
    "contactTeam": "Contact our team",
    "botField": "Do not fill in this field",
    "pages": {
      "about": {
        "label": "The HORIZONXPERT group",
        "title": "Multisector commerce and services. Structured growth.",
        "text": "HORIZONXPERT is a multisector commerce and services business registered in Togo in 2025. It is preparing a phased rollout of trading, distribution, commercial representation, procurement and professional services, alongside distinct digital platforms and projects.",
        "items": [
          "Registered in Togo in 2025",
          "Six strategic poles under development",
          "Partnerships and funding to mobilize"
        ]
      },
      "equipmall": {
        "label": "EQUIPMALL ecosystem",
        "title": "A digital ecosystem under development.",
        "text": "EQUIPMALL is a separate digital ecosystem under development, designed to connect buyers, suppliers and service providers around equipment, materials and services. It retains its own identity, administration, infrastructure and financial management.",
        "items": [
          "Professional marketplace",
          "Supplier network",
          "Procurement and services"
        ]
      },
      "solutions": {
        "label": "Business solutions",
        "title": "Multisector capabilities under preparation.",
        "text": "Service scopes are being prepared. Their release will depend on studies, available resources, partnerships and the approvals required for each activity.",
        "items": [
          "Equipment and procurement",
          "International business development",
          "Intelligence and decision support"
        ]
      },
      "partners": {
        "label": "Partners & investors",
        "title": "Prepare the launch of our projects together.",
        "text": "HORIZONXPERT is seeking discussions with investors, institutions, technical and financial partners, suppliers and experts to prepare the phased launch of its projects.",
        "items": [
          "Become a supplier partner",
          "Explore a strategic alliance",
          "Discuss investment opportunities"
        ]
      }
    },
    "metaTitles": {
      "home": "Home",
      "about": "The group",
      "divisions": "Our divisions",
      "equipmall": "EQUIPMALL",
      "solutions": "Business solutions",
      "partners": "Partners & investors",
      "contact": "Contact",
      "account": "My workspace",
      "admin": "Administration"
    },
    "metaDescription": "HORIZONXPERT is a multisector commerce and services business registered in Togo in 2025, preparing a phased rollout of its activities and digital platforms.",
    "chooseLanguage": "Choose language",
    "toggleMenu": "Open or close menu",
    "contactEyebrow": "CONTACT / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — home",
    "poweredBy": "POWERED BY HORIZONXPERT",
    "contactAddressLabel": "Office address",
    "contactPhoneLabel": "Phone / WhatsApp",
    "contactMapAction": "View on map",
    "contactCallAction": "Call",
    "contactWhatsappAction": "Message on WhatsApp",
    "contactEmailAction": "Send an email",
    "formPreviewNotice": "The form will be submitted after deployment to Cloudflare Workers. In local preview, please use the contact details shown to reach us."
  },
  "es": {
    "skipToContent": "Saltar al contenido",
    "utilityTagline": "Una visión internacional. Conexiones duraderas.",
    "navAria": "Navegación principal",
    "contactUs": "Contáctenos",
    "globalTrade": "Comercio internacional",
    "divisionNames": [
      "Equipos",
      "Materiales",
      "Comercio internacional",
      "Inteligencia empresarial"
    ],
    "divisionSpecifics": [
      [
        "Identificar los equipos adecuados",
        "Conectar compradores y proveedores",
        "Preparar el abastecimiento"
      ],
      [
        "Identificar las necesidades de materiales",
        "Encontrar proveedores fiables",
        "Estructurar solicitudes de aprovisionamiento"
      ],
      [
        "Explorar nuevos mercados",
        "Desarrollar relaciones comerciales",
        "Coordinar intercambios internacionales"
      ],
      [
        "Analizar mercados y datos",
        "Apoyar decisiones estratégicas",
        "Preparar herramientas de análisis"
      ]
    ],
    "heroAlt": "Terminal portuaria y contenedores de comercio internacional",
    "equipmentAlt": "Equipos industriales y de construcción",
    "industryTagline": "Una industria mejor conectada.",
    "equipmentTag": "Equipos",
    "materialsTag": "Materiales",
    "servicesTag": "Servicios",
    "globalPerspective": "PERSPECTIVA GLOBAL",
    "founder": {
      "eyebrow": "MENSAJE DEL FUNDADOR",
      "title": "Visión empresarial. Soluciones concretas.",
      "welcome": "Bienvenidos a HORIZONXPERT.",
      "paragraphs": [
        "Creé HORIZONXPERT con una convicción: las oportunidades crecen cuando las necesidades se encuentran con las competencias adecuadas, los socios correctos y soluciones pertinentes.",
        "Mi trayectoria en el comercio y la intermediación de equipos, iniciada en 2018, impulsa nuestra ambición de conectar empresas, recursos y mercados en Togo, África y el ámbito internacional.",
        "A través de nuestras actividades multisectoriales y del desarrollo del ecosistema digital EQUIPMALL, damos prioridad a la confianza, la escucha, la calidad de ejecución y las relaciones duraderas."
      ],
      "closing": "Juntos, conectemos oportunidades y construyamos el futuro.",
      "role": "Fundador y propietario de HORIZONXPERT — Empresa individual",
      "alt": "Retrato de Sefa Kossi Joseph ATTAH, fundador de HORIZONXPERT"
    },
    "contactNote": "Una conversación. Nuevas perspectivas.",
    "contactFormTitle": "Hablemos de su proyecto",
    "nameCompany": "Nombre y empresa",
    "emailLabel": "Correo electrónico",
    "privacyHint": "Utilizamos la información para responder a su consulta. No comparta datos confidenciales.",
    "sendInquiry": "Enviar mi solicitud",
    "sending": "Enviando…",
    "successMessage": "Gracias. Hemos recibido su solicitud.",
    "errorMessage": "No se pudo enviar el formulario. Su mensaje se conserva; inténtelo de nuevo.",
    "contactTeam": "Contactar con nuestro equipo",
    "botField": "No rellene este campo",
    "pages": {
      "about": {
        "label": "El grupo HORIZONXPERT",
        "title": "Una visión global. Una ambición compartida.",
        "text": "HORIZONXPERT conecta recursos, empresas y mercados. Nuestra misión es estructurar un ecosistema internacional donde las competencias se complementen y las oportunidades se conviertan en realidad.",
        "items": [
          "Conectar recursos",
          "Acompañar a las empresas",
          "Construir a largo plazo"
        ]
      },
      "equipmall": {
        "label": "Ecosistema EQUIPMALL",
        "title": "Un punto de conexión para profesionales.",
        "text": "Primer ecosistema digital de HORIZONXPERT, EQUIPMALL está diseñado para acercar a compradores, proveedores y prestadores de servicios en torno a equipos, materiales y servicios profesionales.",
        "items": [
          "Marketplace profesional",
          "Red de proveedores",
          "Abastecimiento y servicios"
        ]
      },
      "solutions": {
        "label": "Soluciones empresariales",
        "title": "Las conexiones adecuadas para sus retos empresariales.",
        "text": "Desde la identificación de equipos hasta la coordinación del abastecimiento, reunimos las competencias necesarias para estructurar su proyecto.",
        "items": [
          "Equipos y abastecimiento",
          "Desarrollo comercial internacional",
          "Inteligencia y apoyo a la toma de decisiones"
        ]
      },
      "partners": {
        "label": "Socios e inversores",
        "title": "Construyamos un ecosistema que vaya más allá.",
        "text": "Queremos reunir a proveedores, actores industriales, socios estratégicos e inversores en torno a una visión común del desarrollo internacional.",
        "items": [
          "Convertirse en proveedor asociado",
          "Explorar una alianza estratégica",
          "Conversar sobre inversión"
        ]
      }
    },
    "metaTitles": {
      "home": "Inicio",
      "about": "El grupo",
      "divisions": "Nuestras divisiones",
      "equipmall": "EQUIPMALL",
      "solutions": "Soluciones empresariales",
      "partners": "Socios e inversores",
      "contact": "Contacto",
      "account": "Mi espacio",
      "admin": "Administración"
    },
    "metaDescription": "HORIZONXPERT conecta equipos, materiales, comercio internacional e inteligencia empresarial al servicio de empresas y proyectos.",
    "chooseLanguage": "Elegir idioma",
    "toggleMenu": "Abrir o cerrar el menú",
    "contactEyebrow": "CONTACTO / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — inicio",
    "poweredBy": "IMPULSADO POR HORIZONXPERT",
    "contactAddressLabel": "Dirección",
    "contactPhoneLabel": "Teléfono / WhatsApp",
    "contactMapAction": "Ver en el mapa",
    "contactCallAction": "Llamar",
    "contactWhatsappAction": "Escribir por WhatsApp",
    "contactEmailAction": "Enviar un correo",
    "formPreviewNotice": "El formulario se enviará después de publicar el sitio en Cloudflare Workers. Durante la vista previa local, utilice los datos de contacto indicados."
  },
  "pt": {
    "skipToContent": "Ir para o conteúdo",
    "utilityTagline": "Uma visão internacional. Conexões duradouras.",
    "navAria": "Navegação principal",
    "contactUs": "Fale conosco",
    "globalTrade": "Comércio internacional",
    "divisionNames": [
      "Equipamentos",
      "Materiais",
      "Comércio internacional",
      "Inteligência empresarial"
    ],
    "divisionSpecifics": [
      [
        "Identificar os equipamentos adequados",
        "Conectar compradores e fornecedores",
        "Preparar o abastecimento"
      ],
      [
        "Identificar as necessidades de materiais",
        "Encontrar fornecedores confiáveis",
        "Estruturar solicitações de sourcing"
      ],
      [
        "Explorar novos mercados",
        "Desenvolver relações comerciais",
        "Coordenar trocas internacionais"
      ],
      [
        "Analisar mercados e dados",
        "Apoiar decisões estratégicas",
        "Preparar ferramentas analíticas"
      ]
    ],
    "heroAlt": "Terminal portuário e contêineres de comércio internacional",
    "equipmentAlt": "Equipamentos industriais e de construção",
    "industryTagline": "Indústria, melhor conectada.",
    "equipmentTag": "Equipamentos",
    "materialsTag": "Materiais",
    "servicesTag": "Serviços",
    "globalPerspective": "PERSPECTIVA GLOBAL",
    "founder": {
      "eyebrow": "MENSAGEM DO FUNDADOR",
      "title": "Visão empreendedora. Soluções concretas.",
      "welcome": "Boas-vindas à HORIZONXPERT.",
      "paragraphs": [
        "Criei a HORIZONXPERT com uma convicção: as oportunidades crescem quando as necessidades encontram as competências certas, os parceiros adequados e soluções pertinentes.",
        "Minha experiência no comércio e na intermediação de equipamentos, desenvolvida desde 2018, orienta nossa ambição de conectar empresas, recursos e mercados no Togo, na África e internacionalmente.",
        "Por meio das nossas atividades multissetoriais e do desenvolvimento do ecossistema digital EQUIPMALL, valorizamos a confiança, a escuta, a qualidade da execução e relações duradouras."
      ],
      "closing": "Juntos, vamos conectar oportunidades e construir o futuro.",
      "role": "Fundador e proprietário da HORIZONXPERT — Empresário em nome individual",
      "alt": "Retrato de Sefa Kossi Joseph ATTAH, fundador da HORIZONXPERT"
    },
    "contactNote": "Uma conversa. Novas perspectivas.",
    "contactFormTitle": "Vamos falar do seu projeto",
    "nameCompany": "Nome e empresa",
    "emailLabel": "Endereço de e-mail",
    "privacyHint": "As informações são utilizadas para responder à sua solicitação. Não partilhe dados confidenciais.",
    "sendInquiry": "Enviar minha solicitação",
    "sending": "A enviar…",
    "successMessage": "Obrigado. A sua solicitação foi recebida.",
    "errorMessage": "O envio falhou. A sua mensagem foi preservada; tente novamente.",
    "contactTeam": "Falar com a nossa equipa",
    "botField": "Não preencha este campo",
    "pages": {
      "about": {
        "label": "O grupo HORIZONXPERT",
        "title": "Uma visão abrangente. Uma ambição partilhada.",
        "text": "A HORIZONXPERT conecta recursos, empresas e mercados. A nossa missão é estruturar um ecossistema internacional no qual as competências se complementam e as oportunidades se concretizam.",
        "items": [
          "Conectar recursos",
          "Apoiar empresas",
          "Construir a longo prazo"
        ]
      },
      "equipmall": {
        "label": "Ecossistema EQUIPMALL",
        "title": "Um ponto de conexão para profissionais.",
        "text": "Primeiro ecossistema digital da HORIZONXPERT, o EQUIPMALL foi concebido para aproximar compradores, fornecedores e prestadores de serviços nas áreas de equipamentos, materiais e serviços profissionais.",
        "items": [
          "Marketplace profissional",
          "Rede de fornecedores",
          "Abastecimento e serviços"
        ]
      },
      "solutions": {
        "label": "Soluções empresariais",
        "title": "As conexões certas para os desafios do seu negócio.",
        "text": "Da identificação de equipamentos à coordenação do abastecimento, reunimos as competências necessárias para estruturar o seu projeto.",
        "items": [
          "Equipamentos e abastecimento",
          "Desenvolvimento comercial internacional",
          "Inteligência e apoio à decisão"
        ]
      },
      "partners": {
        "label": "Parceiros e investidores",
        "title": "Vamos construir um ecossistema que vá mais longe.",
        "text": "Queremos reunir fornecedores, agentes industriais, parceiros estratégicos e investidores em torno de uma visão comum de desenvolvimento internacional.",
        "items": [
          "Tornar-se parceiro fornecedor",
          "Explorar uma aliança estratégica",
          "Conversar sobre investimento"
        ]
      }
    },
    "metaTitles": {
      "home": "Início",
      "about": "O grupo",
      "divisions": "Nossas divisões",
      "equipmall": "EQUIPMALL",
      "solutions": "Soluções empresariais",
      "partners": "Parceiros e investidores",
      "contact": "Contato",
      "account": "Minha área",
      "admin": "Administração"
    },
    "metaDescription": "A HORIZONXPERT conecta equipamentos, materiais, comércio internacional e inteligência empresarial para apoiar empresas e projetos.",
    "chooseLanguage": "Escolher idioma",
    "toggleMenu": "Abrir ou fechar o menu",
    "contactEyebrow": "CONTATO / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — início",
    "poweredBy": "DESENVOLVIDO PELA HORIZONXPERT",
    "contactAddressLabel": "Endereço",
    "contactPhoneLabel": "Telefone / WhatsApp",
    "contactMapAction": "Ver no mapa",
    "contactCallAction": "Ligar",
    "contactWhatsappAction": "Enviar mensagem pelo WhatsApp",
    "contactEmailAction": "Enviar e-mail",
    "formPreviewNotice": "O formulário será enviado após a publicação no Cloudflare Workers. Na pré-visualização local, utilize os contactos apresentados."
  },
  "hi": {
    "skipToContent": "मुख्य सामग्री पर जाएँ",
    "utilityTagline": "अंतरराष्ट्रीय दृष्टि। स्थायी संबंध।",
    "navAria": "मुख्य नेविगेशन",
    "contactUs": "संपर्क करें",
    "globalTrade": "वैश्विक व्यापार",
    "divisionNames": [
      "उपकरण",
      "सामग्री",
      "वैश्विक व्यापार",
      "व्यावसायिक विश्लेषण"
    ],
    "divisionSpecifics": [
      [
        "उपयुक्त उपकरणों की पहचान",
        "खरीदारों और आपूर्तिकर्ताओं को जोड़ना",
        "खरीद की तैयारी"
      ],
      [
        "सामग्री की आवश्यकताओं की पहचान",
        "विश्वसनीय आपूर्तिकर्ता खोजना",
        "सोर्सिंग अनुरोध व्यवस्थित करना"
      ],
      [
        "नए बाजारों की खोज",
        "व्यावसायिक संबंध विकसित करना",
        "अंतरराष्ट्रीय व्यापार का समन्वय"
      ],
      [
        "बाजार और डेटा का विश्लेषण",
        "रणनीतिक निर्णयों में सहायता",
        "विश्लेषणात्मक उपकरण तैयार करना"
      ]
    ],
    "heroAlt": "अंतरराष्ट्रीय व्यापार का बंदरगाह और कंटेनर टर्मिनल",
    "equipmentAlt": "औद्योगिक और निर्माण उपकरण",
    "industryTagline": "उद्योग को बेहतर ढंग से जोड़ना।",
    "equipmentTag": "उपकरण",
    "materialsTag": "सामग्री",
    "servicesTag": "सेवाएँ",
    "globalPerspective": "वैश्विक दृष्टिकोण",
    "founder": {
      "eyebrow": "संस्थापक का संदेश",
      "title": "उद्यमशील दृष्टि। व्यावहारिक समाधान।",
      "welcome": "HORIZONXPERT में आपका स्वागत है।",
      "paragraphs": [
        "मैंने HORIZONXPERT की स्थापना इस विश्वास के साथ की कि अवसर तब बढ़ते हैं जब आवश्यकताएँ सही विशेषज्ञता, उपयुक्त साझेदारों और व्यावहारिक समाधानों से मिलती हैं।",
        "2018 से उपकरणों के व्यापार और मध्यस्थता में मेरा अनुभव टोगो, अफ्रीका और अंतरराष्ट्रीय बाजारों में कंपनियों, संसाधनों और अवसरों को जोड़ने की हमारी महत्वाकांक्षा को दिशा देता है।",
        "हमारे बहु-क्षेत्रीय कार्यों और EQUIPMALL डिजिटल पारिस्थितिकी तंत्र के विकास में हम विश्वास, ध्यानपूर्वक सुनने, गुणवत्तापूर्ण कार्यान्वयन और दीर्घकालिक संबंधों को प्राथमिकता देते हैं।"
      ],
      "closing": "आइए, अवसरों को जोड़ें और मिलकर भविष्य का निर्माण करें।",
      "role": "HORIZONXPERT के संस्थापक और मालिक — एकल स्वामित्व व्यवसाय",
      "alt": "HORIZONXPERT के संस्थापक Sefa Kossi Joseph ATTAH का चित्र"
    },
    "contactNote": "एक बातचीत। नए दृष्टिकोण।",
    "contactFormTitle": "अपने प्रोजेक्ट के बारे में बताएं",
    "nameCompany": "नाम और कंपनी",
    "emailLabel": "ईमेल पता",
    "privacyHint": "आपकी जानकारी का उपयोग केवल आपकी पूछताछ का उत्तर देने के लिए किया जाएगा। गोपनीय जानकारी साझा न करें।",
    "sendInquiry": "पूछताछ भेजें",
    "sending": "भेजा जा रहा है…",
    "successMessage": "धन्यवाद। आपकी पूछताछ प्राप्त हो गई है।",
    "errorMessage": "भेजना विफल रहा। आपका संदेश सुरक्षित है; कृपया पुनः प्रयास करें।",
    "contactTeam": "हमारी टीम से संपर्क करें",
    "botField": "इस फ़ील्ड को न भरें",
    "pages": {
      "about": {
        "label": "HORIZONXPERT समूह",
        "title": "व्यापक दृष्टि। साझा महत्वाकांक्षा।",
        "text": "HORIZONXPERT संसाधनों, व्यवसायों और बाजारों को जोड़ता है। हमारा उद्देश्य ऐसा अंतरराष्ट्रीय पारिस्थितिकी तंत्र बनाना है जहाँ विशेषज्ञताएँ एक-दूसरे को मजबूत करें और अवसर साकार हों।",
        "items": [
          "संसाधनों को जोड़ना",
          "व्यवसायों को सहयोग देना",
          "दीर्घकालिक निर्माण"
        ]
      },
      "equipmall": {
        "label": "EQUIPMALL पारिस्थितिकी तंत्र",
        "title": "पेशेवरों के लिए एक संपर्क मंच।",
        "text": "HORIZONXPERT का पहला डिजिटल पारिस्थितिकी तंत्र EQUIPMALL, उपकरणों, सामग्रियों और पेशेवर सेवाओं के क्षेत्र में खरीदारों, आपूर्तिकर्ताओं और सेवा प्रदाताओं को जोड़ने के लिए बनाया गया है।",
        "items": [
          "पेशेवर मार्केटप्लेस",
          "आपूर्तिकर्ता नेटवर्क",
          "खरीद और सेवाएँ"
        ]
      },
      "solutions": {
        "label": "व्यावसायिक समाधान",
        "title": "आपकी व्यावसायिक चुनौतियों के लिए सही संपर्क।",
        "text": "उपकरण की पहचान से लेकर खरीद समन्वय तक, हम आपके प्रोजेक्ट को व्यवस्थित करने के लिए आवश्यक विशेषज्ञताओं को जोड़ते हैं।",
        "items": [
          "उपकरण और खरीद",
          "अंतरराष्ट्रीय व्यवसाय विकास",
          "व्यावसायिक विश्लेषण और निर्णय सहायता"
        ]
      },
      "partners": {
        "label": "साझेदार और निवेशक",
        "title": "आइए, एक व्यापक पारिस्थितिकी तंत्र बनाएं।",
        "text": "हम अंतरराष्ट्रीय विकास की साझा दृष्टि के साथ आपूर्तिकर्ताओं, औद्योगिक संस्थाओं, रणनीतिक साझेदारों और निवेशकों को एक साथ लाना चाहते हैं।",
        "items": [
          "आपूर्तिकर्ता साझेदार बनें",
          "रणनीतिक गठबंधन तलाशें",
          "निवेश पर चर्चा करें"
        ]
      }
    },
    "metaTitles": {
      "home": "मुखपृष्ठ",
      "about": "समूह",
      "divisions": "हमारे विभाग",
      "equipmall": "EQUIPMALL",
      "solutions": "व्यावसायिक समाधान",
      "partners": "साझेदार और निवेशक",
      "contact": "संपर्क",
      "account": "मेरा खाता",
      "admin": "प्रशासन"
    },
    "metaDescription": "HORIZONXPERT उपकरण, सामग्री, अंतरराष्ट्रीय व्यापार और व्यावसायिक विश्लेषण को जोड़कर कंपनियों और परियोजनाओं को सहयोग देता है।",
    "chooseLanguage": "भाषा चुनें",
    "toggleMenu": "मेनू खोलें या बंद करें",
    "contactEyebrow": "संपर्क / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — मुखपृष्ठ",
    "poweredBy": "HORIZONXPERT द्वारा समर्थित",
    "contactAddressLabel": "कार्यालय का पता",
    "contactPhoneLabel": "फ़ोन / WhatsApp",
    "contactMapAction": "मानचित्र पर देखें",
    "contactCallAction": "कॉल करें",
    "contactWhatsappAction": "WhatsApp पर संदेश भेजें",
    "contactEmailAction": "ईमेल भेजें",
    "formPreviewNotice": "Cloudflare Workers पर वेबसाइट प्रकाशित होने के बाद फ़ॉर्म भेजा जा सकेगा। स्थानीय पूर्वावलोकन में दिए गए संपर्क विवरण का उपयोग करें।"
  },
  "ar": {
    "skipToContent": "انتقل إلى المحتوى",
    "utilityTagline": "رؤية دولية. روابط مستدامة.",
    "navAria": "التنقل الرئيسي",
    "contactUs": "اتصل بنا",
    "globalTrade": "التجارة الدولية",
    "divisionNames": [
      "المعدات",
      "المواد",
      "التجارة الدولية",
      "ذكاء الأعمال"
    ],
    "divisionSpecifics": [
      [
        "تحديد المعدات المناسبة",
        "ربط المشترين بالموردين",
        "إعداد عمليات التوريد"
      ],
      [
        "تحديد احتياجات المواد",
        "البحث عن موردين موثوقين",
        "تنظيم طلبات التوريد"
      ],
      [
        "استكشاف أسواق جديدة",
        "تطوير العلاقات التجارية",
        "تنسيق التجارة الدولية"
      ],
      [
        "تحليل الأسواق والبيانات",
        "دعم القرارات الاستراتيجية",
        "إعداد أدوات التحليل"
      ]
    ],
    "heroAlt": "ميناء للحاويات ومحطة للتجارة الدولية",
    "equipmentAlt": "معدات صناعية ومعدات مواقع البناء",
    "industryTagline": "صناعة أكثر ترابطًا.",
    "equipmentTag": "المعدات",
    "materialsTag": "المواد",
    "servicesTag": "الخدمات",
    "globalPerspective": "رؤية عالمية",
    "founder": {
      "eyebrow": "كلمة المؤسس",
      "title": "رؤية ريادية وحلول عملية.",
      "welcome": "مرحبًا بكم في HORIZONXPERT.",
      "paragraphs": [
        "أسست HORIZONXPERT انطلاقًا من قناعة بأن الفرص تنمو عندما تلتقي الاحتياجات بالخبرات المناسبة والشركاء الملائمين والحلول العملية.",
        "تسهم خبرتي في تجارة المعدات والوساطة فيها منذ عام 2018 في توجيه طموحنا لربط الشركات والموارد والأسواق في توغو وأفريقيا وعلى المستوى الدولي.",
        "من خلال أنشطتنا متعددة القطاعات وتطوير المنظومة الرقمية EQUIPMALL، نولي الثقة وحسن الاستماع وجودة التنفيذ والعلاقات المستدامة أهمية أساسية."
      ],
      "closing": "معًا، نربط الفرص ونبني المستقبل.",
      "role": "مؤسس ومالك HORIZONXPERT — مؤسسة فردية",
      "alt": "صورة Sefa Kossi Joseph ATTAH مؤسس HORIZONXPERT"
    },
    "contactNote": "حوار واحد. آفاق جديدة.",
    "contactFormTitle": "أخبرنا عن مشروعك",
    "nameCompany": "الاسم والشركة",
    "emailLabel": "البريد الإلكتروني",
    "privacyHint": "نستخدم المعلومات للرد على طلبك. يُرجى عدم مشاركة أي بيانات سرية.",
    "sendInquiry": "إرسال الطلب",
    "sending": "جارٍ الإرسال…",
    "successMessage": "شكرًا لكم. لقد استلمنا طلبكم.",
    "errorMessage": "تعذّر الإرسال. تم الاحتفاظ برسالتك؛ يُرجى المحاولة مرة أخرى.",
    "contactTeam": "تواصل مع فريقنا",
    "botField": "لا تملأ هذا الحقل",
    "pages": {
      "about": {
        "label": "مجموعة HORIZONXPERT",
        "title": "رؤية شاملة وطموح مشترك.",
        "text": "تربط HORIZONXPERT الموارد والشركات والأسواق. ونسعى إلى بناء منظومة دولية تتكامل فيها الخبرات وتتحول فيها الفرص إلى نتائج ملموسة.",
        "items": [
          "ربط الموارد",
          "دعم الشركات",
          "البناء على المدى الطويل"
        ]
      },
      "equipmall": {
        "label": "منظومة EQUIPMALL",
        "title": "منصة تواصل للمهنيين.",
        "text": "تُعد EQUIPMALL أول منظومة رقمية لدى HORIZONXPERT، وقد صُممت لتقريب المشترين والموردين ومقدمي الخدمات في مجالات المعدات والمواد والخدمات المهنية.",
        "items": [
          "سوق مهني رقمي",
          "شبكة الموردين",
          "التوريد والخدمات"
        ]
      },
      "solutions": {
        "label": "حلول الأعمال",
        "title": "روابط مناسبة لتحديات أعمالكم.",
        "text": "من تحديد المعدات المناسبة إلى تنسيق التوريد، نجمع الخبرات اللازمة لتنظيم مشروعكم.",
        "items": [
          "المعدات والتوريد",
          "تطوير الأعمال الدولية",
          "ذكاء الأعمال ودعم القرار"
        ]
      },
      "partners": {
        "label": "الشركاء والمستثمرون",
        "title": "لنبنِ منظومة تتجاوز حدودنا.",
        "text": "نسعى إلى جمع الموردين والجهات الصناعية والشركاء الاستراتيجيين والمستثمرين حول رؤية مشتركة للتنمية الدولية.",
        "items": [
          "كن شريكًا من الموردين",
          "استكشف تحالفًا استراتيجيًا",
          "ناقش فرص الاستثمار"
        ]
      }
    },
    "metaTitles": {
      "home": "الرئيسية",
      "about": "المجموعة",
      "divisions": "قطاعاتنا",
      "equipmall": "EQUIPMALL",
      "solutions": "حلول الأعمال",
      "partners": "الشركاء والمستثمرون",
      "contact": "اتصل بنا",
      "account": "مساحتي",
      "admin": "الإدارة"
    },
    "metaDescription": "تربط HORIZONXPERT المعدات والمواد والتجارة الدولية وذكاء الأعمال لدعم الشركات والمشاريع.",
    "chooseLanguage": "اختر اللغة",
    "toggleMenu": "فتح القائمة أو إغلاقها",
    "contactEyebrow": "اتصال / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — الصفحة الرئيسية",
    "poweredBy": "بدعم من HORIZONXPERT",
    "contactAddressLabel": "عنوان المكتب",
    "contactPhoneLabel": "الهاتف / واتساب",
    "contactMapAction": "عرض على الخريطة",
    "contactCallAction": "اتصال",
    "contactWhatsappAction": "راسلنا عبر واتساب",
    "contactEmailAction": "إرسال بريد إلكتروني",
    "formPreviewNotice": "سيتم إرسال النموذج بعد نشر الموقع على Cloudflare Workers. في المعاينة المحلية، يُرجى استخدام بيانات الاتصال المعروضة."
  },
  "ja": {
    "skipToContent": "本文へ移動",
    "utilityTagline": "国際的な視野。持続するつながり。",
    "navAria": "メインナビゲーション",
    "contactUs": "お問い合わせ",
    "globalTrade": "国際貿易",
    "divisionNames": [
      "設備",
      "資材",
      "国際貿易",
      "ビジネスインテリジェンス"
    ],
    "divisionSpecifics": [
      [
        "適切な設備を特定する",
        "買い手と供給業者をつなぐ",
        "調達を準備する"
      ],
      [
        "資材のニーズを特定する",
        "信頼できる供給業者を探す",
        "調達依頼を整理する"
      ],
      [
        "新しい市場を開拓する",
        "ビジネス関係を構築する",
        "国際取引を調整する"
      ],
      [
        "市場とデータを分析する",
        "戦略的な意思決定を支援する",
        "分析ツールを準備する"
      ]
    ],
    "heroAlt": "国際貿易のコンテナ港とターミナル",
    "equipmentAlt": "産業用および建設用設備",
    "industryTagline": "産業を、よりつながる形へ。",
    "equipmentTag": "設備",
    "materialsTag": "資材",
    "servicesTag": "サービス",
    "globalPerspective": "グローバルな視点",
    "founder": {
      "eyebrow": "創業者からのメッセージ",
      "title": "起業家としてのビジョン。実践的なソリューション。",
      "welcome": "HORIZONXPERTへようこそ。",
      "paragraphs": [
        "HORIZONXPERTを設立したのは、ニーズが適切な専門知識、パートナー、実用的なソリューションと結びつくとき、機会は大きく広がるという信念からです。",
        "2018年から取り組んできた設備取引および仲介の経験を生かし、トーゴ、アフリカ、そして国際市場で企業、資源、機会をつなぐことを目指しています。",
        "多分野にわたる事業とEQUIPMALLデジタルエコシステムの開発を通じて、信頼、傾聴、確かな実行力、長期的な関係を大切にしています。"
      ],
      "closing": "ともに機会をつなぎ、未来を築いていきましょう。",
      "role": "HORIZONXPERT 創業者・所有者 — 個人事業主",
      "alt": "HORIZONXPERT創業者 Sefa Kossi Joseph ATTAHのポートレート"
    },
    "contactNote": "対話から、新しい可能性へ。",
    "contactFormTitle": "プロジェクトについてお聞かせください",
    "nameCompany": "氏名・会社名",
    "emailLabel": "メールアドレス",
    "privacyHint": "ご提供いただいた情報はお問い合わせへの回答に使用します。機密情報は入力しないでください。",
    "sendInquiry": "問い合わせを送信",
    "sending": "送信中…",
    "successMessage": "ありがとうございます。お問い合わせを受け付けました。",
    "errorMessage": "送信できませんでした。入力内容は保持されています。もう一度お試しください。",
    "contactTeam": "チームに問い合わせる",
    "botField": "この欄には入力しないでください",
    "pages": {
      "about": {
        "label": "HORIZONXPERTグループ",
        "title": "広い視野。共有するビジョン。",
        "text": "HORIZONXPERTは資源、企業、市場をつなぎます。専門性が互いに補完し合い、機会が具体化する国際的なエコシステムの構築を目指しています。",
        "items": [
          "資源をつなぐ",
          "企業を支援する",
          "長期的な発展を築く"
        ]
      },
      "equipmall": {
        "label": "EQUIPMALLエコシステム",
        "title": "ビジネスプロフェッショナルのための接点。",
        "text": "HORIZONXPERT初のデジタルエコシステムであるEQUIPMALLは、設備、資材、専門サービスの分野で買い手、供給業者、サービス提供者をつなぐために設計されています。",
        "items": [
          "プロフェッショナル向けマーケットプレイス",
          "供給業者ネットワーク",
          "調達とサービス"
        ]
      },
      "solutions": {
        "label": "法人向けソリューション",
        "title": "ビジネス課題を解決するつながり。",
        "text": "設備の選定から調達の調整まで、プロジェクトを形にするために必要な専門性を結びつけます。",
        "items": [
          "設備と調達",
          "国際事業開発",
          "ビジネスインテリジェンスと意思決定支援"
        ]
      },
      "partners": {
        "label": "パートナー・投資家",
        "title": "より大きなエコシステムを共に築く。",
        "text": "国際的な発展という共通のビジョンのもと、供給業者、産業界、戦略的パートナー、投資家を結びつけたいと考えています。",
        "items": [
          "供給パートナーになる",
          "戦略的提携を検討する",
          "投資について相談する"
        ]
      }
    },
    "metaTitles": {
      "home": "ホーム",
      "about": "グループ",
      "divisions": "事業部門",
      "equipmall": "EQUIPMALL",
      "solutions": "法人向けソリューション",
      "partners": "パートナー・投資家",
      "contact": "お問い合わせ",
      "account": "マイページ",
      "admin": "管理"
    },
    "metaDescription": "HORIZONXPERTは設備、資材、国際貿易、ビジネスインテリジェンスを結び、企業とプロジェクトを支援します。",
    "chooseLanguage": "言語を選択",
    "toggleMenu": "メニューを開く／閉じる",
    "contactEyebrow": "お問い合わせ / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — ホーム",
    "poweredBy": "HORIZONXPERT 提供",
    "contactAddressLabel": "所在地",
    "contactPhoneLabel": "電話 / WhatsApp",
    "contactMapAction": "地図で見る",
    "contactCallAction": "電話する",
    "contactWhatsappAction": "WhatsAppで連絡",
    "contactEmailAction": "メールを送信",
    "formPreviewNotice": "フォームはCloudflare Workersへの公開後に送信できます。ローカルプレビューでは、表示されている連絡先をご利用ください。"
  },
  "ru": {
    "skipToContent": "Перейти к содержанию",
    "utilityTagline": "Международный взгляд. Долгосрочные связи.",
    "navAria": "Основная навигация",
    "contactUs": "Связаться с нами",
    "globalTrade": "Международная торговля",
    "divisionNames": [
      "Оборудование",
      "Материалы",
      "Международная торговля",
      "Бизнес-аналитика"
    ],
    "divisionSpecifics": [
      [
        "Подобрать подходящее оборудование",
        "Связать покупателей и поставщиков",
        "Подготовить закупку"
      ],
      [
        "Определить потребности в материалах",
        "Найти надёжных поставщиков",
        "Структурировать запросы на снабжение"
      ],
      [
        "Изучать новые рынки",
        "Развивать деловые отношения",
        "Координировать международную торговлю"
      ],
      [
        "Анализировать рынки и данные",
        "Поддерживать стратегические решения",
        "Готовить аналитические инструменты"
      ]
    ],
    "heroAlt": "Портовый терминал и контейнеры международной торговли",
    "equipmentAlt": "Промышленное и строительное оборудование",
    "industryTagline": "Промышленность, объединённая связями.",
    "equipmentTag": "Оборудование",
    "materialsTag": "Материалы",
    "servicesTag": "Услуги",
    "globalPerspective": "ГЛОБАЛЬНЫЙ ВЗГЛЯД",
    "founder": {
      "eyebrow": "СЛОВО ОСНОВАТЕЛЯ",
      "title": "Предпринимательское видение. Практические решения.",
      "welcome": "Добро пожаловать в HORIZONXPERT.",
      "paragraphs": [
        "Я создал HORIZONXPERT, руководствуясь убеждением: возможности растут, когда потребности встречаются с нужной экспертизой, надёжными партнёрами и подходящими решениями.",
        "Мой опыт в торговле оборудованием и посреднических услугах, начиная с 2018 года, лежит в основе нашей цели объединять компании, ресурсы и рынки Того, Африки и международного пространства.",
        "Развивая многопрофильную деятельность и цифровую экосистему EQUIPMALL, мы ставим во главу угла доверие, внимательное отношение, качество исполнения и долгосрочное сотрудничество."
      ],
      "closing": "Давайте вместе соединять возможности и строить будущее.",
      "role": "Основатель и владелец HORIZONXPERT — индивидуальное предприятие",
      "alt": "Портрет Сефа Косси Жозефа Атта, основателя HORIZONXPERT"
    },
    "contactNote": "Один разговор. Новые перспективы.",
    "contactFormTitle": "Расскажите о вашем проекте",
    "nameCompany": "Имя и компания",
    "emailLabel": "Электронная почта",
    "privacyHint": "Информация используется для ответа на ваш запрос. Не указывайте конфиденциальные данные.",
    "sendInquiry": "Отправить запрос",
    "sending": "Отправка…",
    "successMessage": "Спасибо. Ваш запрос получен.",
    "errorMessage": "Не удалось отправить форму. Текст сохранён; попробуйте ещё раз.",
    "contactTeam": "Связаться с нашей командой",
    "botField": "Не заполняйте это поле",
    "pages": {
      "about": {
        "label": "Группа HORIZONXPERT",
        "title": "Широкий взгляд. Общая цель.",
        "text": "HORIZONXPERT объединяет ресурсы, компании и рынки. Наша задача — создать международную экосистему, в которой компетенции дополняют друг друга, а возможности становятся реальностью.",
        "items": [
          "Объединять ресурсы",
          "Поддерживать компании",
          "Развиваться в долгосрочной перспективе"
        ]
      },
      "equipmall": {
        "label": "Экосистема EQUIPMALL",
        "title": "Площадка для профессиональных связей.",
        "text": "Первая цифровая экосистема HORIZONXPERT, EQUIPMALL, создана для объединения покупателей, поставщиков и исполнителей в сферах оборудования, материалов и профессиональных услуг.",
        "items": [
          "Профессиональная торговая площадка",
          "Сеть поставщиков",
          "Снабжение и услуги"
        ]
      },
      "solutions": {
        "label": "Решения для бизнеса",
        "title": "Нужные связи для решения деловых задач.",
        "text": "От подбора оборудования до координации закупок — мы объединяем компетенции, необходимые для организации вашего проекта.",
        "items": [
          "Оборудование и снабжение",
          "Международное развитие бизнеса",
          "Бизнес-аналитика и поддержка решений"
        ]
      },
      "partners": {
        "label": "Партнёры и инвесторы",
        "title": "Создадим экосистему, которая объединяет больше.",
        "text": "Мы стремимся объединить поставщиков, промышленные компании, стратегических партнёров и инвесторов вокруг общей идеи международного развития.",
        "items": [
          "Стать партнёром-поставщиком",
          "Изучить стратегический альянс",
          "Обсудить инвестиции"
        ]
      }
    },
    "metaTitles": {
      "home": "Главная",
      "about": "О группе",
      "divisions": "Наши направления",
      "equipmall": "EQUIPMALL",
      "solutions": "Решения для бизнеса",
      "partners": "Партнёры и инвесторы",
      "contact": "Контакты",
      "account": "Личный кабинет",
      "admin": "Администрирование"
    },
    "metaDescription": "HORIZONXPERT объединяет оборудование, материалы, международную торговлю и бизнес-аналитику для поддержки компаний и проектов.",
    "chooseLanguage": "Выбрать язык",
    "toggleMenu": "Открыть или закрыть меню",
    "contactEyebrow": "КОНТАКТЫ / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — главная",
    "poweredBy": "ПРИ ПОДДЕРЖКЕ HORIZONXPERT",
    "contactAddressLabel": "Адрес офиса",
    "contactPhoneLabel": "Телефон / WhatsApp",
    "contactMapAction": "Посмотреть на карте",
    "contactCallAction": "Позвонить",
    "contactWhatsappAction": "Написать в WhatsApp",
    "contactEmailAction": "Отправить письмо",
    "formPreviewNotice": "Форма будет отправляться после публикации сайта на Cloudflare Workers. В локальном просмотре используйте указанные контактные данные."
  },
  "he": {
    "skipToContent": "דלג לתוכן",
    "utilityTagline": "מבט בינלאומי. קשרים ארוכי טווח.",
    "navAria": "ניווט ראשי",
    "contactUs": "צרו קשר",
    "globalTrade": "סחר בינלאומי",
    "divisionNames": [
      "ציוד",
      "חומרים",
      "סחר בינלאומי",
      "מודיעין עסקי"
    ],
    "divisionSpecifics": [
      [
        "זיהוי הציוד המתאים",
        "חיבור בין קונים לספקים",
        "הכנת תהליכי רכש"
      ],
      [
        "הגדרת צורכי החומרים",
        "איתור ספקים אמינים",
        "ארגון בקשות לאספקה"
      ],
      [
        "בחינת שווקים חדשים",
        "פיתוח קשרים עסקיים",
        "תיאום סחר בינלאומי"
      ],
      [
        "ניתוח שווקים ונתונים",
        "תמיכה בהחלטות אסטרטגיות",
        "הכנת כלי ניתוח"
      ]
    ],
    "heroAlt": "נמל מכולות ומסוף לסחר בינלאומי",
    "equipmentAlt": "ציוד תעשייתי וציוד בנייה",
    "industryTagline": "תעשייה מחוברת יותר.",
    "equipmentTag": "ציוד",
    "materialsTag": "חומרים",
    "servicesTag": "שירותים",
    "globalPerspective": "מבט גלובלי",
    "founder": {
      "eyebrow": "דברי המייסד",
      "title": "חזון יזמי. פתרונות מעשיים.",
      "welcome": "ברוכים הבאים ל-HORIZONXPERT.",
      "paragraphs": [
        "הקמתי את HORIZONXPERT מתוך אמונה שהזדמנויות צומחות כאשר צרכים פוגשים מומחיות מתאימה, שותפים נכונים ופתרונות מעשיים.",
        "הניסיון שלי במסחר ובתיווך ציוד, מאז 2018, מנחה את שאיפתנו לחבר בין עסקים, משאבים ושווקים בטוגו, באפריקה ובעולם.",
        "באמצעות הפעילות הרב-תחומית שלנו ופיתוח המערכת הדיגיטלית EQUIPMALL, אנו שמים דגש על אמון, הקשבה, איכות הביצוע וקשרים ארוכי טווח."
      ],
      "closing": "יחד נחבר הזדמנויות ונבנה את העתיד.",
      "role": "מייסד ובעלים של HORIZONXPERT — עסק בבעלות יחיד",
      "alt": "דיוקן של Sefa Kossi Joseph ATTAH, מייסד HORIZONXPERT"
    },
    "contactNote": "שיחה אחת. נקודות מבט חדשות.",
    "contactFormTitle": "ספרו לנו על הפרויקט שלכם",
    "nameCompany": "שם וחברה",
    "emailLabel": "כתובת דוא״ל",
    "privacyHint": "המידע ישמש למענה לפנייתכם. אין לשתף מידע חסוי.",
    "sendInquiry": "שליחת הפנייה",
    "sending": "השליחה מתבצעת…",
    "successMessage": "תודה. פנייתכם התקבלה.",
    "errorMessage": "השליחה נכשלה. ההודעה נשמרה; נסו שוב.",
    "contactTeam": "יצירת קשר עם הצוות שלנו",
    "botField": "אין למלא שדה זה",
    "pages": {
      "about": {
        "label": "קבוצת HORIZONXPERT",
        "title": "מבט רחב. שאיפה משותפת.",
        "text": "HORIZONXPERT מחברת בין משאבים, עסקים ושווקים. מטרתנו היא לבנות מערכת בינלאומית שבה תחומי מומחיות משלימים זה את זה והזדמנויות הופכות למציאות.",
        "items": [
          "חיבור משאבים",
          "ליווי עסקים",
          "בניית פעילות לטווח ארוך"
        ]
      },
      "equipmall": {
        "label": "מערכת EQUIPMALL",
        "title": "נקודת חיבור לאנשי מקצוע.",
        "text": "EQUIPMALL, המערכת הדיגיטלית הראשונה של HORIZONXPERT, נועדה לחבר בין קונים, ספקים ונותני שירותים בתחומי הציוד, החומרים והשירותים המקצועיים.",
        "items": [
          "זירת מסחר מקצועית",
          "רשת ספקים",
          "רכש ושירותים"
        ]
      },
      "solutions": {
        "label": "פתרונות עסקיים",
        "title": "החיבורים הנכונים לאתגרים העסקיים שלכם.",
        "text": "מאיתור ציוד ועד תיאום רכש, אנו מחברים את המומחיות הדרושה לבניית הפרויקט שלכם.",
        "items": [
          "ציוד ורכש",
          "פיתוח עסקי בינלאומי",
          "מודיעין עסקי ותמיכה בקבלת החלטות"
        ]
      },
      "partners": {
        "label": "שותפים ומשקיעים",
        "title": "נבנה יחד מערכת רחבה ומשמעותית יותר.",
        "text": "אנו מבקשים לחבר ספקים, גורמים תעשייתיים, שותפים אסטרטגיים ומשקיעים סביב חזון משותף של פיתוח בינלאומי.",
        "items": [
          "הצטרפות כשותף ספק",
          "בחינת ברית אסטרטגית",
          "שיחה על השקעה"
        ]
      }
    },
    "metaTitles": {
      "home": "דף הבית",
      "about": "הקבוצה",
      "divisions": "תחומי הפעילות",
      "equipmall": "EQUIPMALL",
      "solutions": "פתרונות עסקיים",
      "partners": "שותפים ומשקיעים",
      "contact": "יצירת קשר",
      "account": "האזור שלי",
      "admin": "ניהול"
    },
    "metaDescription": "HORIZONXPERT מחברת ציוד, חומרים, סחר בינלאומי ומודיעין עסקי לתמיכה בעסקים ובפרויקטים.",
    "chooseLanguage": "בחירת שפה",
    "toggleMenu": "פתיחה או סגירה של התפריט",
    "contactEyebrow": "יצירת קשר / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — דף הבית",
    "poweredBy": "מופעל על ידי HORIZONXPERT",
    "contactAddressLabel": "כתובת המשרד",
    "contactPhoneLabel": "טלפון / WhatsApp",
    "contactMapAction": "הצג במפה",
    "contactCallAction": "להתקשר",
    "contactWhatsappAction": "שליחת הודעה ב-WhatsApp",
    "contactEmailAction": "שליחת דוא״ל",
    "formPreviewNotice": "הטופס יישלח לאחר פרסום האתר ב-Cloudflare Workers. בתצוגה מקומית, השתמשו בפרטי הקשר המופיעים בעמוד."
  },
  "zh": {
    "skipToContent": "跳转至正文",
    "utilityTagline": "国际视野，持久连接。",
    "navAria": "主导航",
    "contactUs": "联系我们",
    "globalTrade": "国际贸易",
    "divisionNames": [
      "设备",
      "材料",
      "国际贸易",
      "商业智能"
    ],
    "divisionSpecifics": [
      [
        "识别合适的设备",
        "连接买家与供应商",
        "制定采购方案"
      ],
      [
        "明确材料需求",
        "寻找可靠供应商",
        "组织采购需求"
      ],
      [
        "开拓新市场",
        "建立商业合作关系",
        "协调国际贸易往来"
      ],
      [
        "分析市场与数据",
        "支持战略决策",
        "开发分析工具"
      ]
    ],
    "heroAlt": "国际贸易港口与集装箱码头",
    "equipmentAlt": "工业及建筑设备",
    "industryTagline": "让产业连接更高效。",
    "equipmentTag": "设备",
    "materialsTag": "材料",
    "servicesTag": "服务",
    "globalPerspective": "全球视野",
    "founder": {
      "eyebrow": "创始人寄语",
      "title": "企业愿景，务实解决方案。",
      "welcome": "欢迎访问 HORIZONXPERT。",
      "paragraphs": [
        "我创立 HORIZONXPERT，源于一个信念：当需求与专业能力、合适的合作伙伴及切实可行的解决方案相结合时，机遇便会不断成长。",
        "自 2018 年以来，我在设备贸易与中介服务领域积累的经验，推动我们连接多哥、非洲及国际市场的企业、资源与商业机会。",
        "通过多领域业务以及 EQUIPMALL 数字生态系统的建设，我们坚持信任、倾听、可靠执行和长期合作。"
      ],
      "closing": "让我们携手连接机遇，共同建设未来。",
      "role": "HORIZONXPERT 创始人及所有者 — 个体经营企业",
      "alt": "HORIZONXPERT 创始人 Sefa Kossi Joseph ATTAH 肖像"
    },
    "contactNote": "一次交流，开启新的视野。",
    "contactFormTitle": "请介绍您的项目",
    "nameCompany": "姓名及公司",
    "emailLabel": "电子邮箱",
    "privacyHint": "我们仅使用您提供的信息回复咨询。请勿提交机密数据。",
    "sendInquiry": "发送咨询",
    "sending": "正在发送…",
    "successMessage": "感谢您，我们已收到您的咨询。",
    "errorMessage": "提交失败。您的内容已保留，请重试。",
    "contactTeam": "联系团队",
    "botField": "请勿填写此字段",
    "pages": {
      "about": {
        "label": "HORIZONXPERT 集团",
        "title": "全局视野，共同愿景。",
        "text": "HORIZONXPERT 连接资源、企业与市场。我们的使命是构建一个国际化生态系统，让专业能力相互补充，让商业机遇得以实现。",
        "items": [
          "连接资源",
          "支持企业发展",
          "着眼长期建设"
        ]
      },
      "equipmall": {
        "label": "EQUIPMALL 生态系统",
        "title": "专业人士的连接平台。",
        "text": "EQUIPMALL 是 HORIZONXPERT 的首个数字生态系统，旨在连接设备、材料和专业服务领域的买家、供应商及服务提供商。",
        "items": [
          "专业市场平台",
          "供应商网络",
          "采购与专业服务"
        ]
      },
      "solutions": {
        "label": "企业解决方案",
        "title": "为企业需求建立有效连接。",
        "text": "从设备识别到采购协调，我们整合项目所需的专业能力，帮助您有序推进项目。",
        "items": [
          "设备与采购",
          "国际业务发展",
          "商业智能与决策支持"
        ]
      },
      "partners": {
        "label": "合作伙伴与投资者",
        "title": "共同建设更具影响力的生态系统。",
        "text": "我们希望汇聚供应商、工业企业、战略合作伙伴及投资者，共同推动国际化发展。",
        "items": [
          "成为供应商合作伙伴",
          "探索战略联盟",
          "洽谈投资合作"
        ]
      }
    },
    "metaTitles": {
      "home": "首页",
      "about": "集团介绍",
      "divisions": "业务部门",
      "equipmall": "EQUIPMALL",
      "solutions": "企业解决方案",
      "partners": "合作伙伴与投资者",
      "contact": "联系",
      "account": "我的空间",
      "admin": "管理后台"
    },
    "metaDescription": "HORIZONXPERT 连接设备、材料、国际贸易与商业智能，为企业和项目创造发展机会。",
    "chooseLanguage": "选择语言",
    "toggleMenu": "打开或关闭菜单",
    "contactEyebrow": "联系 / HORIZONXPERT",
    "brandAlt": "HORIZONXPERT — 首页",
    "poweredBy": "由 HORIZONXPERT 提供支持",
    "contactAddressLabel": "办公地址",
    "contactPhoneLabel": "电话 / WhatsApp",
    "contactMapAction": "查看地图",
    "contactCallAction": "拨打电话",
    "contactWhatsappAction": "通过 WhatsApp 联系",
    "contactEmailAction": "发送电子邮件",
    "formPreviewNotice": "网站部署到 Cloudflare Workers 后即可提交表单。本地预览时，请使用页面上显示的联系方式。"
  }
};


type PoleTranslation = {
  navLabel:string; metaDescription:string; pillar:string; label:string; title:string; text:string; all:string; learn:string;
  names:string[]; descriptions:string[]; specifics:string[][];
};

const poleOverrides:Record<LocaleCode,PoleTranslation> = {
  fr:{
    navLabel:"Pôles stratégiques",
    metaDescription:"HORIZONXPERT développe six pôles complémentaires couvrant le commerce et les marchés, l’industrie, l’agriculture, l’ingénierie et le numérique, le développement territorial ainsi que la distribution et les services multisectoriels.",
    pillar:"6 pôles stratégiques",label:"NOS SIX PÔLES STRATÉGIQUES",
    title:"Six pôles complémentaires. Une ambition commune.",
    text:"Six pôles structurent les activités, les projets et les partenariats de HORIZONXPERT. Leur développement suit une logique de viabilité économique, de gouvernance responsable, d’exécution mesurable et de création de valeur durable.",
    all:"Explorer les six pôles",learn:"Explorer le pôle",
    names:[
      "Commerce, négoce & marchés",
      "Industrie, équipements & infrastructures",
      "Agriculture, agro-industrie & économie verte",
      "Ingénierie, services professionnels & innovation numérique",
      "Développement territorial, inclusion & financement de projets",
      "Distribution, représentation commerciale & services multisectoriels"
    ],
    descriptions:[
      "Sourcing, approvisionnement, négoce et distribution sur les marchés locaux et internationaux.",
      "Machines, équipements, matériaux, infrastructures, énergie, installation et maintenance.",
      "Production agricole, élevage, transformation et valorisation durable des chaînes de valeur.",
      "Conseil, ingénierie, services professionnels, plateformes numériques et innovation.",
      "Projets territoriaux, inclusion économique, compétences, emplois et financement responsable.",
      "Réseaux de distribution, représentation de marques et d’entreprises, agences commerciales, franchises et services multisectoriels."
    ],
    specifics:[
      ["Sourcing, achats et distribution","Commerce B2B, B2G et B2C","Développement de marchés et corridors"],
      ["Équipements industriels et BTP","Matériaux, énergie et infrastructures","Installation, maintenance et solutions techniques"],
      ["Agriculture, élevage et aquaculture","Transformation et conditionnement","Chaînes de valeur et économie verte"],
      ["Conseil et ingénierie","Services aux entreprises","Plateformes, IA et innovation"],
      ["Développement territorial","Inclusion et création d’emplois","Projets à impact et financement responsable"],
      ["Réseaux de distribution et franchises","Représentation de marques et agences commerciales","Commerce de gros, détail et services externalisés"]
    ]
  },
  en:{
    navLabel:"Strategic poles",
    metaDescription:"HORIZONXPERT is developing six complementary strategic poles spanning trade and markets, industry, agriculture, engineering and digital innovation, territorial development, and distribution and multisectoral services.",
    pillar:"6 strategic poles",label:"OUR SIX STRATEGIC POLES",
    title:"Six complementary poles. One shared ambition.",
    text:"Six strategic poles organize HORIZONXPERT's activities, projects and partnerships. Their development is guided by economic viability, responsible governance, measurable execution and sustainable value creation.",
    all:"Explore all six poles",learn:"Explore this pole",
    names:[
      "Trade, sourcing & markets",
      "Industry, equipment & infrastructure",
      "Agriculture, agro-industry & green economy",
      "Engineering, professional services & digital innovation",
      "Territorial development, inclusion & project finance",
      "Distribution, commercial representation & multisectoral services"
    ],
    descriptions:[
      "Sourcing, procurement, trade and distribution across local and international markets.",
      "Machines, equipment, materials, infrastructure, energy, installation and maintenance.",
      "Agricultural production, livestock, processing and sustainable value chains.",
      "Consulting, engineering, professional services, digital platforms and innovation.",
      "Territorial projects, economic inclusion, skills, jobs and responsible project finance.",
      "Distribution networks, brand and company representation, commercial agencies, franchises and multisectoral business services."
    ],
    specifics:[
      ["Sourcing, purchasing and distribution","B2B, B2G and B2C trade","Market and corridor development"],
      ["Industrial and construction equipment","Materials, energy and infrastructure","Installation, maintenance and technical solutions"],
      ["Agriculture, livestock and aquaculture","Processing and packaging","Value chains and green economy"],
      ["Consulting and engineering","Business services","Platforms, AI and innovation"],
      ["Territorial development","Inclusion and job creation","Impact projects and responsible finance"],
      ["Distribution networks and franchises","Brand representation and commercial agencies","Wholesale, retail and outsourced business services"]
    ]
  },
  es:{
    navLabel:"Pilares estratégicos",
    metaDescription:"HORIZONXPERT desarrolla seis pilares complementarios en comercio y mercados, industria, agricultura, ingeniería e innovación digital, desarrollo territorial, distribución y servicios multisectoriales.",
    pillar:"6 pilares estratégicos",label:"NUESTROS SEIS PILARES ESTRATÉGICOS",
    title:"Seis pilares complementarios. Una ambición común.",
    text:"Seis pilares organizan las actividades, los proyectos y las alianzas de HORIZONXPERT, con atención a la viabilidad económica, la gobernanza responsable, la ejecución y el impacto medible.",
    all:"Explorar los seis pilares",learn:"Explorar este pilar",
    names:[
      "Comercio, abastecimiento y mercados",
      "Industria, equipos e infraestructuras",
      "Agricultura, agroindustria y economía verde",
      "Ingeniería, servicios profesionales e innovación digital",
      "Desarrollo territorial, inclusión y financiación de proyectos",
      "Distribución, representación comercial y servicios multisectoriales"
    ],
    descriptions:[
      "Abastecimiento, compras, comercio y distribución en mercados locales e internacionales.",
      "Maquinaria, equipos, materiales, infraestructuras, energía, instalación y mantenimiento.",
      "Producción agrícola, ganadería, transformación y cadenas de valor sostenibles.",
      "Consultoría, ingeniería, servicios profesionales, plataformas digitales e innovación.",
      "Proyectos territoriales, inclusión económica, competencias, empleo y financiación responsable.",
      "Redes de distribución, representación de marcas y empresas, agencias comerciales, franquicias y servicios multisectoriales."
    ],
    specifics:[
      ["Abastecimiento y distribución","Comercio B2B, B2G y B2C","Desarrollo de mercados"],
      ["Equipos industriales y de construcción","Materiales, energía e infraestructuras","Instalación y mantenimiento"],
      ["Agricultura, ganadería y acuicultura","Transformación y acondicionamiento","Cadenas de valor sostenibles"],
      ["Consultoría e ingeniería","Servicios empresariales","Plataformas, IA e innovación"],
      ["Desarrollo territorial","Inclusión y empleo","Proyectos de impacto y financiación responsable"],
      ["Redes de distribución y franquicias","Representación de marcas y agencias comerciales","Comercio mayorista, minorista y servicios externalizados"]
    ]
  },
  pt:{
    navLabel:"Pilares estratégicos",
    metaDescription:"A HORIZONXPERT desenvolve seis pilares complementares nas áreas de comércio e mercados, indústria, agricultura, engenharia e inovação digital, desenvolvimento territorial, distribuição e serviços multissetoriais.",
    pillar:"6 pilares estratégicos",label:"OS NOSSOS SEIS PILARES ESTRATÉGICOS",
    title:"Seis pilares complementares. Uma ambição comum.",
    text:"Seis pilares organizam as atividades, os projetos e as parcerias da HORIZONXPERT, com foco na viabilidade económica, governação responsável, execução e impacto mensurável.",
    all:"Explorar os seis pilares",learn:"Explorar este pilar",
    names:[
      "Comércio, aprovisionamento e mercados",
      "Indústria, equipamentos e infraestruturas",
      "Agricultura, agroindústria e economia verde",
      "Engenharia, serviços profissionais e inovação digital",
      "Desenvolvimento territorial, inclusão e financiamento de projetos",
      "Distribuição, representação comercial e serviços multissetoriais"
    ],
    descriptions:[
      "Sourcing, aprovisionamento, comércio e distribuição nos mercados locais e internacionais.",
      "Máquinas, equipamentos, materiais, infraestruturas, energia, instalação e manutenção.",
      "Produção agrícola, pecuária, transformação e cadeias de valor sustentáveis.",
      "Consultoria, engenharia, serviços profissionais, plataformas digitais e inovação.",
      "Projetos territoriais, inclusão económica, competências, emprego e financiamento responsável.",
      "Redes de distribuição, representação de marcas e empresas, agências comerciais, franquias e serviços multissetoriais."
    ],
    specifics:[
      ["Sourcing e distribuição","Comércio B2B, B2G e B2C","Desenvolvimento de mercados"],
      ["Equipamentos industriais e de construção","Materiais, energia e infraestruturas","Instalação e manutenção"],
      ["Agricultura, pecuária e aquicultura","Transformação e embalagem","Cadeias de valor sustentáveis"],
      ["Consultoria e engenharia","Serviços empresariais","Plataformas, IA e inovação"],
      ["Desenvolvimento territorial","Inclusão e criação de emprego","Projetos de impacto e financiamento responsável"],
      ["Redes de distribuição e franquias","Representação de marcas e agências comerciais","Comércio grossista, retalhista e serviços externalizados"]
    ]
  },
  zh:{
    navLabel:"战略支柱",
    metaDescription:"HORIZONXPERT 正在发展六大战略支柱，涵盖贸易与市场、工业、农业、工程与数字创新、区域发展，以及分销和多领域商业服务。",
    pillar:"六大战略支柱",label:"我们的六大战略支柱",
    title:"六大战略支柱，共同实现发展愿景。",
    text:"六大战略支柱统筹 HORIZONXPERT 的业务、项目与合作伙伴关系，强调经济可行性、负责任的治理、可衡量的执行和可持续价值创造。",
    all:"探索六大战略支柱",learn:"了解该支柱",
    names:[
      "贸易、采购与市场",
      "工业、设备与基础设施",
      "农业、农产品加工与绿色经济",
      "工程、专业服务与数字创新",
      "区域发展、包容性与项目融资",
      "分销、商业代表与多领域服务"
    ],
    descriptions:[
      "连接本地及国际市场，开展采购、贸易、供应与分销。",
      "提供机械、设备、材料、基础设施、能源、安装与维护服务。",
      "发展农业生产、畜牧、加工及可持续价值链。",
      "提供咨询、工程、专业服务、数字平台与创新。",
      "推动区域项目、经济包容、技能发展、就业与负责任的项目融资。",
      "建设分销网络，开展品牌与企业代理、商业代理、特许经营及多领域企业服务。"
    ],
    specifics:[
      ["采购与分销","B2B、B2G及B2C贸易","市场拓展"],
      ["工业与建筑设备","材料、能源与基础设施","安装与维护"],
      ["农业、畜牧与水产养殖","加工与包装","绿色价值链"],
      ["咨询与工程","企业服务","平台、人工智能与创新"],
      ["区域发展","包容与就业创造","影响力项目与负责任融资"],
      ["分销网络与特许经营","品牌代理与商业代理","批发、零售及外包服务"]
    ]
  },
  hi:{
    navLabel:"रणनीतिक स्तंभ",
    metaDescription:"HORIZONXPERT छह पूरक रणनीतिक स्तंभ विकसित कर रहा है: व्यापार और बाजार, उद्योग, कृषि, इंजीनियरिंग और डिजिटल नवाचार, क्षेत्रीय विकास, तथा वितरण और बहु-क्षेत्रीय सेवाएँ।",
    pillar:"6 रणनीतिक स्तंभ",label:"हमारे छह रणनीतिक स्तंभ",
    title:"छह पूरक रणनीतिक स्तंभ। एक साझा दृष्टि।",
    text:"छह स्तंभ HORIZONXPERT की गतिविधियों, परियोजनाओं और साझेदारियों को व्यवस्थित करते हैं। प्राथमिकता आर्थिक व्यवहार्यता, जिम्मेदार शासन, मापनीय क्रियान्वयन और टिकाऊ मूल्य सृजन को दी जाती है।",
    all:"छहों स्तंभ देखें",learn:"इस स्तंभ को देखें",
    names:[
      "व्यापार, खरीद और बाजार",
      "उद्योग, उपकरण और अवसंरचना",
      "कृषि, कृषि-उद्योग और हरित अर्थव्यवस्था",
      "इंजीनियरिंग, पेशेवर सेवाएँ और डिजिटल नवाचार",
      "क्षेत्रीय विकास, समावेशन और परियोजना वित्त",
      "वितरण, वाणिज्यिक प्रतिनिधित्व और बहु-क्षेत्रीय सेवाएँ"
    ],
    descriptions:[
      "स्थानीय और अंतरराष्ट्रीय बाजारों में सोर्सिंग, खरीद, व्यापार और वितरण।",
      "मशीनें, उपकरण, सामग्री, अवसंरचना, ऊर्जा, स्थापना और रखरखाव।",
      "कृषि उत्पादन, पशुपालन, प्रसंस्करण और टिकाऊ मूल्य श्रृंखलाएँ।",
      "परामर्श, इंजीनियरिंग, पेशेवर सेवाएँ, डिजिटल प्लेटफ़ॉर्म और नवाचार।",
      "क्षेत्रीय परियोजनाएँ, आर्थिक समावेशन, कौशल, रोजगार और जिम्मेदार परियोजना वित्त।",
      "वितरण नेटवर्क, ब्रांड और कंपनियों का प्रतिनिधित्व, वाणिज्यिक एजेंसियाँ, फ्रेंचाइज़ और बहु-क्षेत्रीय सेवाएँ।"
    ],
    specifics:[
      ["सोर्सिंग और वितरण","B2B, B2G और B2C व्यापार","बाजार विकास"],
      ["औद्योगिक और निर्माण उपकरण","सामग्री, ऊर्जा और अवसंरचना","स्थापना और रखरखाव"],
      ["कृषि, पशुपालन और जलीय कृषि","प्रसंस्करण और पैकेजिंग","हरित मूल्य श्रृंखलाएँ"],
      ["परामर्श और इंजीनियरिंग","व्यावसायिक सेवाएँ","प्लेटफ़ॉर्म, AI और नवाचार"],
      ["क्षेत्रीय विकास","समावेशन और रोजगार","प्रभाव परियोजनाएँ और जिम्मेदार वित्त"],
      ["वितरण नेटवर्क और फ्रेंचाइज़","ब्रांड प्रतिनिधित्व और वाणिज्यिक एजेंसियाँ","थोक, खुदरा और आउटसोर्स सेवाएँ"]
    ]
  },
  ar:{
    navLabel:"الركائز الاستراتيجية",
    metaDescription:"تطوّر HORIZONXPERT ست ركائز استراتيجية متكاملة تشمل التجارة والأسواق والصناعة والزراعة والهندسة والابتكار الرقمي والتنمية الإقليمية والتوزيع والخدمات متعددة القطاعات.",
    pillar:"6 ركائز استراتيجية",label:"ركائزنا الاستراتيجية الست",
    title:"ست ركائز استراتيجية متكاملة. رؤية مشتركة.",
    text:"تنظم الركائز الست أنشطة HORIZONXPERT ومشاريعها وشراكاتها، مع التركيز على الجدوى الاقتصادية والحوكمة المسؤولة والتنفيذ القابل للقياس وخلق قيمة مستدامة.",
    all:"استكشف الركائز الست",learn:"استكشف هذه الركيزة",
    names:[
      "التجارة والتوريد والأسواق",
      "الصناعة والمعدات والبنية التحتية",
      "الزراعة والصناعات الزراعية والاقتصاد الأخضر",
      "الهندسة والخدمات المهنية والابتكار الرقمي",
      "التنمية الإقليمية والإدماج وتمويل المشاريع",
      "التوزيع والتمثيل التجاري والخدمات متعددة القطاعات"
    ],
    descriptions:[
      "التوريد والشراء والتجارة والتوزيع في الأسواق المحلية والدولية.",
      "الآلات والمعدات والمواد والبنية التحتية والطاقة والتركيب والصيانة.",
      "الإنتاج الزراعي وتربية الماشية والتحويل وسلاسل القيمة المستدامة.",
      "الاستشارات والهندسة والخدمات المهنية والمنصات الرقمية والابتكار.",
      "المشاريع الإقليمية والإدماج الاقتصادي والمهارات والوظائف والتمويل المسؤول للمشاريع.",
      "شبكات التوزيع وتمثيل العلامات التجارية والشركات والوكالات التجارية والامتيازات والخدمات متعددة القطاعات."
    ],
    specifics:[
      ["التوريد والتوزيع","التجارة بين الشركات والحكومات والأفراد","تطوير الأسواق"],
      ["المعدات الصناعية ومعدات البناء","المواد والطاقة والبنية التحتية","التركيب والصيانة"],
      ["الزراعة وتربية الماشية والاستزراع المائي","التحويل والتعبئة","سلاسل القيمة الخضراء"],
      ["الاستشارات والهندسة","خدمات الشركات","المنصات والذكاء الاصطناعي والابتكار"],
      ["التنمية الإقليمية","الإدماج وخلق الوظائف","مشاريع الأثر والتمويل المسؤول"],
      ["شبكات التوزيع والامتياز التجاري","تمثيل العلامات التجارية والوكالات","تجارة الجملة والتجزئة والخدمات الخارجية"]
    ]
  },
  ja:{
    navLabel:"戦略の柱",
    metaDescription:"HORIZONXPERTは、貿易・市場、産業、農業、エンジニアリングとデジタル革新、地域開発、流通と多分野サービスの6つの戦略分野を展開しています。",
    pillar:"6つの戦略の柱",label:"6つの戦略の柱",
    title:"6つの戦略分野。ひとつの共通ビジョン。",
    text:"6つの戦略分野がHORIZONXPERTの事業、プロジェクト、パートナーシップを構成します。経済的実現可能性、責任あるガバナンス、測定可能な実行、持続的な価値創出を重視します。",
    all:"6つの柱を見る",learn:"この柱を見る",
    names:[
      "貿易・調達・市場",
      "産業・設備・インフラ",
      "農業・アグリビジネス・グリーン経済",
      "エンジニアリング・専門サービス・デジタル革新",
      "地域開発・包摂・プロジェクト資金",
      "流通・商業代理・多分野サービス"
    ],
    descriptions:[
      "国内外の市場で調達、購買、貿易、流通をつなぎます。",
      "機械、設備、資材、インフラ、エネルギー、設置、保守。",
      "農業生産、畜産、加工、持続可能なバリューチェーン。",
      "コンサルティング、エンジニアリング、専門サービス、デジタルプラットフォームと革新。",
      "地域プロジェクト、経済的包摂、技能、雇用、責任あるプロジェクト資金。",
      "流通ネットワーク、ブランド・企業代理、商業代理店、フランチャイズ、多分野の企業サービス。"
    ],
    specifics:[
      ["調達と流通","B2B・B2G・B2C取引","市場開拓"],
      ["産業・建設設備","資材、エネルギー、インフラ","設置と保守"],
      ["農業、畜産、水産養殖","加工と包装","グリーン・バリューチェーン"],
      ["コンサルティングとエンジニアリング","企業向けサービス","プラットフォーム、AI、革新"],
      ["地域開発","包摂と雇用創出","インパクト事業と責任ある資金"],
      ["流通ネットワークとフランチャイズ","ブランド代理と商業代理店","卸売、小売、外部委託サービス"]
    ]
  },
  ru:{
    navLabel:"Стратегические направления",
    metaDescription:"HORIZONXPERT развивает шесть взаимодополняющих направлений: торговля и рынки, промышленность, сельское хозяйство, инжиниринг и цифровые инновации, территориальное развитие, дистрибуция и многопрофильные услуги.",
    pillar:"6 стратегических направлений",label:"ШЕСТЬ СТРАТЕГИЧЕСКИХ НАПРАВЛЕНИЙ",
    title:"Шесть взаимодополняющих направлений. Общая цель.",
    text:"Шесть направлений объединяют деятельность, проекты и партнёрства HORIZONXPERT с акцентом на экономическую жизнеспособность, ответственное управление, измеримое исполнение и устойчивое создание ценности.",
    all:"Все шесть направлений",learn:"Подробнее",
    names:[
      "Торговля, закупки и рынки",
      "Промышленность, оборудование и инфраструктура",
      "Сельское хозяйство, агропромышленность и зелёная экономика",
      "Инжиниринг, профессиональные услуги и цифровые инновации",
      "Территориальное развитие, инклюзия и финансирование проектов",
      "Дистрибуция, коммерческое представительство и многопрофильные услуги"
    ],
    descriptions:[
      "Поиск поставщиков, закупки, торговля и распределение на местных и международных рынках.",
      "Машины, оборудование, материалы, инфраструктура, энергетика, монтаж и обслуживание.",
      "Сельскохозяйственное производство, животноводство, переработка и устойчивые цепочки создания стоимости.",
      "Консалтинг, инжиниринг, профессиональные услуги, цифровые платформы и инновации.",
      "Территориальные проекты, экономическая инклюзия, навыки, занятость и ответственное финансирование проектов.",
      "Дистрибьюторские сети, представительство брендов и компаний, коммерческие агентства, франчайзинг и многопрофильные услуги."
    ],
    specifics:[
      ["Поиск и распределение","Торговля B2B, B2G и B2C","Развитие рынков"],
      ["Промышленное и строительное оборудование","Материалы, энергетика и инфраструктура","Монтаж и обслуживание"],
      ["Сельское хозяйство, животноводство и аквакультура","Переработка и упаковка","Зелёные цепочки создания стоимости"],
      ["Консалтинг и инжиниринг","Услуги для бизнеса","Платформы, ИИ и инновации"],
      ["Территориальное развитие","Инклюзия и создание рабочих мест","Проекты воздействия и ответственное финансирование"],
      ["Дистрибьюторские сети и франчайзинг","Представительство брендов и коммерческие агентства","Оптовая, розничная торговля и аутсорсинг"]
    ]
  },
  he:{
    navLabel:"עמודים אסטרטגיים",
    metaDescription:"HORIZONXPERT מפתחת שישה תחומים אסטרטגיים משלימים: מסחר ושווקים, תעשייה, חקלאות, הנדסה וחדשנות דיגיטלית, פיתוח אזורי, הפצה ושירותים רב-תחומיים.",
    pillar:"שישה עמודים אסטרטגיים",label:"ששת העמודים האסטרטגיים שלנו",
    title:"שישה תחומים משלימים. חזון משותף.",
    text:"ששת התחומים מארגנים את הפעילויות, הפרויקטים והשותפויות של HORIZONXPERT, תוך התמקדות בכדאיות כלכלית, ממשל אחראי, ביצוע מדיד ויצירת ערך בת-קיימא.",
    all:"לגלות את ששת התחומים",learn:"לגלות את התחום",
    names:[
      "מסחר, רכש ושווקים",
      "תעשייה, ציוד ותשתיות",
      "חקלאות, תעשייה חקלאית וכלכלה ירוקה",
      "הנדסה, שירותים מקצועיים וחדשנות דיגיטלית",
      "פיתוח אזורי, הכלה ומימון פרויקטים",
      "הפצה, ייצוג מסחרי ושירותים רב-תחומיים"
    ],
    descriptions:[
      "איתור ספקים, רכש, מסחר והפצה בשווקים מקומיים ובינלאומיים.",
      "מכונות, ציוד, חומרים, תשתיות, אנרגיה, התקנה ותחזוקה.",
      "ייצור חקלאי, גידול בעלי חיים, עיבוד ושרשראות ערך בנות קיימא.",
      "ייעוץ, הנדסה, שירותים מקצועיים, פלטפורמות דיגיטליות וחדשנות.",
      "פרויקטים אזוריים, הכללה כלכלית, מיומנויות, תעסוקה ומימון אחראי לפרויקטים.",
      "רשתות הפצה, ייצוג מותגים וחברות, סוכנויות מסחריות, זכיינות ושירותים רב-תחומיים."
    ],
    specifics:[
      ["איתור ורכש","מסחר B2B, B2G ו-B2C","פיתוח שווקים"],
      ["ציוד תעשייתי ובנייה","חומרים, אנרגיה ותשתיות","התקנה ותחזוקה"],
      ["חקלאות, בעלי חיים וחקלאות מים","עיבוד ואריזה","שרשראות ערך ירוקות"],
      ["ייעוץ והנדסה","שירותים לעסקים","פלטפורמות, AI וחדשנות"],
      ["פיתוח אזורי","הכלה ויצירת מקומות עבודה","פרויקטי השפעה ומימון אחראי"],
      ["רשתות הפצה וזכיינות","ייצוג מותגים וסוכנויות מסחריות","מסחר סיטונאי, קמעונאי ושירותים במיקור חוץ"]
    ]
  }
};

export function getLocaleCopy(locale: LocaleCode): LocaleCopy {
  const base = locale === 'fr' ? copy.fr : copy.en;
  const common = locale === 'fr' || locale === 'en' ? {} : extraTranslations[locale];
  const merged = {...base,...common,...uiTranslations[locale]};
  const poles = poleOverrides[locale];
  return {
    ...merged,
    nav: merged.nav.map((item,index)=>index===1?poles.navLabel:item),
    pillars: [poles.pillar,...merged.pillars.slice(1)],
    divisionLabel: poles.label,
    divisionTitle: poles.title,
    divisionText: poles.text,
    allDivisions: poles.all,
    learn: poles.learn,
    divisionNames: poles.names,
    divisionDescriptions: poles.descriptions,
    divisionSpecifics: poles.specifics,
    metaDescription: poles.metaDescription,
    metaTitles: {...merged.metaTitles, divisions:poles.navLabel}
  } as LocaleCopy;
}