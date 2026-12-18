import { useEffect, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowRight, CheckCircle2, Globe2, KeyRound, LoaderCircle,
  LogOut, Mail, Phone, Save, ShieldCheck, UserPlus, UserRound
} from 'lucide-react';
import type { LocaleCode } from '../lib/hxTranslations';
import { useLanguage } from '../lib/Language';
import CloudflareTurnstile from './CloudflareTurnstile';
import { supabase } from '../lib/supabase';
import '../user-account.css';

type AccountCopy = {
  personalArea:string; adminArea:string; introTitle:string;
  introText:string; authTitle:string; authSubtitle:string;
  login:string; register:string; fullName:string; email:string;
  password:string; country:string; phone:string; signIn:string;
  createAccount:string; forgot:string; sendReset:string;
  backToLogin:string; welcome:string; dashboard:string;
  profileTitle:string; profileText:string; save:string;
  saving:string; signOut:string; loading:string;
  connectionUnavailable:string; accountCreated:string;
  confirmEmail:string; signedIn:string; resetSent:string;
  passwordRecovery:string; newPassword:string;
  confirmPassword:string; updatePassword:string;
  passwordUpdated:string; passwordMismatch:string;
  profileSaved:string; profileMissing:string;
  profileLoadFailed:string; profileSetup:string;
  memberSince:string; notAvailable:string;
  emailLabel:string; securityTitle:string;
  securityText:string; language:string;
};

const copies:Partial<Record<LocaleCode,AccountCopy>> = {
  fr:{
    personalArea:'ESPACE PERSONNEL',
    adminArea:'ESPACE ADMINISTRATEUR',
    introTitle:'Votre espace HORIZONXPERT',
    introText:'Un espace personnel sécurisé pour gérer votre identité, vos informations et vos futures interactions avec les différentes entités de HORIZONXPERT.',
    authTitle:'Accéder à votre compte',
    authSubtitle:'Connectez-vous ou créez votre compte personnel.',
    login:'Connexion',register:'Créer un compte',
    fullName:'Nom complet',email:'Adresse e-mail',
    password:'Mot de passe',country:'Pays de résidence',
    phone:'Téléphone',signIn:'Se connecter',
    createAccount:'Créer mon compte',
    forgot:'Mot de passe oublié ?',
    sendReset:'Envoyer le lien de réinitialisation',
    backToLogin:'Retour à la connexion',
    welcome:'Bienvenue',dashboard:'Mon tableau de bord',
    profileTitle:'Informations personnelles',
    profileText:'Gérez les informations associées à votre compte.',
    save:'Enregistrer les modifications',
    saving:'Enregistrement...',
    signOut:'Se déconnecter',loading:'Chargement...',
    connectionUnavailable:'La connexion à Supabase est indisponible. Vérifiez la configuration.',
    accountCreated:'Votre compte a été créé.',
    confirmEmail:'Consultez votre boîte e-mail pour confirmer votre inscription avant de vous connecter.',
    signedIn:'Connexion réussie.',
    resetSent:'Si cette adresse correspond à un compte, un lien de réinitialisation vous sera envoyé.',
    passwordRecovery:'Définissez votre nouveau mot de passe.',
    newPassword:'Nouveau mot de passe',
    confirmPassword:'Confirmer le mot de passe',
    updatePassword:'Mettre à jour le mot de passe',
    passwordUpdated:'Votre mot de passe a été mis à jour.',
    passwordMismatch:'Les deux mots de passe ne correspondent pas.',
    profileSaved:'Votre profil a été enregistré.',
    profileMissing:'Votre profil utilisateur est introuvable. Vérifiez la migration Supabase.',
    profileLoadFailed:'Impossible de charger votre profil',
    profileSetup:'Le système de profils doit être installé dans Supabase avant de pouvoir modifier ces informations.',
    memberSince:'Membre depuis',
    notAvailable:'Non renseigné',
    emailLabel:'Adresse de connexion',
    securityTitle:'Compte sécurisé',
    securityText:'Vos accès sont gérés par Supabase Auth.',
    language:'Langue préférée'
  },
  en:{
    personalArea:'PERSONAL SPACE',
    adminArea:'ADMINISTRATOR SPACE',
    introTitle:'Your HORIZONXPERT space',
    introText:'A secure personal space to manage your identity, information and future interactions with HORIZONXPERT entities.',
    authTitle:'Access your account',
    authSubtitle:'Sign in or create your personal account.',
    login:'Sign in',register:'Create an account',
    fullName:'Full name',email:'Email address',
    password:'Password',country:'Country of residence',
    phone:'Phone',signIn:'Sign in',
    createAccount:'Create my account',
    forgot:'Forgot your password?',
    sendReset:'Send password reset link',
    backToLogin:'Back to sign in',
    welcome:'Welcome',dashboard:'My dashboard',
    profileTitle:'Personal information',
    profileText:'Manage the information associated with your account.',
    save:'Save changes',saving:'Saving...',
    signOut:'Sign out',loading:'Loading...',
    connectionUnavailable:'Supabase connection unavailable. Check your configuration.',
    accountCreated:'Your account has been created.',
    confirmEmail:'Check your inbox to confirm your registration before signing in.',
    signedIn:'Successfully signed in.',
    resetSent:'If this address belongs to an account, a reset link will be sent.',
    passwordRecovery:'Set your new password.',
    newPassword:'New password',
    confirmPassword:'Confirm password',
    updatePassword:'Update password',
    passwordUpdated:'Your password has been updated.',
    passwordMismatch:'The passwords do not match.',
    profileSaved:'Your profile has been saved.',
    profileMissing:'Your user profile was not found. Check the Supabase migration.',
    profileLoadFailed:'Unable to load your profile',
    profileSetup:'The user profile schema must be installed in Supabase before editing these details.',
    memberSince:'Member since',
    notAvailable:'Not provided',
    emailLabel:'Login email',
    securityTitle:'Secure account',
    securityText:'Your access is managed by Supabase Auth.',
    language:'Preferred language'
  }
};

