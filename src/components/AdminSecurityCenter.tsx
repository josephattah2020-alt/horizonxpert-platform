import {useCallback,useEffect,useState} from 'react';
import {
  AlertTriangle,CheckCircle2,KeyRound,LoaderCircle,LockKeyhole,
  LogOut,MonitorSmartphone,RefreshCw,ShieldCheck,Smartphone,Trash2,UserRound
} from 'lucide-react';
import {supabase} from '../lib/supabase';
import '../admin-security.css';

type TotpFactor={id:string;friendly_name?:string;status:string;created_at?:string};
type Enrollment={id:string;qrCode:string;secret:string};

export default function AdminSecurityCenter({locale}:{locale:string}) {
  const fr=locale==='fr';
  const siteKey=(import.meta.env.VITE_SUPABASE_CAPTCHA_SITE_KEY||'').trim();
  const [factors,setFactors]=useState<TotpFactor[]>([]);
  const [aal,setAal]=useState('aal1');
  const [currentEmail,setCurrentEmail]=useState('');
  const [loading,setLoading]=useState(true);
  const [busy,setBusy]=useState(false);
  const [sessionBusy,setSessionBusy]=useState(false);
  const [enrollment,setEnrollment]=useState<Enrollment|null>(null);
  const [code,setCode]=useState('');
  const [removalFactor,setRemovalFactor]=useState<TotpFactor|null>(null);
  const [removalCode,setRemovalCode]=useState('');
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');

  const load=useCallback(async()=>{
    if(!supabase){setLoading(false);setError(fr?'Connexion Supabase indisponible.':'Supabase connection unavailable.');return;}
    setLoading(true);setError('');
    const [factorResult,assuranceResult,sessionResult]=await Promise.all([
      supabase.auth.mfa.listFactors(),
      supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
      supabase.auth.getSession()
    ]);
    if(factorResult.error) setError(factorResult.error.message);
    else setFactors((factorResult.data?.totp||[]) as TotpFactor[]);
    if(!assuranceResult.error) setAal(assuranceResult.data?.currentLevel||'aal1');
    if(!sessionResult.error) setCurrentEmail(sessionResult.data.session?.user.email||'');
    setLoading(false);
  },[fr]);

  useEffect(()=>{void load();},[load]);

  async function beginEnrollment(){
    if(!supabase)return;
    setBusy(true);setError('');setNotice('');
    const {data,error:enrollError}=await supabase.auth.mfa.enroll({
      factorType:'totp',
      friendlyName:`HORIZONXPERT ${new Date().toISOString()}`
    });
    if(enrollError) setError(enrollError.message);
    else setEnrollment({id:data.id,qrCode:data.totp.qr_code,secret:data.totp.secret});
    setBusy(false);
  }

  async function verifyEnrollment(){
    if(!supabase||!enrollment)return;
    const cleanCode=code.replace(/\s/g,'');
    if(!/^\d{6}$/.test(cleanCode)){setError(fr?'Saisissez le code à 6 chiffres de votre application.':'Enter the 6-digit code from your authenticator app.');return;}
    setBusy(true);setError('');setNotice('');
    const challenge=await supabase.auth.mfa.challenge({factorId:enrollment.id});
    if(challenge.error){setError(challenge.error.message);setBusy(false);return;}
    const verification=await supabase.auth.mfa.verify({
      factorId:enrollment.id,
      challengeId:challenge.data.id,
      code:cleanCode
    });
    if(verification.error) setError(verification.error.message);
    else {
      setEnrollment(null);setCode('');
      setNotice(fr?'Authentification à deux facteurs activée.':'Two-factor authentication enabled.');
      await load();
    }
    setBusy(false);
  }

  async function discardPendingFactor(factor:TotpFactor){
    if(!supabase)return;
    const confirmed=window.confirm(fr
      ?'Annuler cette configuration TOTP inachevée ?'
      :'Discard this unfinished TOTP setup?');
    if(!confirmed)return;
    setBusy(true);setError('');setNotice('');
    const {error:discardError}=await supabase.auth.mfa.unenroll({factorId:factor.id});
    if(discardError) setError(discardError.message);
    else {
      setNotice(fr?'Configuration TOTP en attente supprimée.':'Pending TOTP setup discarded.');
      await load();
    }
    setBusy(false);
  }

  async function removeFactor(){
    if(!supabase||!removalFactor)return;
    const cleanCode=removalCode.replace(/\s/g,'');
    if(!/^\d{6}$/.test(cleanCode)){setError(fr?'Saisissez le code actuel de votre application.':'Enter the current code from your authenticator app.');return;}
    setBusy(true);setError('');setNotice('');
    const challenge=await supabase.auth.mfa.challenge({factorId:removalFactor.id});
    if(challenge.error){setError(challenge.error.message);setBusy(false);return;}
    const verification=await supabase.auth.mfa.verify({
      factorId:removalFactor.id,
      challengeId:challenge.data.id,
      code:cleanCode
    });
    if(verification.error){setError(verification.error.message);setBusy(false);return;}
    const {error:unenrollError}=await supabase.auth.mfa.unenroll({factorId:removalFactor.id});
    if(unenrollError) setError(unenrollError.message);
    else {
      setRemovalFactor(null);setRemovalCode('');
      await supabase.auth.refreshSession();
      setNotice(fr?'Facteur d’authentification retiré.':'Authenticator factor removed.');
      await load();
    }
    setBusy(false);
  }

  async function revokeOtherSessions(){
    if(!supabase)return;
    const confirmed=window.confirm(fr
      ?'Fermer toutes les autres sessions de ce compte ? La session actuelle restera ouverte.'
      :'Sign out all other sessions for this account? The current session will remain open.');
    if(!confirmed)return;
    setSessionBusy(true);setError('');setNotice('');
    const {error:revokeError}=await supabase.auth.signOut({scope:'others'});
    if(revokeError) setError(revokeError.message);
    else setNotice(fr?'Les autres sessions ont été révoquées.':'Other sessions have been revoked.');
    setSessionBusy(false);
  }

  const verified=factors.filter(factor=>factor.status==='verified');
  return <section className="hx-security-page">
    <div className="hx-security-heading">
      <div>
        <span className="hx-security-kicker">HORIZONXPERT / SECURITY OPERATIONS</span>
        <h2>{fr?'Centre de sécurité':'Security center'}</h2>
        <p>{fr?'Protection des comptes, authentification et configuration anti-robot.':'Account protection, authentication and bot-protection configuration.'}</p>
      </div>
      <button type="button" className="hx-security-refresh" onClick={()=>void load()} disabled={loading}>
        {loading?<LoaderCircle size={16} className="hx-spin"/>:<RefreshCw size={16}/>}
        {fr?'Actualiser':'Refresh'}
      </button>
    </div>

    <div className="hx-security-status-grid">
      <article className="hx-security-status-card">
        <span className="hx-security-status-icon"><ShieldCheck size={20}/></span>
        <div><small>{fr?'Protection anti-robot':'Bot protection'}</small><strong>{siteKey?(fr?'Clé publique détectée':'Public site key detected'):(fr?'Non configuré':'Not configured')}</strong><p>{siteKey?(fr?'La clé publique est présente. Le secret et l’activation doivent être confirmés dans Supabase Auth.':'The public key is present. The secret and enablement must be confirmed in Supabase Auth.'):(fr?'Le widget ne peut pas apparaître sans VITE_SUPABASE_CAPTCHA_SITE_KEY.':'The widget cannot appear without VITE_SUPABASE_CAPTCHA_SITE_KEY.')}</p></div>
        <span className={`hx-security-pill ${siteKey?'is-pending':'is-off'}`}>{siteKey?(fr?'À vérifier':'Verify'):(fr?'Absent':'Missing')}</span>
      </article>
      <article className="hx-security-status-card">
        <span className="hx-security-status-icon"><Smartphone size={20}/></span>
        <div><small>{fr?'Authentification multifacteur':'Multi-factor authentication'}</small><strong>{verified.length?(fr?'TOTP activé':'TOTP enabled'):(fr?'Non activée':'Not enabled')}</strong><p>{fr?'Application d’authentification avec code temporaire à 6 chiffres.':'Authenticator app with a time-based 6-digit code.'}</p></div>
        <span className={`hx-security-pill ${verified.length?'is-good':'is-pending'}`}>{verified.length?(fr?'Configuré':'Configured'):(fr?'Recommandé':'Recommended')}</span>
      </article>
      <article className="hx-security-status-card">
        <span className="hx-security-status-icon"><LockKeyhole size={20}/></span>
        <div><small>{fr?'Niveau de session actuel':'Current session assurance'}</small><strong>{aal.toUpperCase()}</strong><p>{fr?'AAL2 doit être exigé par les règles RLS pour les opérations sensibles.':'AAL2 must be required by RLS policies for sensitive operations.'}</p></div>
        <span className="hx-security-pill is-pending">{fr?'À auditer':'Audit required'}</span>
      </article>
    </div>

    {error&&<div className="hx-security-message is-error" role="alert"><AlertTriangle size={17}/>{error}</div>}
    {notice&&<div className="hx-security-message is-success" role="status"><CheckCircle2 size={17}/>{notice}</div>}

    <div className="hx-security-main-grid">
      <article className="hx-security-panel">
        <div className="hx-security-panel-heading">
          <span className="hx-security-panel-icon"><Smartphone size={19}/></span>
          <div><h3>{fr?'Authentification à deux facteurs (TOTP)':'Two-factor authentication (TOTP)'}</h3><p>{fr?'Ajoutez une seconde preuve d’identité à votre compte administrateur.':'Add a second identity check to your administrator account.'}</p></div>
        </div>
        {loading?<div className="hx-security-loading"><LoaderCircle className="hx-spin"/>{fr?'Chargement des facteurs…':'Loading factors…'}</div>:(
          <>
            {verified.length>0?<div className="hx-security-factor-list">{verified.map(factor=><div key={factor.id}><CheckCircle2 size={17}/><span><strong>{factor.friendly_name||'Authenticator app'}</strong><small>{fr?'Facteur vérifié':'Verified factor'}</small></span><span className="hx-security-pill is-good">{fr?'Actif':'Active'}</span><button type="button" className="hx-security-icon-button" onClick={()=>{setRemovalFactor(factor);setRemovalCode('');setError('');}} aria-label={fr?'Retirer ce facteur':'Remove this factor'} title={fr?'Retirer ce facteur':'Remove this factor'}><Trash2 size={15}/></button></div>)}</div>:<p className="hx-security-empty">{fr?'Aucune application d’authentification n’est encore associée à ce compte.':'No authenticator app is linked to this account yet.'}</p>}
            {factors.filter(factor=>factor.status==='unverified').map(factor=><div className="hx-security-pending-factor" key={factor.id}><span>{fr?'Configuration inachevée':'Unfinished setup'} · {factor.friendly_name||'TOTP'}</span><button type="button" className="hx-security-secondary" onClick={()=>void discardPendingFactor(factor)} disabled={busy}>{fr?'Annuler':'Discard'}</button></div>)}
            <button type="button" className="hx-security-primary" onClick={()=>void beginEnrollment()} disabled={busy||factors.some(factor=>factor.status==='unverified')}>{busy?<LoaderCircle className="hx-spin" size={16}/>:<KeyRound size={16}/>} {fr?'Ajouter une application':'Add an authenticator app'}</button>
            {factors.some(factor=>factor.status==='unverified')&&<p className="hx-security-footnote">{fr?'Une configuration TOTP est déjà en attente. Terminez-la ou actualisez la page avant d’en créer une autre.':'A TOTP setup is already pending. Complete it or refresh the page before starting another.'}</p>}
          </>
        )}
        {enrollment&&<div className="hx-security-enrollment">
          <h4>{fr?'1. Scannez le QR code':'1. Scan the QR code'}</h4>
          <img className="hx-security-qr" src={enrollment.qrCode} alt="QR code TOTP"/>
          <p>{fr?'Si le scan ne fonctionne pas, saisissez cette clé dans votre application :':'If scanning fails, enter this key in your authenticator app:'}</p>
          <code>{enrollment.secret}</code>
          <label htmlFor="hx-totp-code">{fr?'2. Code de vérification à 6 chiffres':'2. 6-digit verification code'}</label>
          <input id="hx-totp-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={event=>setCode(event.target.value.replace(/\D/g,'').slice(0,6))} placeholder="000000"/>
          <div className="hx-security-actions">
            <button type="button" className="hx-security-primary" onClick={()=>void verifyEnrollment()} disabled={busy||code.length!==6}>{busy?<LoaderCircle className="hx-spin" size={16}/>:<CheckCircle2 size={16}/>} {fr?'Vérifier et activer':'Verify and enable'}</button>
            <button type="button" className="hx-security-secondary" onClick={()=>{setEnrollment(null);setCode('');setError('');}} disabled={busy}>{fr?'Annuler':'Cancel'}</button>
          </div>
        </div>}
        {removalFactor&&<div className="hx-security-enrollment is-removal">
          <h4>{fr?'Confirmer le retrait du facteur':'Confirm factor removal'}</h4>
          <p>{fr?'Pour retirer ce facteur, confirmez votre identité avec le code actuel de votre application.':'To remove this factor, confirm your identity with the current code from your authenticator app.'}</p>
          <label htmlFor="hx-totp-remove-code">{fr?'Code à 6 chiffres':'6-digit code'}</label>
          <input id="hx-totp-remove-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={removalCode} onChange={event=>setRemovalCode(event.target.value.replace(/\D/g,'').slice(0,6))} placeholder="000000"/>
          <div className="hx-security-actions">
            <button type="button" className="hx-security-primary" onClick={()=>void removeFactor()} disabled={busy||removalCode.length!==6}>{busy?<LoaderCircle className="hx-spin" size={16}/>:<Trash2 size={16}/>} {fr?'Confirmer le retrait':'Confirm removal'}</button>
            <button type="button" className="hx-security-secondary" onClick={()=>{setRemovalFactor(null);setRemovalCode('');}} disabled={busy}>{fr?'Annuler':'Cancel'}</button>
          </div>
        </div>}
      </article>

      <article className="hx-security-panel">
        <div className="hx-security-panel-heading">
          <span className="hx-security-panel-icon"><ShieldCheck size={19}/></span>
          <div><h3>{fr?'Protection CAPTCHA':'CAPTCHA protection'}</h3><p>{fr?'Réduire les connexions automatisées et les inscriptions abusives.':'Reduce automated logins and abusive registrations.'}</p></div>
        </div>
        <div className={`hx-security-config-banner ${siteKey?'is-pending':'is-off'}`}>
          <strong>{siteKey?(fr?'Clé publique présente':'Public site key present'):(fr?'CAPTCHA non configuré':'CAPTCHA not configured')}</strong>
          <span>{siteKey?(fr?'Le widget sera visible sur les formulaires de connexion et de compte. Vérifiez aussi le secret dans Supabase.':'The widget will appear on sign-in and account forms. Also verify the secret in Supabase.'):(fr?'Aucun défi ne s’affiche actuellement. La clé publique doit être ajoutée à l’environnement Vite.':'No challenge is currently displayed. Add the public site key to the Vite environment.')}</span>
        </div>
        <ol className="hx-security-steps">
          <li><strong>{fr?'Créer un widget Cloudflare Turnstile':'Create a Cloudflare Turnstile widget'}</strong><span>{fr?'Récupérer la clé publique (Site Key) et la clé secrète (Secret Key).':'Obtain the public Site Key and the Secret Key.'}</span></li>
          <li><strong>{fr?'Configurer Supabase Auth':'Configure Supabase Auth'}</strong><span>{fr?'Dans Authentication → Bot and Abuse Protection, activer CAPTCHA, choisir Turnstile et saisir le secret.':'In Authentication → Bot and Abuse Protection, enable CAPTCHA, select Turnstile and enter the secret.'}</span></li>
          <li><strong>{fr?'Configurer le frontend':'Configure the frontend'}</strong><span>{fr?'Ajouter uniquement la clé publique dans VITE_SUPABASE_CAPTCHA_SITE_KEY. Ne jamais exposer le secret.':'Add only the public key to VITE_SUPABASE_CAPTCHA_SITE_KEY. Never expose the secret.'}</span></li>
        </ol>
        <div className="hx-security-warning"><AlertTriangle size={17}/><span>{fr?'Le widget visuel seul ne protège rien : Supabase Auth doit vérifier le jeton côté serveur.':'The visual widget alone does not protect anything: Supabase Auth must verify the token server-side.'}</span></div>
      </article>
    </div>

    <article className="hx-security-panel hx-security-session-panel">
      <div className="hx-security-panel-heading">
        <span className="hx-security-panel-icon"><MonitorSmartphone size={19}/></span>
        <div><h3>{fr?'Sessions et appareils':'Sessions and devices'}</h3><p>{fr?'Contrôle des sessions de ce compte administrateur.':'Control the sessions for this administrator account.'}</p></div>
      </div>
      <div className="hx-security-session-row">
        <span className="hx-security-session-avatar"><UserRound size={19}/></span>
        <div><small>{fr?'Compte connecté':'Signed-in account'}</small><strong>{currentEmail||'—'}</strong><p>{fr?'Session actuelle conservée lors de la révocation des autres sessions.':'The current session remains active when other sessions are revoked.'}</p></div>
        <button type="button" className="hx-security-secondary" onClick={()=>void revokeOtherSessions()} disabled={sessionBusy}>{sessionBusy?<LoaderCircle size={15} className="hx-spin"/>:<LogOut size={15}/>} {fr?'Fermer les autres sessions':'Sign out other sessions'}</button>
      </div>
      <p className="hx-security-footnote">{fr?'La liste détaillée des appareils et adresses IP n’est pas exposée par cette interface cliente. Cette action révoque les autres sessions via Supabase Auth, sans fermer celle-ci.':'A detailed device and IP list is not exposed by this client interface. This action revokes other sessions through Supabase Auth without closing this one.'}</p>
    </article>

    <article className="hx-security-panel hx-security-hardening">
      <div className="hx-security-panel-heading">
        <span className="hx-security-panel-icon"><LockKeyhole size={19}/></span>
        <div><h3>{fr?'Contrôles de sécurité à finaliser':'Security controls to complete'}</h3><p>{fr?'Ces contrôles seront audités avant l’ouverture des modules sensibles.':'These controls will be audited before sensitive modules are opened.'}</p></div>
      </div>
      <div className="hx-security-checklist">
        <div><span>{fr?'Politiques RLS par rôle et périmètre':'Role- and scope-based RLS policies'}</span><b className="is-pending">{fr?'Audit requis':'Audit required'}</b></div>
        <div><span>{fr?'MFA obligatoire pour les comptes privilégiés':'Mandatory MFA for privileged accounts'}</span><b className="is-pending">{fr?'À appliquer':'To enforce'}</b></div>
        <div><span>{fr?'Vérification des e-mails et politique de mots de passe':'Email verification and password policy'}</span><b className="is-pending">{fr?'À vérifier':'To verify'}</b></div>
        <div><span>{fr?'Journal des connexions et alertes':'Login audit and alerts'}</span><b className="is-pending">{fr?'À développer':'To develop'}</b></div>
      </div>
      <p className="hx-security-footnote">{fr?'Important : l’activation TOTP dans l’interface n’impose pas à elle seule AAL2 aux tables. Les politiques RLS devront vérifier le niveau d’authentification avant les opérations sensibles.':'Important: enabling TOTP in the interface does not by itself require AAL2 on database tables. RLS policies must verify the authentication level before sensitive operations.'}</p>
    </article>
  </section>;
}
