import {useCallback,useEffect,useState,type FormEvent} from 'react';
import {
  ExternalLink,Globe2,LoaderCircle,LockKeyhole,
  Pencil,Plus,RefreshCw,Save,X
} from 'lucide-react';
import {supabase} from '../lib/supabase';
import '../admin-ecosystems.css';

type EcosystemStatus = 'planned'|'in_development'|'active'|'paused';

type Ecosystem = {
  id:string;
  slug:string;
  name:string;
  description:string;
  primary_domain:string|null;
  status:EcosystemStatus;
  created_at:string;
  updated_at:string;
};

type FormState = {
  name:string;
  slug:string;
  description:string;
  primary_domain:string;
  status:EcosystemStatus;
};

type Copy = {
  title:string; intro:string; name:string; slug:string;
  domain:string; description:string; status:string;
  add:string; save:string; edit:string; cancel:string;
  refresh:string; empty:string; readOnly:string;
  created:string; updated:string; invalidSlug:string;
  required:string; noConnection:string; loading:string;
  statuses:Record<EcosystemStatus,string>;
};

const COPY:Record<string,Copy> = {
  fr:{
    title:'Registre des écosystèmes',
    intro:'Gérez les plateformes numériques de HORIZONXPERT depuis votre administration centrale.',
    name:'Nom de la plateforme',slug:'Identifiant technique',
    domain:'Domaine principal',description:'Description',
    status:'Statut',add:'Ajouter un écosystème',
    save:'Enregistrer',edit:'Modifier',cancel:'Annuler',
    refresh:'Actualiser',empty:'Aucun écosystème enregistré.',
    readOnly:'Mode consultation : seul le Super Administrateur peut modifier le registre.',
    created:'Écosystème enregistré.',updated:'Modifications enregistrées.',
    invalidSlug:'Utilisez uniquement des lettres minuscules, des chiffres et des tirets dans l’identifiant.',
    required:'Le nom et l’identifiant sont obligatoires.',
    noConnection:'Connexion Supabase indisponible.',
    loading:'Chargement du registre...',
    statuses:{
      planned:'Prévu',
      in_development:'En développement',
      active:'Actif',
      paused:'En pause'
    }
  },
  en:{
    title:'Ecosystem registry',
    intro:'Manage HORIZONXPERT digital platforms from the central administration.',
    name:'Platform name',slug:'Technical identifier',
    domain:'Primary domain',description:'Description',
    status:'Status',add:'Add an ecosystem',
    save:'Save',edit:'Edit',cancel:'Cancel',
    refresh:'Refresh',empty:'No ecosystem registered.',
    readOnly:'Read-only mode: only the Super Administrator can modify the registry.',
    created:'Ecosystem registered.',updated:'Changes saved.',
    invalidSlug:'Use lowercase letters, numbers and hyphens only.',
    required:'Name and identifier are required.',
    noConnection:'Supabase connection unavailable.',
    loading:'Loading registry...',
    statuses:{
      planned:'Planned',
      in_development:'In development',
      active:'Active',
      paused:'Paused'
    }
  },
  es:{
    title:'Registro de ecosistemas',intro:'Gestione las plataformas digitales de HORIZONXPERT.',
    name:'Nombre de la plataforma',slug:'Identificador técnico',
    domain:'Dominio principal',description:'Descripción',status:'Estado',
    add:'Añadir ecosistema',save:'Guardar',edit:'Editar',cancel:'Cancelar',
    refresh:'Actualizar',empty:'No hay ecosistemas registrados.',
    readOnly:'Solo el Superadministrador puede modificar el registro.',
    created:'Ecosistema registrado.',updated:'Cambios guardados.',
    invalidSlug:'Use letras minúsculas, números y guiones.',
    required:'El nombre y el identificador son obligatorios.',
    noConnection:'Conexión Supabase no disponible.',loading:'Cargando...',
    statuses:{planned:'Previsto',in_development:'En desarrollo',active:'Activo',paused:'En pausa'}
  },
  pt:{
    title:'Registo de ecossistemas',intro:'Gira as plataformas digitais da HORIZONXPERT.',
    name:'Nome da plataforma',slug:'Identificador técnico',
    domain:'Domínio principal',description:'Descrição',status:'Estado',
    add:'Adicionar ecossistema',save:'Guardar',edit:'Editar',cancel:'Cancelar',
    refresh:'Atualizar',empty:'Nenhum ecossistema registado.',
    readOnly:'Apenas o Super Administrador pode alterar o registo.',
    created:'Ecossistema registado.',updated:'Alterações guardadas.',
    invalidSlug:'Utilize letras minúsculas, números e hífenes.',
    required:'O nome e o identificador são obrigatórios.',
    noConnection:'Ligação Supabase indisponível.',loading:'A carregar...',
    statuses:{planned:'Planeado',in_development:'Em desenvolvimento',active:'Ativo',paused:'Em pausa'}
  },
  zh:{
    title:'数字生态系统登记',intro:'从中央管理后台管理 HORIZONXPERT 数字平台。',
    name:'平台名称',slug:'技术标识',domain:'主域名',
    description:'描述',status:'状态',add:'添加生态系统',
    save:'保存',edit:'编辑',cancel:'取消',refresh:'刷新',
    empty:'尚未登记生态系统。',readOnly:'仅超级管理员可以修改登记信息。',
    created:'生态系统已登记。',updated:'修改已保存。',
    invalidSlug:'仅使用小写字母、数字和连字符。',
    required:'平台名称和标识为必填项。',
    noConnection:'Supabase 连接不可用。',loading:'正在加载...',
    statuses:{planned:'计划中',in_development:'开发中',active:'运行中',paused:'已暂停'}
  },
  hi:{
    title:'इकोसिस्टम रजिस्टर',intro:'केंद्रीय प्रशासन से HORIZONXPERT के डिजिटल प्लेटफॉर्म प्रबंधित करें।',
    name:'प्लेटफॉर्म का नाम',slug:'तकनीकी पहचान',domain:'मुख्य डोमेन',
    description:'विवरण',status:'स्थिति',add:'इकोसिस्टम जोड़ें',
    save:'सहेजें',edit:'संपादित करें',cancel:'रद्द करें',refresh:'रीफ्रेश',
    empty:'कोई इकोसिस्टम पंजीकृत नहीं है।',
    readOnly:'केवल सुपर एडमिनिस्ट्रेटर रजिस्टर बदल सकता है।',
    created:'इकोसिस्टम पंजीकृत।',updated:'बदलाव सहेजे गए।',
    invalidSlug:'केवल छोटे अक्षर, अंक और हाइफ़न उपयोग करें।',
    required:'नाम और पहचान आवश्यक हैं।',
    noConnection:'Supabase कनेक्शन उपलब्ध नहीं है।',loading:'लोड हो रहा है...',
    statuses:{planned:'नियोजित',in_development:'विकास में',active:'सक्रिय',paused:'रुका हुआ'}
  },
  ar:{
    title:'سجل الأنظمة الرقمية',intro:'إدارة منصات HORIZONXPERT الرقمية من الإدارة المركزية.',
    name:'اسم المنصة',slug:'المعرّف التقني',domain:'النطاق الرئيسي',
    description:'الوصف',status:'الحالة',add:'إضافة نظام رقمي',
    save:'حفظ',edit:'تعديل',cancel:'إلغاء',refresh:'تحديث',
    empty:'لا توجد أنظمة مسجلة.',readOnly:'يمكن للمسؤول الأعلى فقط تعديل السجل.',
    created:'تم تسجيل النظام.',updated:'تم حفظ التعديلات.',
    invalidSlug:'استخدم الأحرف الصغيرة والأرقام والشرطات فقط.',
    required:'الاسم والمعرّف مطلوبان.',
    noConnection:'اتصال Supabase غير متاح.',loading:'جارٍ التحميل...',
    statuses:{planned:'مخطط',in_development:'قيد التطوير',active:'نشط',paused:'متوقف'}
  },
  ja:{
    title:'エコシステム登録簿',intro:'中央管理画面からHORIZONXPERTのデジタルプラットフォームを管理します。',
    name:'プラットフォーム名',slug:'技術識別子',domain:'メインドメイン',
    description:'説明',status:'ステータス',add:'エコシステムを追加',
    save:'保存',edit:'編集',cancel:'キャンセル',refresh:'更新',
    empty:'登録されたエコシステムはありません。',
    readOnly:'登録簿を変更できるのはスーパー管理者のみです。',
    created:'登録しました。',updated:'変更を保存しました。',
    invalidSlug:'小文字、数字、ハイフンのみ使用してください。',
    required:'名前と識別子は必須です。',
    noConnection:'Supabaseに接続できません。',loading:'読み込み中...',
    statuses:{planned:'予定',in_development:'開発中',active:'稼働中',paused:'一時停止'}
  },
  ru:{
    title:'Реестр экосистем',intro:'Управление цифровыми платформами HORIZONXPERT из центральной панели.',
    name:'Название платформы',slug:'Технический идентификатор',
    domain:'Основной домен',description:'Описание',status:'Статус',
    add:'Добавить экосистему',save:'Сохранить',edit:'Изменить',
    cancel:'Отмена',refresh:'Обновить',empty:'Экосистемы не зарегистрированы.',
    readOnly:'Изменять реестр может только суперадминистратор.',
    created:'Экосистема зарегистрирована.',updated:'Изменения сохранены.',
    invalidSlug:'Используйте только строчные буквы, цифры и дефисы.',
    required:'Название и идентификатор обязательны.',
    noConnection:'Подключение Supabase недоступно.',loading:'Загрузка...',
    statuses:{planned:'Запланировано',in_development:'В разработке',active:'Активна',paused:'Приостановлена'}
  },
  he:{
    title:'מרשם המערכות הדיגיטליות',intro:'ניהול הפלטפורמות הדיגיטליות של HORIZONXPERT.',
    name:'שם הפלטפורמה',slug:'מזהה טכני',domain:'דומיין ראשי',
    description:'תיאור',status:'סטטוס',add:'הוספת מערכת',
    save:'שמירה',edit:'עריכה',cancel:'ביטול',refresh:'רענון',
    empty:'לא נרשמו מערכות.',readOnly:'רק מנהל-העל יכול לשנות את המרשם.',
    created:'המערכת נרשמה.',updated:'השינויים נשמרו.',
    invalidSlug:'יש להשתמש באותיות קטנות, מספרים ומקפים בלבד.',
    required:'שם ומזהה הם שדות חובה.',
    noConnection:'חיבור Supabase אינו זמין.',loading:'טוען...',
    statuses:{planned:'מתוכנן',in_development:'בפיתוח',active:'פעיל',paused:'מושהה'}
  }
};

