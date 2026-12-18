import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { LoaderCircle, RefreshCw, ShieldCheck, UserPlus } from 'lucide-react';
import type { LocaleCode } from '../lib/hxTranslations';
import { adminTranslations, type AdminRole } from '../lib/adminTranslations';
import { supabase } from '../lib/supabase';
import AdminRoleAssignmentManager from './AdminRoleAssignmentManager';

type DirectoryUser = {
  user_id: string;
  email: string;
  full_name: string;
  created_at: string;
  last_sign_in_at: string | null;
  admin_role: AdminRole | null;
  admin_status: 'active' | 'suspended' | null;
};

type AdminManagerCopy = {
  title: string;
  description: string;
  account: string;
  choose: string;
  fullName: string;
  noRole: string;
  directory: string;
  lastSignIn: string;
  never: string;
  save: string;
  saving: string;
  saved: string;
  loading: string;
  noAccounts: string;
  noSupabase: string;
  loadError: string;
};

const managerCopy: Record<string, AdminManagerCopy> = {
  fr: {
    title: 'Gestion des administrateurs',
    description: 'Attribuez des rôles aux comptes déjà enregistrés dans Supabase Auth. La création et l’invitation de nouveaux comptes seront ajoutées séparément.',
    account: 'Compte utilisateur',
    choose: 'Sélectionner un compte',
    fullName: 'Nom complet',
    noRole: 'Aucun rôle attribué',
    directory: 'Annuaire des comptes',
    lastSignIn: 'Dernière connexion',
    never: 'Jamais',
    save: 'Enregistrer le profil',
    saving: 'Enregistrement...',
    saved: 'Profil administrateur enregistré avec succès.',
    loading: 'Chargement des comptes...',
    noAccounts: 'Aucun compte disponible.',
    noSupabase: 'Connexion Supabase indisponible.',
    loadError: 'Impossible de récupérer les comptes.'
  },
  en: {
    title: 'Administrator management',
    description: 'Assign roles to accounts already registered in Supabase Auth. New account creation and invitations will be added separately.',
    account: 'User account',
    choose: 'Select an account',
    fullName: 'Full name',
    noRole: 'No role assigned',
    directory: 'Account directory',
    lastSignIn: 'Last sign-in',
    never: 'Never',
    save: 'Save administrator profile',
    saving: 'Saving...',
    saved: 'Administrator profile saved successfully.',
    loading: 'Loading accounts...',
    noAccounts: 'No accounts available.',
    noSupabase: 'Supabase connection unavailable.',
    loadError: 'Unable to retrieve accounts.'
  },
  es: {
    title: 'Gestión de administradores',
    description: 'Asigne roles a las cuentas existentes en Supabase Auth. La creación de nuevas cuentas se añadirá por separado.',
    account: 'Cuenta de usuario',
    choose: 'Seleccionar una cuenta',
    fullName: 'Nombre completo',
    noRole: 'Sin rol asignado',
    directory: 'Directorio de cuentas',
    lastSignIn: 'Último acceso',
    never: 'Nunca',
    save: 'Guardar perfil',
    saving: 'Guardando...',
    saved: 'Perfil guardado correctamente.',
    loading: 'Cargando cuentas...',
    noAccounts: 'No hay cuentas disponibles.',
    noSupabase: 'Conexión Supabase no disponible.',
    loadError: 'No se pudieron recuperar las cuentas.'
  },
  pt: {
    title: 'Gestão de administradores',
    description: 'Atribua funções às contas existentes no Supabase Auth. A criação de novas contas será adicionada separadamente.',
    account: 'Conta do utilizador',
    choose: 'Selecionar uma conta',
    fullName: 'Nome completo',
    noRole: 'Sem função atribuída',
    directory: 'Diretório de contas',
    lastSignIn: 'Último acesso',
    never: 'Nunca',
    save: 'Guardar perfil',
    saving: 'A guardar...',
    saved: 'Perfil guardado com sucesso.',
    loading: 'A carregar contas...',
    noAccounts: 'Não existem contas disponíveis.',
    noSupabase: 'Ligação Supabase indisponível.',
    loadError: 'Não foi possível obter as contas.'
  },
  zh: {
    title: '管理员管理',
    description: '为 Supabase Auth 中已有的账户分配角色。新账户创建和邀请功能将另行添加。',
    account: '用户账户',
    choose: '选择账户',
    fullName: '姓名',
    noRole: '未分配角色',
    directory: '账户目录',
    lastSignIn: '最后登录',
    never: '从未登录',
    save: '保存管理员资料',
    saving: '正在保存...',
    saved: '管理员资料已保存。',
    loading: '正在加载账户...',
    noAccounts: '没有可用账户。',
    noSupabase: 'Supabase 连接不可用。',
    loadError: '无法获取账户。'
  },
  hi: {
    title: 'प्रशासक प्रबंधन',
    description: 'Supabase Auth में पहले से मौजूद खातों को भूमिकाएँ दें। नए खाते बनाने की सुविधा अलग से जोड़ी जाएगी।',
    account: 'उपयोगकर्ता खाता',
    choose: 'खाता चुनें',
    fullName: 'पूरा नाम',
    noRole: 'कोई भूमिका नहीं',
    directory: 'खाता सूची',
    lastSignIn: 'अंतिम लॉगिन',
    never: 'कभी नहीं',
    save: 'प्रोफ़ाइल सहेजें',
    saving: 'सहेजा जा रहा है...',
    saved: 'प्रशासक प्रोफ़ाइल सहेजी गई।',
    loading: 'खाते लोड हो रहे हैं...',
    noAccounts: 'कोई खाता उपलब्ध नहीं है।',
    noSupabase: 'Supabase कनेक्शन उपलब्ध नहीं है।',
    loadError: 'खाते प्राप्त नहीं किए जा सके।'
  },
  ar: {
    title: 'إدارة المسؤولين',
    description: 'تعيين الأدوار للحسابات الموجودة في Supabase Auth. ستتم إضافة إنشاء الحسابات الجديدة بشكل منفصل.',
    account: 'حساب المستخدم',
    choose: 'اختر حساباً',
    fullName: 'الاسم الكامل',
    noRole: 'لم يتم تعيين دور',
    directory: 'دليل الحسابات',
    lastSignIn: 'آخر تسجيل دخول',
    never: 'أبداً',
    save: 'حفظ ملف المسؤول',
    saving: 'جارٍ الحفظ...',
    saved: 'تم حفظ ملف المسؤول بنجاح.',
    loading: 'جارٍ تحميل الحسابات...',
    noAccounts: 'لا توجد حسابات متاحة.',
    noSupabase: 'اتصال Supabase غير متاح.',
    loadError: 'تعذر استرجاع الحسابات.'
  },
  ja: {
    title: '管理者管理',
    description: 'Supabase Auth に登録済みのアカウントに役割を割り当てます。新規アカウントの作成機能は別途追加します。',
    account: 'ユーザーアカウント',
    choose: 'アカウントを選択',
    fullName: '氏名',
    noRole: '役割未設定',
    directory: 'アカウント一覧',
    lastSignIn: '最終ログイン',
    never: 'なし',
    save: '管理者プロフィールを保存',
    saving: '保存中...',
    saved: '管理者プロフィールを保存しました。',
    loading: 'アカウントを読み込み中...',
    noAccounts: '利用可能なアカウントがありません。',
    noSupabase: 'Supabase 接続が利用できません。',
    loadError: 'アカウントを取得できませんでした。'
  },
  ru: {
    title: 'Управление администраторами',
    description: 'Назначайте роли существующим аккаунтам Supabase Auth. Создание новых аккаунтов будет добавлено отдельно.',
    account: 'Учётная запись',
    choose: 'Выберите аккаунт',
    fullName: 'Полное имя',
    noRole: 'Роль не назначена',
    directory: 'Список аккаунтов',
    lastSignIn: 'Последний вход',
    never: 'Никогда',
    save: 'Сохранить профиль',
    saving: 'Сохранение...',
    saved: 'Профиль администратора успешно сохранён.',
    loading: 'Загрузка аккаунтов...',
    noAccounts: 'Нет доступных аккаунтов.',
    noSupabase: 'Соединение с Supabase недоступно.',
    loadError: 'Не удалось получить аккаунты.'
  },
  he: {
    title: 'ניהול מנהלים',
    description: 'הקצאת תפקידים לחשבונות קיימים ב-Supabase Auth. יצירת חשבונות חדשים תתווסף בנפרד.',
    account: 'חשבון משתמש',
    choose: 'בחירת חשבון',
    fullName: 'שם מלא',
    noRole: 'לא הוקצה תפקיד',
    directory: 'ספריית חשבונות',
    lastSignIn: 'כניסה אחרונה',
    never: 'אף פעם',
    save: 'שמירת פרופיל מנהל',
    saving: 'שומר...',
    saved: 'פרופיל המנהל נשמר בהצלחה.',
    loading: 'טוען חשבונות...',
    noAccounts: 'אין חשבונות זמינים.',
    noSupabase: 'החיבור ל-Supabase אינו זמין.',
    loadError: 'לא ניתן לקבל את החשבונות.'
  }
};