type UserProfile = {
  user_id:string;
  full_name:string;
  account_type:string;
  country_code:string|null;
  preferred_language:string;
  phone_number:string|null;
  created_at:string;
};

type AuthMode = 'signin'|'signup'|'forgot';

function dateLabel(value:string|undefined,locale:string) {
  if(!value) return '—';
  try {
    return new Intl.DateTimeFormat(locale,{dateStyle:'medium'}).format(new Date(value));
  } catch {
    return value;
  }
}

export default function UserAccount({admin=false}:{admin?:boolean}) {
  const {locale} = useLanguage();
  const t = copies[locale] ?? copies.en!;
  const captchaSiteKey=(import.meta.env.VITE_SUPABASE_CAPTCHA_SITE_KEY||'').trim();

  const [session,setSession] = useState<Session|null>(null);
  const [authLoading,setAuthLoading] = useState(true);
  const [profileLoading,setProfileLoading] = useState(false);
  const [profile,setProfile] = useState<UserProfile|null>(null);
  const [mode,setMode] = useState<AuthMode>('signin');
  const [recoveryMode,setRecoveryMode] = useState(
    ()=>new URLSearchParams(window.location.search).get('reset')==='1'
  );

  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [fullName,setFullName] = useState('');
  const [phone,setPhone] = useState('');
  const [country,setCountry] = useState('');
  const [newPassword,setNewPassword] = useState('');
  const [confirmPassword,setConfirmPassword] = useState('');
  const [captchaToken,setCaptchaToken] = useState('');
  const [captchaResetKey,setCaptchaResetKey] = useState(0);

  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');

  useEffect(()=>{
    if(!supabase) {
      setAuthLoading(false);
      return;
    }

    let active = true;

    const {data:{subscription}} = supabase.auth.onAuthStateChange(
      (event,nextSession)=>{
        if(!active) return;
        setSession(nextSession);

        if(event==='PASSWORD_RECOVERY') {
          setRecoveryMode(true);
          setNotice(t.passwordRecovery);
        }

        if(event==='SIGNED_OUT') {
          setProfile(null);
          setRecoveryMode(false);
        }
      }
    );

    void supabase.auth.getSession().then(({data,error:sessionError})=>{
      if(!active) return;
      setSession(data.session);
      if(sessionError) setError(sessionError.message);
      setAuthLoading(false);
    }).catch(()=>{
      if(!active) return;
      setError(t.connectionUnavailable);
      setAuthLoading(false);
    });

    return ()=>{
      active=false;
      subscription.unsubscribe();
    };
  },[]);

  const userId = session?.user.id;

  useEffect(()=>{
    if(!supabase || !userId) {
      setProfile(null);
      setProfileLoading(false);
      return;
    }

    let active=true;
    setProfileLoading(true);
    setError('');

    void (async()=>{
      const {data,error:queryError} = await supabase
        .from('hx_user_profiles')
        .select('user_id,full_name,account_type,country_code,preferred_language,phone_number,created_at')
        .eq('user_id',userId)
        .maybeSingle();

      if(!active) return;

      if(queryError) {
        setProfile(null);
        setError(`${t.profileLoadFailed}: ${queryError.message}`);
      } else {
        const record = data as UserProfile|null;
        setProfile(record);

        if(record) {
          setFullName(record.full_name??'');
          setPhone(record.phone_number??'');
          setCountry(record.country_code??'');
        } else {
          setError(t.profileMissing);
          setFullName(String(session?.user.user_metadata?.full_name??''));
        }
      }

      setProfileLoading(false);
    })();

    return ()=>{active=false;};
  },[userId]);

  async function handleGoogleSignIn(){if(!supabase)return;setBusy(true);setError('');setNotice('');try{const{error:e}=await supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:`${window.location.origin}/account`}});if(e){setError(e.message);setBusy(false);}}catch{setError(t.connectionUnavailable);setBusy(false);}}

  async function handleSignIn(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!supabase) return;
    if(captchaSiteKey&&!captchaToken){setError('Veuillez valider le contrôle anti-robot.');return;}

    setBusy(true);
    setError('');
    setNotice('');

    try {
      const {error:authError} = await supabase.auth.signInWithPassword({
        email:email.trim().toLowerCase(),
        password,
        options:captchaToken?{captchaToken}:undefined
      });

      if(authError) setError(authError.message);
      else {
        setNotice(t.signedIn);
        setPassword('');
      }
    } catch {
      setError(t.connectionUnavailable);
    } finally {
      setBusy(false);
      setCaptchaToken('');
      setCaptchaResetKey(value=>value+1);
    }
  }

  async function handleSignUp(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!supabase) return;
    if(captchaSiteKey&&!captchaToken){setError('Veuillez valider le contrôle anti-robot.');return;}

    setBusy(true);
    setError('');
    setNotice('');

    try {
      const {data,error:authError} = await supabase.auth.signUp({
        email:email.trim().toLowerCase(),
        password,
        options:{
          emailRedirectTo:`${window.location.origin}/account`,
          data:{
            full_name:fullName.trim(),
            phone:phone.trim(),
            country:country.trim(),
            preferred_language:locale
          },
          captchaToken:captchaToken||undefined
        }
      });

      if(authError) {
        setError(authError.message);
      } else if(data.session) {
        setNotice(t.accountCreated);
        setPassword('');
      } else {
        setNotice(t.confirmEmail);
        setMode('signin');
        setPassword('');
      }
    } catch {
      setError(t.connectionUnavailable);
    } finally {
      setBusy(false);
      setCaptchaToken('');
      setCaptchaResetKey(value=>value+1);
    }
  }

  async function handleForgotPassword(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!supabase) return;
    if(captchaSiteKey&&!captchaToken){setError('Veuillez valider le contrôle anti-robot.');return;}

    setBusy(true);
    setError('');
    setNotice('');

    try {
      const {error:resetError} = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {redirectTo:`${window.location.origin}/account?reset=1`,captchaToken:captchaToken||undefined}
      );

      if(resetError) setError(resetError.message);
      else {
        setNotice(t.resetSent);
        setMode('signin');
      }
    } catch {
      setError(t.connectionUnavailable);
    } finally {
      setBusy(false);
      setCaptchaToken('');
      setCaptchaResetKey(value=>value+1);
    }
  }

  async function handlePasswordReset(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!supabase) return;

    if(newPassword!==confirmPassword) {
      setError(t.passwordMismatch);
      return;
    }

    setBusy(true);
    setError('');
    setNotice('');

    try {
      const {error:updateError} = await supabase.auth.updateUser({
        password:newPassword
      });

      if(updateError) {
        setError(updateError.message);
      } else {
        setRecoveryMode(false);
        setNewPassword('');
        setConfirmPassword('');
        setNotice(t.passwordUpdated);
        window.history.replaceState({},document.title,'/account');
      }
    } catch {
      setError(t.connectionUnavailable);
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveProfile(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!supabase || !session) return;

    setBusy(true);
    setError('');
    setNotice('');

    try {
      const {data,error:updateError} = await supabase
        .from('hx_user_profiles')
        .update({
          full_name:fullName.trim(),
          phone_number:phone.trim()||null,
          country_code:country.trim()||null,
          preferred_language:locale
        })
        .eq('user_id',session.user.id)
        .select('user_id,full_name,account_type,country_code,preferred_language,phone_number,created_at')
        .single();

      if(updateError) {
        setError(updateError.message);
      } else {
        setProfile(data as UserProfile);
        setNotice(t.profileSaved);
      }
    } catch {
      setError(t.connectionUnavailable);
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut() {
    if(!supabase) return;

    setBusy(true);
    setError('');

    const {error:signOutError} = await supabase.auth.signOut();

    if(signOutError) setError(signOutError.message);
    else {
      setSession(null);
      setProfile(null);
      setNotice('');
    }

    setBusy(false);
  }

  return (
    <section className="hx-user-page">
      <div className="hx-user-shell">

        <header className="hx-user-brand">
          <span className="hx-user-brand-mark"><ShieldCheck size={23}/></span>
          <div>
            <strong>HORIZONXPERT</strong>
            <small>{admin?t.adminArea:t.personalArea}</small>
          </div>
        </header>

        <div className="hx-user-layout">
          <aside className="hx-user-intro">
            <span className="hx-user-kicker">HORIZONXPERT ECOSYSTEM</span>
            <h1>{t.introTitle}</h1>
            <p>{t.introText}</p>
            <div className="hx-user-security">
              <ShieldCheck size={22}/>
              <div>
                <strong>{t.securityTitle}</strong>
                <span>{t.securityText}</span>
              </div>
            </div>
          </aside>

          <main className="hx-user-card">

            {!supabase ? (
              <div className="hx-user-message error" role="alert">
                {t.connectionUnavailable}
              </div>
            ) : authLoading ? (
              <div className="hx-user-loading">
                <LoaderCircle className="hx-user-spin" size={28}/>
                {t.loading}
              </div>
            ) : recoveryMode ? (
              <>
                <span className="hx-user-kicker">{t.passwordRecovery}</span>
                <h2>{t.updatePassword}</h2>

                <form onSubmit={handlePasswordReset} className="hx-user-form">
                  <label htmlFor="hx-new-password">{t.newPassword}</label>
                  <input
                    id="hx-new-password"
                    type="password"
                    value={newPassword}
                    onChange={e=>setNewPassword(e.target.value)}
                    minLength={8}
                    autoComplete="new-password"
                    required
                  />

                  <label htmlFor="hx-confirm-password">{t.confirmPassword}</label>
                  <input
                    id="hx-confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={e=>setConfirmPassword(e.target.value)}
                    minLength={8}
                    autoComplete="new-password"
                    required
                  />

                  <button className="hx-user-primary" type="submit" disabled={busy}>
                    {busy?<LoaderCircle className="hx-user-spin" size={18}/>:<KeyRound size={18}/>}
                    {t.updatePassword}
                  </button>
                </form>
              </>
            ) : session ? (
              <>
                <div className="hx-user-dashboard-heading">
                  <div>
                    <span className="hx-user-kicker">{t.dashboard}</span>
                    <h2>{t.welcome}, {profile?.full_name||session.user.email}</h2>
                    <p>{session.user.email}</p>
                  </div>
                  <button
                    className="hx-user-secondary hx-user-logout"
                    onClick={()=>void handleSignOut()}
                    disabled={busy}
                  >
                    <LogOut size={17}/>
                    {t.signOut}
                  </button>
                </div>

                {profileLoading ? (
                  <div className="hx-user-loading">
                    <LoaderCircle className="hx-user-spin" size={25}/>
                    {t.loading}
                  </div>
                ) : profile ? (
                  <>
                    <div className="hx-user-member">
                      <CheckCircle2 size={19}/>
                      <span>{t.memberSince}: {dateLabel(profile.created_at,locale)}</span>
                    </div>

                    <form onSubmit={handleSaveProfile} className="hx-user-form">
                      <h3>{t.profileTitle}</h3>
                      <p>{t.profileText}</p>

                      <label htmlFor="hx-profile-name">{t.fullName}</label>
                      <div className="hx-user-input-icon">
                        <UserRound size={17}/>
                        <input
                          id="hx-profile-name"
                          value={fullName}
                          onChange={e=>setFullName(e.target.value)}
                          maxLength={150}
                          required
                        />
                      </div>

                      <label htmlFor="hx-profile-email">{t.emailLabel}</label>
                      <div className="hx-user-input-icon">
                        <Mail size={17}/>
                        <input
                          id="hx-profile-email"
                          type="email"
                          value={session.user.email||''}
                          readOnly
                        />
                      </div>

                      <label htmlFor="hx-profile-phone">{t.phone}</label>
                      <div className="hx-user-input-icon">
                        <Phone size={17}/>
                        <input
                          id="hx-profile-phone"
                          value={phone}
                          onChange={e=>setPhone(e.target.value)}
                          maxLength={30}
                        />
                      </div>

                      <label htmlFor="hx-profile-country">{t.country}</label>
                      <div className="hx-user-input-icon">
                        <Globe2 size={17}/>
                        <input
                          id="hx-profile-country"
                          value={country}
                          onChange={e=>setCountry(e.target.value)}
                          maxLength={100}
                        />
                      </div>

                      <label>{t.language}</label>
                      <div className="hx-user-readonly">{locale.toUpperCase()}</div>

                      <button className="hx-user-primary" type="submit" disabled={busy}>
                        {busy?<LoaderCircle className="hx-user-spin" size={18}/>:<Save size={18}/>}
                        {busy?t.saving:t.save}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="hx-user-message">
                    <p>{t.profileMissing}</p>
                    <small>{t.profileSetup}</small>
                  </div>
                )}
              </>
            ) : (
              <>
                <span className="hx-user-kicker">{t.authTitle}</span>
                <h2>{mode==='signup'?t.register:mode==='forgot'?t.forgot:t.login}</h2>
                <p className="hx-user-subtitle">{t.authSubtitle}</p>

                <div className="hx-user-tabs">
                  <button
                    type="button"
                    className={mode==='signin'?'active':''}
                    onClick={()=>{setMode('signin');setError('');setNotice('');setCaptchaToken('');setCaptchaResetKey(value=>value+1);}}
                  >
                    {t.login}
                  </button>
                  <button
                    type="button"
                    className={mode==='signup'?'active':''}
                    onClick={()=>{setMode('signup');setError('');setNotice('');setCaptchaToken('');setCaptchaResetKey(value=>value+1);}}
                  >
                    {t.register}
                  </button>
                </div>

                {mode!=='forgot'&&(<div style={{margin:'14px 0 10px'}}><button type="button" onClick={()=>void handleGoogleSignIn()} disabled={busy} style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'center',gap:10,padding:'11px 16px',borderRadius:10,border:'1px solid #d1d5db',background:'#fff',color:'#1f2937',fontWeight:600,fontSize:14,cursor:'pointer'}}>{busy?<LoaderCircle className="hx-spin" size={18}/>:<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>}<span>{mode==='signup'?(t.login==='Connexion'?"S'inscrire avec Google":'Sign up with Google'):(t.login==='Connexion'?'Se connecter avec Google':'Continue with Google')}</span></button><div style={{display:'flex',alignItems:'center',gap:10,margin:'12px 0 4px',color:'#64748b',fontSize:12}}><span style={{flex:1,height:1,background:'#e2e8f0'}}/><span>{t.login==='Connexion'?'ou par e-mail':'or with email'}</span><span style={{flex:1,height:1,background:'#e2e8f0'}}/></div></div>)}
                <form
                  onSubmit={mode==='signup'?handleSignUp:mode==='forgot'?handleForgotPassword:handleSignIn}
                  className="hx-user-form"
                >
                  {mode==='signup' && (
                    <>
                      <label htmlFor="hx-full-name">{t.fullName}</label>
                      <input
                        id="hx-full-name"
                        value={fullName}
                        onChange={e=>setFullName(e.target.value)}
                        minLength={2}
                        maxLength={150}
                        autoComplete="name"
                        required
                      />

                      <label htmlFor="hx-country">{t.country}</label>
                      <input
                        id="hx-country"
                        value={country}
                        onChange={e=>setCountry(e.target.value)}
                        maxLength={100}
                        autoComplete="country-name"
                      />

                      <label htmlFor="hx-phone">{t.phone}</label>
                      <input
                        id="hx-phone"
                        type="tel"
                        value={phone}
                        onChange={e=>setPhone(e.target.value)}
                        maxLength={30}
                        autoComplete="tel"
                      />
                    </>
                  )}

                  <label htmlFor="hx-account-email">{t.email}</label>
                  <div className="hx-user-input-icon">
                    <Mail size={17}/>
                    <input
                      id="hx-account-email"
                      type="email"
                      value={email}
                      onChange={e=>setEmail(e.target.value)}
                      maxLength={254}
                      autoComplete="email"
                      required
                    />
                  </div>

                  {mode!=='forgot' && (
                    <>
                      <label htmlFor="hx-account-password">{t.password}</label>
                      <div className="hx-user-input-icon">
                        <KeyRound size={17}/>
                        <input
                          id="hx-account-password"
                          type="password"
                          value={password}
                          onChange={e=>setPassword(e.target.value)}
                          minLength={8}
                          autoComplete={mode==='signup'?'new-password':'current-password'}
                          required
                        />
                      </div>
                    </>
                  )}

                  {captchaSiteKey
                    ? <CloudflareTurnstile siteKey={captchaSiteKey} onToken={setCaptchaToken} onError={()=>setError('Le contrôle anti-robot est indisponible. Réessayez.')} resetKey={captchaResetKey}/>
                    : <p className="hx-user-captcha-notice" role="status"><ShieldCheck size={15}/> Protection anti-robot non configurée sur cet environnement.</p>}

                  {mode==='signin' && (
                    <button
                      type="button"
                      className="hx-user-text-button"
                      onClick={()=>{setMode('forgot');setError('');setNotice('');setCaptchaToken('');setCaptchaResetKey(value=>value+1);}}
                    >
                      {t.forgot}
                    </button>
                  )}

                  <button className="hx-user-primary" type="submit" disabled={busy}>
                    {busy
                      ? <LoaderCircle className="hx-user-spin" size={18}/>
                      : mode==='signup'?<UserPlus size={18}/>:<ArrowRight size={18}/>}
                    {busy?t.saving:mode==='signup'?t.createAccount:mode==='forgot'?t.sendReset:t.signIn}
                  </button>

                  {mode==='forgot' && (
                    <button
                      type="button"
                      className="hx-user-text-button"
                      onClick={()=>{setMode('signin');setError('');setNotice('');setCaptchaToken('');setCaptchaResetKey(value=>value+1);}}
                    >
                      {t.backToLogin}
                    </button>
                  )}
                </form>
              </>
            )}

            <div className="hx-user-feedback" aria-live="polite">
              {error && <p className="hx-user-message error" role="alert">{error}</p>}
              {notice && <p className="hx-user-message success" role="status">{notice}</p>}
            </div>
          </main>
        </div>

        <footer className="hx-user-footer">
          HORIZONXPERT · {t.securityTitle}
        </footer>
      </div>
    </section>
  );
}