const EMPTY_FORM:FormState = {
  name:'',
  slug:'',
  description:'',
  primary_domain:'',
  status:'planned'
};

function externalUrl(value:string|null) {
  if(!value) return null;
  const candidate = /^https?:\/\//i.test(value)
    ? value
    : `https://${value}`;
  try {
    const url = new URL(candidate);
    return ['http:','https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export default function AdminEcosystemManager({
  locale,
  canManage
}:{locale:string;canManage:boolean}) {
  const c = COPY[locale] || COPY.en;

  const [items,setItems] = useState<Ecosystem[]>([]);
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [editingId,setEditingId] = useState<string|null>(null);
  const [form,setForm] = useState<FormState>(EMPTY_FORM);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');

  const load = useCallback(async()=>{
    if(!supabase) {
      setError(c.noConnection);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    const {data, error:queryError} = await supabase
      .from('hx_ecosystems')
      .select('id,slug,name,description,primary_domain,status,created_at,updated_at')
      .order('created_at',{ascending:true});

    if(queryError) {
      setError(queryError.message);
      setItems([]);
    } else {
      setItems((data || []) as Ecosystem[]);
    }
    setLoading(false);
  },[c]);

  useEffect(()=>{
    void load();
  },[load]);

  function resetForm() {
    setEditingId(null);
    setForm({...EMPTY_FORM});
    setError('');
    setNotice('');
  }

  function editItem(item:Ecosystem) {
    setEditingId(item.id);
    setForm({
      name:item.name,
      slug:item.slug,
      description:item.description || '',
      primary_domain:item.primary_domain || '',
      status:item.status
    });
    setError('');
    setNotice('');
  }

  async function save(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!supabase || !canManage || saving) return;

    const name = form.name.trim();
    const slug = form.slug.trim().toLowerCase().replace(/\s+/g,'-');

    if(!name || !slug) {
      setError(c.required);
      return;
    }

    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setError(c.invalidSlug);
      return;
    }

    setSaving(true);
    setError('');
    setNotice('');

    const payload = {
      name,
      slug,
      description:form.description.trim(),
      primary_domain:form.primary_domain.trim() || null,
      status:form.status
    };

    let saveError:null|{message:string} = null;

    if(editingId) {
      const result = await supabase
        .from('hx_ecosystems')
        .update(payload)
        .eq('id',editingId);
      saveError = result.error;
    } else {
      const result = await supabase
        .from('hx_ecosystems')
        .insert(payload);
      saveError = result.error;
    }

    if(saveError) {
      setError(saveError.message);
    } else {
      setNotice(editingId ? c.updated : c.created);
      setEditingId(null);
      setForm({...EMPTY_FORM});
      await load();
    }

    setSaving(false);
  }

  return (
    <section className="hx-admin-data-panel hx-ecosystem-manager">
      <div className="hx-admin-section-heading">
        <div>
          <span className="hx-admin-kicker">HORIZONXPERT / DIGITAL PLATFORMS</span>
          <h2>{c.title}</h2>
        </div>
        <span className="hx-admin-count">{items.length}</span>
      </div>

      <p className="hx-admin-muted">{c.intro}</p>

      {!canManage&&(
        <div className="hx-ecosystem-readonly">
          <LockKeyhole size={18}/>
          <span>{c.readOnly}</span>
        </div>
      )}

      {error&&<p className="hx-admin-error" role="alert">{error}</p>}
      {notice&&<p className="hx-admin-success" role="status">{notice}</p>}

      {canManage&&(
        <form className="hx-ecosystem-form" onSubmit={save}>
          <div className="hx-ecosystem-form-heading">
            <strong>{editingId ? c.edit : c.add}</strong>
            {editingId&&(
              <button type="button" className="hx-ecosystem-cancel" onClick={resetForm}>
                <X size={15}/>{c.cancel}
              </button>
            )}
          </div>

          <div className="hx-ecosystem-fields">
            <label>
              {c.name}
              <input
                value={form.name}
                onChange={e=>setForm({...form,name:e.target.value})}
                maxLength={120}
                required
              />
            </label>

            <label>
              {c.slug}
              <input
                value={form.slug}
                onChange={e=>setForm({...form,slug:e.target.value})}
                maxLength={80}
                placeholder="equipmall"
                required
              />
            </label>

            <label>
              {c.domain}
              <input
                value={form.primary_domain}
                onChange={e=>setForm({...form,primary_domain:e.target.value})}
                maxLength={255}
                placeholder="https://example.com"
              />
            </label>

            <label>
              {c.status}
              <select
                value={form.status}
                onChange={e=>setForm({...form,status:e.target.value as EcosystemStatus})}
              >
                <option value="planned">{c.statuses.planned}</option>
                <option value="in_development">{c.statuses.in_development}</option>
                <option value="active">{c.statuses.active}</option>
                <option value="paused">{c.statuses.paused}</option>
              </select>
            </label>

            <label className="hx-ecosystem-description">
              {c.description}
              <textarea
                value={form.description}
                onChange={e=>setForm({...form,description:e.target.value})}
                rows={3}
                maxLength={1000}
              />
            </label>
          </div>

          <button className="hx-admin-primary" type="submit" disabled={saving}>
            {saving
              ? <LoaderCircle className="hx-spin" size={17}/>
              : editingId ? <Save size={17}/> : <Plus size={17}/>}
            {saving ? '...' : editingId ? c.save : c.add}
          </button>
        </form>
      )}

      <div className="hx-ecosystem-list-heading">
        <strong>{c.title}</strong>
        <button
          type="button"
          className="hx-ecosystem-refresh"
          onClick={()=>void load()}
          disabled={loading}
        >
          {loading
            ? <LoaderCircle className="hx-spin" size={15}/>
            : <RefreshCw size={15}/>}
          {c.refresh}
        </button>
      </div>

      {loading ? (
        <p className="hx-admin-muted">{c.loading}</p>
      ) : items.length===0 ? (
        <p className="hx-admin-empty">{c.empty}</p>
      ) : (
        <div className="hx-ecosystem-grid">
          {items.map(item=>{
            const url = externalUrl(item.primary_domain);
            return (
              <article className="hx-ecosystem-card" key={item.id}>
                <div className="hx-ecosystem-card-top">
                  <span className="hx-ecosystem-icon"><Globe2 size={21}/></span>
                  <span className={`hx-ecosystem-status status-${item.status}`}>
                    {c.statuses[item.status]}
                  </span>
                </div>

                <h3>{item.name}</h3>
                <code>{item.slug}</code>
                <p>{item.description || '—'}</p>

                {item.primary_domain&&(
                  <div className="hx-ecosystem-domain">
                    {url ? (
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        {item.primary_domain}<ExternalLink size={14}/>
                      </a>
                    ) : item.primary_domain}
                  </div>
                )}

                {canManage&&(
                  <button
                    type="button"
                    className="hx-ecosystem-edit"
                    onClick={()=>editItem(item)}
                  >
                    <Pencil size={15}/>{c.edit}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