const roles: AdminRole[] = [
  'super_admin',
  'admin_general',
  'admin_finance',
  'admin_projects',
  'admin_investors',
  'admin_communication',
  'admin_marketing',
  'admin_translation',
  'admin_technical',
  'auditor'
];

function dateLabel(value: string | null, locale: string) {
  if (!value) return null;
  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export default function AdminUserManager({ locale, canManageRoles = false }: { locale: LocaleCode; canManageRoles?: boolean }) {
  const t = adminTranslations[locale];
  const c = managerCopy[locale] ?? managerCopy.fr;

  const [users, setUsers] = useState<DirectoryUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [targetUserId, setTargetUserId] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<AdminRole>('admin_general');
  const [status, setStatus] = useState<'active' | 'suspended'>('active');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadUsers = useCallback(async () => {
    const client = supabase;

    if (!client) {
      setError(c.noSupabase);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data, error: queryError } =
        await client.rpc('hx_list_auth_users');

      if (queryError) {
        setUsers([]);
        setError(queryError.message);
      } else {
        setUsers((data as DirectoryUser[] | null) ?? []);
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : c.loadError);
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  function selectAccount(userId: string) {
    setTargetUserId(userId);

    const selected = users.find(user => user.user_id === userId);

    setFullName(selected?.full_name ?? '');
    setRole(selected?.admin_role ?? 'admin_general');
    setStatus(selected?.admin_status ?? 'active');
    setError('');
    setNotice('');
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const client = supabase;

    if (!client || !targetUserId) return;

    setSaving(true);
    setError('');
    setNotice('');

    try {
      const { error: saveError } = await client.rpc(
        'hx_set_admin_profile',
        {
          _target_user_id: targetUserId,
          _role: role,
          _full_name: fullName.trim() || null,
          _status: status
        }
      );

      if (saveError) {
        setError(saveError.message);
      } else {
        setNotice(c.saved);
        await loadUsers();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : c.loadError);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="hx-admin-data-panel">
      <div className="hx-admin-section-heading">
        <div>
          <span className="hx-admin-kicker">HORIZONXPERT</span>
          <h2>{c.title}</h2>
        </div>
        <span className="hx-admin-count">{users.length}</span>
      </div>

      <p className="hx-admin-muted">{c.description}</p>

      {error && <p className="hx-admin-error" role="alert">{error}</p>}
      {notice && <p className="hx-admin-success" role="status">{notice}</p>}

      <form
        onSubmit={saveProfile}
        className="hx-admin-login-form"
        autoComplete="off"
      >
        <label htmlFor="hx-target-account">{c.account}</label>
        <select
          id="hx-target-account"
          value={targetUserId}
          onChange={event => selectAccount(event.target.value)}
          required
          disabled={loading || saving}
        >
          <option value="">{c.choose}</option>
          {users.map(user => (
            <option key={user.user_id} value={user.user_id}>
              {user.email}
              {' — '}
              {user.admin_role
                ? t.roleNames[user.admin_role]
                : c.noRole}
            </option>
          ))}
        </select>

        <label htmlFor="hx-admin-full-name">{c.fullName}</label>
        <input
          id="hx-admin-full-name"
          type="text"
          value={fullName}
          onChange={event => setFullName(event.target.value)}
          maxLength={150}
          placeholder={c.fullName}
        />

        <label htmlFor="hx-admin-role">{t.role}</label>
        <select
          id="hx-admin-role"
          value={role}
          onChange={event => setRole(event.target.value as AdminRole)}
          disabled={saving}
          required
        >
          {roles.map(item => (
            <option key={item} value={item}>
              {t.roleNames[item]}
            </option>
          ))}
        </select>

        <label htmlFor="hx-admin-status">{t.status}</label>
        <select
          id="hx-admin-status"
          value={status}
          onChange={event =>
            setStatus(event.target.value as 'active' | 'suspended')
          }
          disabled={saving}
          required
        >
          <option value="active">{t.active}</option>
          <option value="suspended">{t.suspended}</option>
        </select>

        <button
          className="hx-admin-primary"
          type="submit"
          disabled={loading || saving || !targetUserId}
        >
          {saving
            ? <LoaderCircle className="hx-spin" size={17} />
            : <UserPlus size={17} />}
          {saving ? c.saving : c.save}
        </button>

        <button
          className="hx-admin-secondary"
          type="button"
          onClick={() => void loadUsers()}
          disabled={loading || saving}
        >
          {loading
            ? <LoaderCircle className="hx-spin" size={16} />
            : <RefreshCw size={16} />}
          {t.refresh}
        </button>
      </form>

      {canManageRoles && targetUserId && (
        <AdminRoleAssignmentManager
          userId={targetUserId}
          locale={locale}
          hasAdminProfile={users.some(user => user.user_id === targetUserId && user.admin_status === 'active' && !!user.admin_role)}
        />
      )}

      <div className="hx-admin-section-heading">
        <div>
          <span className="hx-admin-kicker">SUPABASE AUTH</span>
          <h2>{c.directory}</h2>
        </div>
        <ShieldCheck size={22} />
      </div>

      {loading ? (
        <p className="hx-admin-muted">{c.loading}</p>
      ) : users.length === 0 ? (
        <p className="hx-admin-empty">{c.noAccounts}</p>
      ) : (
        <div className="hx-admin-table-wrap">
          <table className="hx-admin-table">
            <thead>
              <tr>
                <th>{t.profile}</th>
                <th>{t.role}</th>
                <th>{t.status}</th>
                <th>{c.lastSignIn}</th>
                <th>{t.createdAt}</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.user_id}>
                  <td>
                    <strong>{user.full_name || user.email}</strong>
                    <small>{user.email}</small>
                  </td>
                  <td>
                    {user.admin_role
                      ? t.roleNames[user.admin_role]
                      : c.noRole}
                  </td>
                  <td>
                    {user.admin_status === 'active' ? (
                      <span className="hx-admin-status-active">
                        {t.active}
                      </span>
                    ) : user.admin_status === 'suspended' ? (
                      <span className="hx-admin-status-suspended">
                        {t.suspended}
                      </span>
                    ) : (
                      c.noRole
                    )}
                  </td>
                  <td>
                    {dateLabel(user.last_sign_in_at, locale) ?? c.never}
                  </td>
                  <td>{dateLabel(user.created_at, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
