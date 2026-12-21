import { Link } from 'react-router-dom';
import { ShieldCheck, Scale, FileText, ArrowLeft, Building2, Mail, Phone, Globe } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { HORIZONXPERT_CONTACT } from '../lib/contact';

export type LegalKind = 'legal' | 'privacy' | 'terms';

type Lang4 = 'fr' | 'en' | 'es' | 'pt';

function resolveLang4(locale: string): Lang4 {
  if (locale === 'fr' || locale === 'en' || locale === 'es' || locale === 'pt') return locale;
  return 'en';
}

const LEGAL_COPY: Record<
  Lang4,
  {
    backHome: string;
    tabs: { legal: string; privacy: string; terms: string };
    contactBtn: string;
    meta: Record<LegalKind, { eyebrow: string; title: string; subtitle: string }>;
    legalSections: Array<{ heading: string; body: string[]; list?: Array<{ label: string; value: string; href?: string }> }>;
    privacySections: Array<{ heading: string; body: string[]; list?: Array<{ label: string; value: string }> }>;
    termsSections: Array<{ heading: string; body: string[]; highlight?: string }>;
  }
> = {
  fr: {
    backHome: 'Retour à l’accueil',
    tabs: { legal: 'Mentions légales', privacy: 'Confidentialité', terms: 'CGU & Cadre commercial' },
    contactBtn: 'Nous écrire',
    meta: {
      legal: {
        eyebrow: 'CONFORMITÉ & IDENTIFICATION LÉGALE',
        title: 'Mentions légales',
        subtitle:
          'Identification officielle de l’éditeur, immatriculation au Togo (2025), hébergement Cloudflare Workers & Supabase et cadre de propriété intellectuelle.'
      },
      privacy: {
        eyebrow: 'PROTECTION DES DONNÉES · LOI N° 2019-014 (TOGO) & RGPD',
        title: 'Politique de confidentialité',
        subtitle:
          'Catégories de données collectées, sous-traitants techniques (Cloudflare, Supabase), durées de conservation et exercice de vos droits.'
      },
      terms: {
        eyebrow: 'CONDITIONS D’ACCÈS & CADRE COMMERCIAL',
        title: 'Conditions Générales d’Utilisation (CGU)',
        subtitle:
          'Règles d’utilisation du portail HORIZONXPERT, portée des demandes de devis et cadre des espaces Projets, Crowdfunding et Investisseurs.'
      }
    },
    legalSections: [
      {
        heading: '1. Éditeur du portail',
        body: [
          'Le présent site est édité par HORIZONXPERT, entreprise immatriculée en République Togolaise en 2025 (espace OHADA), dédiée au commerce, au sourcing, aux équipements, aux services multisectoriels et au développement de projets numériques (EQUIPMALL et NENYO).'
        ],
        list: [
          { label: 'Dénomination', value: 'HORIZONXPERT' },
          { label: 'Directeur de publication / Fondateur', value: 'Sefa Kossi Joseph ATTAH' },
          { label: 'RCCM', value: HORIZONXPERT_CONTACT.rccm },
          { label: 'NIF', value: HORIZONXPERT_CONTACT.nif },
          { label: 'Siège / Adresse', value: HORIZONXPERT_CONTACT.address },
          { label: 'Téléphones', value: HORIZONXPERT_CONTACT.phones.map((p) => p.label).join(' · ') },
          { label: 'Email officiel', value: HORIZONXPERT_CONTACT.email, href: `mailto:${HORIZONXPERT_CONTACT.email}` }
        ]
      },
      {
        heading: '2. Hébergement & Infrastructure technique',
        body: [
          'Le portail institutionnel HORIZONXPERT (https://horizonxpert-portal.phattah6.workers.dev/) est hébergé et diffusé via Cloudflare Workers (Cloudflare, Inc., San Francisco, CA, États-Unis), avec chiffrement HTTPS/TLS de bout en bout et protection anti-abus Cloudflare Turnstile.',
          'Les données de formulaires, de comptes, d’espaces projets et de demandes sont stockées sur une instance dédiée Supabase (PostgreSQL avec Row Level Security), strictement distincte des bases opérationnelles d’EQUIPMALL et de NENYO.'
        ]
      },
      {
        heading: '3. Propriété intellectuelle & Logos de partenaires',
        body: [
          'L’ensemble des marques, logos, textes, structures éditoriales et interfaces propres à HORIZONXPERT, EQUIPMALL et NENYO sont protégés par le droit de la propriété intellectuelle applicable.',
          'Conformément à la charte de transparence HORIZONXPERT, aucun logo de tiers, client, fournisseur ou institution n’est publié comme partenaire ou référence sans autorisation écrite préalable et relation formellement établie.'
        ]
      }
    ],
    privacySections: [
      {
        heading: '1. Catégories de données collectées et finalités',
        body: [
          'HORIZONXPERT collecte uniquement les données que vous fournissez volontairement via les formulaires du portail (contact, demande de devis /requests, espace investisseurs /invest, module crowdfunding /crowdfunding, newsletter ou création de compte) :'
        ],
        list: [
          { label: 'Identité & coordonnées', value: 'Nom, prénom, organisation, adresse e-mail, numéro de téléphone et pays.' },
          { label: 'Contenu des demandes', value: 'Besoin commercial, cahier des charges, intention de partenariat, d’investissement ou de contribution.' },
          { label: 'Données techniques minimales', value: 'Journaux de sécurité et contrôle anti-robot Cloudflare Turnstile nécessaires à la protection du portail.' }
        ]
      },
      {
        heading: '2. Cadre juridique, sous-traitants et transferts internationaux',
        body: [
          'Le traitement est conforme à la loi togolaise n° 2019-014 relative à la protection des données à caractère personnel ainsi qu’aux principes internationaux de minimisation et de sécurité (RGPD).',
          'Sous-traitants techniques : Cloudflare, Inc. (hébergement Workers, CDN, sécurité Turnstile) et Supabase, Inc. (base de données PostgreSQL et authentification). Ces prestataires opérant des infrastructures cloud internationales, les transferts techniques sont encadrés par chiffrement TLS en transit, contrôle d’accès strict (RLS) et engagements contractuels standards. Aucune donnée personnelle n’est vendue ni cédée à des tiers commerciaux.'
        ]
      },
      {
        heading: '3. Durées de conservation',
        body: ['Les données sont conservées uniquement pendant la durée nécessaire à leur finalité :'],
        list: [
          { label: 'Demandes commerciales, contact et devis', value: '3 ans à compter du dernier échange actif.' },
          { label: 'Dossiers partenaires, crowdfunding et investisseurs', value: 'Durée d’instruction du dossier augmentée de 3 ans.' },
          { label: 'Comptes utilisateurs (/account) et newsletter', value: 'Jusqu’à la demande de suppression ou de désinscription.' }
        ]
      },
      {
        heading: '4. Vos droits',
        body: [
          `Vous disposez d’un droit d’accès, de rectification, d’opposition et de suppression de vos données personnelles. Pour exercer ces droits, écrivez à ${HORIZONXPERT_CONTACT.email}.`
        ]
      }
    ],
    termsSections: [
      {
        heading: '1. Objet du portail HORIZONXPERT',
        body: [
          'Le portail HORIZONXPERT présente l’entreprise togolaise HORIZONXPERT, ses pôles d’activités (commerce, sourcing, équipements, services professionnels et multisectoriels), son portefeuille de projets classés par niveau de maturité et ses initiatives numériques EQUIPMALL et NENYO.'
        ]
      },
      {
        heading: '2. Clause commerciale — Demandes de prix et devis',
        highlight:
          'Une demande de prix ou de devis ne constitue pas une commande ; toute commande n’est ferme qu’après confirmation écrite.',
        body: [
          'Chaque demande transmise via /contact ou /requests fait l’objet d’une analyse et d’une qualification dédiées. Les prix, disponibilités, conditions de paiement et délais de livraison ne deviennent contractuels qu’à compter de l’émission d’un devis formel ou d’une confirmation écrite signée par HORIZONXPERT.'
        ]
      },
      {
        heading: '3. Projets, Crowdfunding et Espace Investisseurs',
        body: [
          'Les modules /projects, /crowdfunding et /invest présentent les projets avec leur statut de maturité réel et permettent d’exprimer un intérêt documenté ou une promesse de soutien. Aucune opération financière définitive, prise de participation ou collecte réglementée n’est conclue sans validation dédiée et accord écrit conforme aux règles applicables.',
          'Les plateformes externes EQUIPMALL et NENYO disposent de leurs propres environnements techniques et conditions d’utilisation.'
        ]
      },
      {
        heading: '4. Droit applicable',
        body: [
          'Les présentes Conditions Générales d’Utilisation sont régies par le droit de la République Togolaise et les Actes uniformes de l’OHADA.'
        ]
      }
    ]
  },
  en: {
    backHome: 'Back to home',
    tabs: { legal: 'Legal Notice', privacy: 'Privacy Policy', terms: 'Terms & Commercial Scope' },
    contactBtn: 'Contact us',
    meta: {
      legal: {
        eyebrow: 'COMPLIANCE & LEGAL IDENTIFICATION',
        title: 'Legal Notice',
        subtitle:
          'Official publisher details, Togo registration (2025), Cloudflare Workers & Supabase infrastructure, and intellectual property framework.'
      },
      privacy: {
        eyebrow: 'DATA PROTECTION · TOGO LAW 2019-014 & GDPR',
        title: 'Privacy Policy',
        subtitle:
          'Categories of data collected, technical sub-processors (Cloudflare, Supabase), retention periods, and how to exercise your rights.'
      },
      terms: {
        eyebrow: 'TERMS OF ACCESS & COMMERCIAL FRAMEWORK',
        title: 'Terms of Use',
        subtitle:
          'Rules governing the HORIZONXPERT portal, binding scope of quotes, and framework for Projects, Crowdfunding, and Investor spaces.'
      }
    },
    legalSections: [
      {
        heading: '1. Portal Publisher',
        body: [
          'This portal is published by HORIZONXPERT, a business registered in the Togolese Republic in 2025 (OHADA zone), operating in trade, sourcing, equipment, multisector services, and digital initiatives (EQUIPMALL and NENYO).'
        ],
        list: [
          { label: 'Company Name', value: 'HORIZONXPERT' },
          { label: 'Publication Director / Founder', value: 'Sefa Kossi Joseph ATTAH' },
          { label: 'RCCM', value: HORIZONXPERT_CONTACT.rccm },
          { label: 'Tax ID (NIF)', value: HORIZONXPERT_CONTACT.nif },
          { label: 'Address', value: HORIZONXPERT_CONTACT.address },
          { label: 'Phones', value: HORIZONXPERT_CONTACT.phones.map((p) => p.label).join(' · ') },
          { label: 'Official Email', value: HORIZONXPERT_CONTACT.email, href: `mailto:${HORIZONXPERT_CONTACT.email}` }
        ]
      },
      {
        heading: '2. Hosting & Technical Infrastructure',
        body: [
          'The HORIZONXPERT portal (https://horizonxpert-portal.phattah6.workers.dev/) is hosted and delivered via Cloudflare Workers (Cloudflare, Inc., San Francisco, CA, USA) with end-to-end HTTPS/TLS encryption and Cloudflare Turnstile bot protection.',
          'Form submissions, accounts, project records, and requests are stored in a dedicated Supabase PostgreSQL database with Row Level Security, strictly separated from EQUIPMALL and NENYO operational databases.'
        ]
      },
      {
        heading: '3. Intellectual Property & Partner Logos',
        body: [
          'All trademarks, logos, texts, and interfaces belonging to HORIZONXPERT, EQUIPMALL, and NENYO are protected under applicable intellectual property laws.',
          'Under HORIZONXPERT transparency rules, no third-party client, supplier, or institutional logo is published as a partner or endorsement without explicit prior written authorization.'
        ]
      }
    ],
    privacySections: [
      {
        heading: '1. Data Categories Collected & Purposes',
        body: [
          'HORIZONXPERT collects only the information you voluntarily submit through portal forms (contact, quote requests /requests, investor portal /invest, crowdfunding /crowdfunding, newsletter, or account registration):'
        ],
        list: [
          { label: 'Identity & Contact', value: 'Name, organization, email address, phone number, and country.' },
          { label: 'Request Details', value: 'Commercial needs, specifications, partnership, investment, or pledge intent.' },
          { label: 'Minimal Technical Data', value: 'Security logs and Cloudflare Turnstile verification required to protect the portal.' }
        ]
      },
      {
        heading: '2. Legal Framework, Sub-processors & International Transfers',
        body: [
          'Processing complies with Togolese Law No. 2019-014 on personal data protection and international data minimization and security principles (GDPR).',
          'Technical sub-processors: Cloudflare, Inc. (Workers hosting, CDN, Turnstile security) and Supabase, Inc. (PostgreSQL database and authentication). International cloud transfers are protected by TLS encryption in transit, strict Row Level Security, and standard contractual safeguards. Personal data is never sold to third parties.'
        ]
      },
      {
        heading: '3. Retention Periods',
        body: ['Personal data is retained only as long as necessary for its stated purpose:'],
        list: [
          { label: 'Commercial, contact & quote requests', value: '3 years from the last active interaction.' },
          { label: 'Partner, crowdfunding & investor files', value: 'Duration of file review plus 3 years.' },
          { label: 'User accounts (/account) & newsletter', value: 'Until account deletion or unsubscribe request.' }
        ]
      },
      {
        heading: '4. Your Rights',
        body: [
          `You have the right to access, rectify, object to, or delete your personal data at any time by writing to ${HORIZONXPERT_CONTACT.email}.`
        ]
      }
    ],
    termsSections: [
      {
        heading: '1. Purpose of the Portal',
        body: [
          'The HORIZONXPERT portal presents the Togolese company HORIZONXPERT, its business pillars (trade, sourcing, equipment, professional and multisector services), its maturity-classified project portfolio, and its digital platforms EQUIPMALL and NENYO.'
        ]
      },
      {
        heading: '2. Commercial Clause — Price Requests & Quotations',
        highlight:
          'A price inquiry or quotation request does not constitute an order; any order becomes firm only after written confirmation.',
        body: [
          'Every enquiry submitted via /contact or /requests is individually reviewed. Pricing, availability, payment terms, and delivery schedules become binding only upon formal quotation or written confirmation signed by HORIZONXPERT.'
        ]
      },
      {
        heading: '3. Projects, Crowdfunding & Investor Portal',
        body: [
          'The /projects, /crowdfunding, and /invest modules present projects with their actual maturity status and allow documented expressions of interest or pledges. No binding financial transaction, equity subscription, or regulated offering is finalized without dedicated review and written agreement.',
          'External platforms EQUIPMALL and NENYO operate under their own technical environments and terms.'
        ]
      },
      {
        heading: '4. Governing Law',
        body: ['These Terms of Use are governed by the laws of the Togolese Republic and the OHADA Uniform Acts.']
      }
    ]
  },
  es: {
    backHome: 'Volver al inicio',
    tabs: { legal: 'Aviso legal', privacy: 'Privacidad', terms: 'Términos y marco comercial' },
    contactBtn: 'Contactarnos',
    meta: {
      legal: {
        eyebrow: 'CUMPLIMIENTO E IDENTIFICACIÓN LEGAL',
        title: 'Aviso legal',
        subtitle:
          'Identificación oficial del editor, registro en Togo (2025), alojamiento en Cloudflare Workers y Supabase, y propiedad intelectual.'
      },
      privacy: {
        eyebrow: 'PROTECCIÓN DE DATOS · LEY N° 2019-014 (TOGO) Y RGPD',
        title: 'Política de privacidad',
        subtitle:
          'Categorías de datos recopilados, subencargados técnicos (Cloudflare, Supabase), plazos de conservación y ejercicio de sus derechos.'
      },
      terms: {
        eyebrow: 'CONDICIONES DE ACCESO Y MARCO COMERCIAL',
        title: 'Condiciones Generales de Uso (CGU)',
        subtitle:
          'Reglas de uso del portal HORIZONXPERT, alcance de las solicitudes de presupuesto y marco de Proyectos, Crowdfunding e Inversores.'
      }
    },
    legalSections: [
      {
        heading: '1. Editor del portal',
        body: [
          'Este sitio es editado por HORIZONXPERT, empresa registrada en la República Togolesa en 2025 (espacio OHADA), dedicada al comercio, abastecimiento, equipos, servicios multisectoriales y proyectos digitales (EQUIPMALL y NENYO).'
        ],
        list: [
          { label: 'Razón social', value: 'HORIZONXPERT' },
          { label: 'Director de publicación / Fundador', value: 'Sefa Kossi Joseph ATTAH' },
          { label: 'RCCM', value: HORIZONXPERT_CONTACT.rccm },
          { label: 'NIF', value: HORIZONXPERT_CONTACT.nif },
          { label: 'Dirección', value: HORIZONXPERT_CONTACT.address },
          { label: 'Teléfonos', value: HORIZONXPERT_CONTACT.phones.map((p) => p.label).join(' · ') },
          { label: 'Correo oficial', value: HORIZONXPERT_CONTACT.email, href: `mailto:${HORIZONXPERT_CONTACT.email}` }
        ]
      },
      {
        heading: '2. Alojamiento e infraestructura técnica',
        body: [
          'El portal HORIZONXPERT (https://horizonxpert-portal.phattah6.workers.dev/) está alojado en Cloudflare Workers (Cloudflare, Inc., EE. UU.) con cifrado HTTPS/TLS y protección anti-bots Cloudflare Turnstile.',
          'Los formularios, cuentas y solicitudes se almacenan en una base de datos dedicada en Supabase (PostgreSQL con Row Level Security), separada de las bases operativas de EQUIPMALL y NENYO.'
        ]
      },
      {
        heading: '3. Propiedad intelectual y logotipos de terceros',
        body: [
          'Las marcas, logotipos, textos e interfaces de HORIZONXPERT, EQUIPMALL y NENYO están protegidos por la normativa de propiedad intelectual.',
          'Ningún logotipo de terceros, clientes, proveedores o instituciones se publica como socio sin autorización escrita previa.'
        ]
      }
    ],
    privacySections: [
      {
        heading: '1. Datos recopilados y finalidades',
        body: [
          'Recopilamos únicamente los datos que usted proporciona voluntariamente en los formularios (contacto, solicitudes /requests, inversores /invest, crowdfunding /crowdfunding, boletín o cuenta):'
        ],
        list: [
          { label: 'Identidad y contacto', value: 'Nombre, organización, correo electrónico, teléfono y país.' },
          { label: 'Contenido de la solicitud', value: 'Necesidad comercial, especificaciones, interés de colaboración o inversión.' },
          { label: 'Datos técnicos mínimos', value: 'Registros de seguridad y verificación Cloudflare Turnstile.' }
        ]
      },
      {
        heading: '2. Marco legal, subencargados y transferencias internacionales',
        body: [
          'El tratamiento cumple la ley togolesa n° 2019-014 de protección de datos personales y los principios internacionales de minimización (RGPD).',
          'Subencargados técnicos: Cloudflare, Inc. y Supabase, Inc. Las transferencias técnicas internacionales cuentan con cifrado TLS, control RLS y garantías contractuales estándar. Nunca vendemos datos personales.'
        ]
      },
      {
        heading: '3. Plazos de conservación',
        body: ['Conservamos los datos solo durante el tiempo necesario para cada finalidad:'],
        list: [
          { label: 'Solicitudes comerciales y presupuestos', value: '3 años desde el último contacto activo.' },
          { label: 'Expedientes de socios, crowdfunding e inversores', value: 'Duración de la evaluación más 3 años.' },
          { label: 'Cuentas de usuario (/account) y boletín', value: 'Hasta la solicitud de eliminación o baja.' }
        ]
      },
      {
        heading: '4. Sus derechos',
        body: [
          `Puede ejercer sus derechos de acceso, rectificación, oposición y supresión escribiendo a ${HORIZONXPERT_CONTACT.email}.`
        ]
      }
    ],
    termsSections: [
      {
        heading: '1. Objeto del portal',
        body: [
          'El portal presenta la empresa togolesa HORIZONXPERT, sus actividades multisectoriales, su cartera de proyectos por nivel de madurez y sus plataformas digitales EQUIPMALL y NENYO.'
        ]
      },
      {
        heading: '2. Cláusula comercial — Solicitudes de precio y presupuestos',
        highlight:
          'Una solicitud de precio o presupuesto no constituye un pedido; todo pedido solo es firme tras confirmación escrita.',
        body: [
          'Cada solicitud enviada mediante /contact o /requests se evalúa de forma individual. Ningún precio, plazo o compromiso de entrega es vinculante sin cotización formal o confirmación escrita de HORIZONXPERT.'
        ]
      },
      {
        heading: '3. Proyectos, Crowdfunding e Inversores',
        body: [
          'Los módulos /projects, /crowdfunding e /invest permiten expresar un interés documentado; ninguna operación financiera o suscripción se formaliza sin revisión dedicada y contrato escrito.'
        ]
      },
      {
        heading: '4. Ley aplicable',
        body: ['Estas condiciones se rigen por la legislación de la República Togolesa y los Actos Uniformes de la OHADA.']
      }
    ]
  },
  pt: {
    backHome: 'Voltar ao início',
    tabs: { legal: 'Aviso legal', privacy: 'Privacidade', terms: 'Termos e quadro comercial' },
    contactBtn: 'Fale conosco',
    meta: {
      legal: {
        eyebrow: 'CONFORMIDADE E IDENTIFICAÇÃO LEGAL',
        title: 'Aviso legal',
        subtitle:
          'Identificação oficial do editor, registro no Togo (2025), hospedagem Cloudflare Workers e Supabase e propriedade intelectual.'
      },
      privacy: {
        eyebrow: 'PROTEÇÃO DE DADOS · LEI N° 2019-014 (TOGO) E RGPD',
        title: 'Política de privacidade',
        subtitle:
          'Categorias de dados coletados, subcontratados técnicos (Cloudflare, Supabase), prazos de retenção e exercício dos seus direitos.'
      },
      terms: {
        eyebrow: 'CONDIÇÕES DE ACESSO E QUADRO COMERCIAL',
        title: 'Termos Gerais de Uso (CGU)',
        subtitle:
          'Regras de uso do portal HORIZONXPERT, alcance de pedidos de orçamento e enquadramento de Projetos, Crowdfunding e Investidores.'
      }
    },
    legalSections: [
      {
        heading: '1. Editor do portal',
        body: [
          'Este portal é editado pela HORIZONXPERT, empresa registrada na República Togolesa em 2025 (espaço OHADA), atuando em comércio, sourcing, equipamentos, serviços multissetoriais e projetos digitais (EQUIPMALL e NENYO).'
        ],
        list: [
          { label: 'Denominação', value: 'HORIZONXPERT' },
          { label: 'Diretor de publicação / Fundador', value: 'Sefa Kossi Joseph ATTAH' },
          { label: 'RCCM', value: HORIZONXPERT_CONTACT.rccm },
          { label: 'NIF', value: HORIZONXPERT_CONTACT.nif },
          { label: 'Endereço', value: HORIZONXPERT_CONTACT.address },
          { label: 'Telefones', value: HORIZONXPERT_CONTACT.phones.map((p) => p.label).join(' · ') },
          { label: 'E-mail oficial', value: HORIZONXPERT_CONTACT.email, href: `mailto:${HORIZONXPERT_CONTACT.email}` }
        ]
      },
      {
        heading: '2. Hospedagem e infraestrutura técnica',
        body: [
          'O portal HORIZONXPERT (https://horizonxpert-portal.phattah6.workers.dev/) é hospedado na Cloudflare Workers (Cloudflare, Inc., EUA) com criptografia HTTPS/TLS e proteção Cloudflare Turnstile.',
          'Formulários, contas e solicitações são armazenados em instância dedicada do Supabase (PostgreSQL com Row Level Security), separada das bases operacionais de EQUIPMALL e NENYO.'
        ]
      },
      {
        heading: '3. Propriedade intelectual e logotipos de parceiros',
        body: [
          'Marcas, logotipos, textos e interfaces da HORIZONXPERT, EQUIPMALL e NENYO são protegidos por lei.',
          'Nenhum logotipo de terceiros, clientes, fornecedores ou instituições é publicado como parceiro sem autorização prévia por escrito.'
        ]
      }
    ],
    privacySections: [
      {
        heading: '1. Dados coletados e finalidades',
        body: [
          'Coletamos apenas os dados enviados voluntariamente por meio dos formulários (contato, pedidos /requests, investidores /invest, crowdfunding /crowdfunding, newsletter ou conta):'
        ],
        list: [
          { label: 'Identidade e contato', value: 'Nome, organização, e-mail, telefone e país.' },
          { label: 'Conteúdo da solicitação', value: 'Demanda comercial, especificações, intenção de parceria ou investimento.' },
          { label: 'Dados técnicos mínimos', value: 'Logs de segurança e verificação Cloudflare Turnstile.' }
        ]
      },
      {
        heading: '2. Marco legal, subcontratados e transferências internacionais',
        body: [
          'O tratamento cumpre a lei togolesa n° 2019-014 de proteção de dados pessoais e os princípios internacionais de minimização (RGPD).',
          'Subcontratados técnicos: Cloudflare, Inc. e Supabase, Inc. Transferências internacionais são protegidas por criptografia TLS, controle RLS e salvaguardas contratuais padrão. Dados pessoais nunca são vendidos.'
        ]
      },
      {
        heading: '3. Prazos de conservação',
        body: ['Os dados são mantidos apenas pelo prazo necessário à sua finalidade:'],
        list: [
          { label: 'Solicitações comerciais e orçamentos', value: '3 anos após o último contato ativo.' },
          { label: 'Dossiês de parceiros, crowdfunding e investidores', value: 'Duração da análise acrescida de 3 anos.' },
          { label: 'Contas de usuário (/account) e newsletter', value: 'Até o pedido de exclusão ou descadastramento.' }
        ]
      },
      {
        heading: '4. Seus direitos',
        body: [
          `Você pode solicitar acesso, retificação, oposição ou exclusão de seus dados escrevendo para ${HORIZONXPERT_CONTACT.email}.`
        ]
      }
    ],
    termsSections: [
      {
        heading: '1. Objeto do portal',
        body: [
          'O portal apresenta a empresa togolesa HORIZONXPERT, suas áreas de atuação multissetoriais, seu portfólio de projetos por maturidade e as plataformas digitais EQUIPMALL e NENYO.'
        ]
      },
      {
        heading: '2. Cláusula comercial — Pedidos de preço e orçamentos',
        highlight:
          'Um pedido de preço ou orçamento não constitui um pedido firme; qualquer pedido só é vinculativo após confirmação por escrito.',
        body: [
          'Toda solicitação enviada via /contact ou /requests passa por análise individual. Preços, prazos e condições só vinculam as partes após orçamento formal ou confirmação escrita da HORIZONXPERT.'
        ]
      },
      {
        heading: '3. Projetos, Crowdfunding e Investidores',
        body: [
          'Os módulos /projects, /crowdfunding e /invest permitem manifestar interesse documentado; nenhuma operação financeira ou captação é concluída sem validação específica e contrato escrito.'
        ]
      },
      {
        heading: '4. Lei aplicável',
        body: ['Estes termos são regidos pela legislação da República Togolesa e pelos Atos Uniformes da OHADA.']
      }
    ]
  }
};

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const { locale } = useLanguage();
  const lang = resolveLang4(locale);
  const copy = LEGAL_COPY[lang];
  const meta = copy.meta[kind];
  const Icon = kind === 'legal' ? Scale : kind === 'privacy' ? ShieldCheck : FileText;

  return (
    <div className="hx-legal-page">
      <section className="section" style={{ background: '#071B3A', color: '#fff', padding: '44px 0 36px' }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: '#cbd5e1',
              fontSize: 14,
              textDecoration: 'none',
              marginBottom: 16
            }}
          >
            <ArrowLeft size={15} /> {copy.backHome}
          </Link>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              color: '#C8943E',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.08em'
            }}
          >
            <Icon size={16} /> <span>{meta.eyebrow}</span>
          </div>
          <h1 style={{ color: '#fff', margin: '10px 0 10px', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
            {meta.title}
          </h1>
          <p style={{ color: '#cbd5e1', margin: 0, maxWidth: 700 }}>{meta.subtitle}</p>
        </div>
      </section>

      <section className="section" style={{ background: '#F7F5EF', padding: '36px 0 56px' }}>
        <div className="container" style={{ maxWidth: 900, display: 'grid', gap: 20 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to="/mentions-legales" className={kind === 'legal' ? 'button button-small' : 'button button-small button-ghost'}>
              {copy.tabs.legal}
            </Link>
            <Link to="/confidentialite" className={kind === 'privacy' ? 'button button-small' : 'button button-small button-ghost'}>
              {copy.tabs.privacy}
            </Link>
            <Link to="/cgu" className={kind === 'terms' ? 'button button-small' : 'button button-small button-ghost'}>
              {copy.tabs.terms}
            </Link>
          </div>

          {kind === 'legal' && (
            <article className="hx-legal-card" style={{ borderColor: '#E4E8ED' }}>
              {copy.legalSections.map((sec) => (
                <div key={sec.heading} style={{ marginBottom: 22 }}>
                  <h2 style={{ color: '#071B3A' }}>{sec.heading}</h2>
                  {sec.body.map((p, idx) => (
                    <p key={idx} style={{ color: '#34445A' }}>
                      {p}
                    </p>
                  ))}
                  {sec.list && (
                    <ul>
                      {sec.list.map((item) => (
                        <li key={item.label} style={{ color: '#34445A' }}>
                          <strong style={{ color: '#071B3A' }}>{item.label} :</strong>{' '}
                          {item.href ? <a href={item.href}>{item.value}</a> : item.value}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>
          )}

          {kind === 'privacy' && (
            <article className="hx-legal-card" style={{ borderColor: '#E4E8ED' }}>
              {copy.privacySections.map((sec) => (
                <div key={sec.heading} style={{ marginBottom: 22 }}>
                  <h2 style={{ color: '#071B3A' }}>{sec.heading}</h2>
                  {sec.body.map((p, idx) => (
                    <p key={idx} style={{ color: '#34445A' }}>
                      {p}
                    </p>
                  ))}
                  {sec.list && (
                    <ul>
                      {sec.list.map((item) => (
                        <li key={item.label} style={{ color: '#34445A' }}>
                          <strong style={{ color: '#071B3A' }}>{item.label} :</strong> {item.value}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>
          )}

          {kind === 'terms' && (
            <article className="hx-legal-card" style={{ borderColor: '#E4E8ED' }}>
              {copy.termsSections.map((sec) => (
                <div key={sec.heading} style={{ marginBottom: 22 }}>
                  <h2 style={{ color: '#071B3A' }}>{sec.heading}</h2>
                  {sec.highlight && (
                    <div
                      style={{
                        background: '#F7F5EF',
                        borderLeft: '4px solid #C8943E',
                        padding: '12px 16px',
                        borderRadius: 8,
                        color: '#071B3A',
                        fontWeight: 700,
                        margin: '10px 0 12px'
                      }}
                    >
                      {sec.highlight}
                    </div>
                  )}
                  {sec.body.map((p, idx) => (
                    <p key={idx} style={{ color: '#34445A' }}>
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </article>
          )}

          <div
            className="hx-legal-card"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 16,
              alignItems: 'center',
              justifyContent: 'space-between',
              borderColor: '#E4E8ED'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 14, color: '#34445A' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Building2 size={16} color="#087A5B" /> RCCM {HORIZONXPERT_CONTACT.rccm}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Globe size={16} color="#087A5B" /> NIF {HORIZONXPERT_CONTACT.nif}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Mail size={16} color="#087A5B" /> {HORIZONXPERT_CONTACT.email}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Phone size={16} color="#087A5B" /> {HORIZONXPERT_CONTACT.phones[0].label}
              </span>
            </div>
            <Link to="/contact" className="button button-small">
              {copy.contactBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
