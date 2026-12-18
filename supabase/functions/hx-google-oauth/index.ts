import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { encryptJson, decryptJson } from '../_shared/integration-crypto.ts';

type GoogleProvider = 'google_analytics' | 'google_search_console' | 'google_business_profile';
type OAuthState = {
  state_hash: string;
  integration_id: string;
  provider_code: GoogleProvider;
  user_id: string;
  code_verifier: string;
  expires_at: string;
  consumed_at: string | null;
};
type StoredCredentials = Record<string,string> & { access_token?:string; refresh_token?: string; expires_at?:string; provider_email?:string; scope?:string; token_type?:string };

const providers: Record<GoogleProvider,{scopes:string[];testUrl:string;label:string}> = {
  google_analytics: {
    scopes: ['openid','email','https://www.googleapis.com/auth/analytics.readonly'],
    testUrl: 'https://analyticsadmin.googleapis.com/v1beta/accountSummaries?pageSize=1',
    label: 'Google Analytics 4',
  },
  google_search_console: {
    scopes: ['openid','email','https://www.googleapis.com/auth/webmasters.readonly'],
    testUrl: 'https://www.googleapis.com/webmasters/v3/sites',
    label: 'Google Search Console',
  },
  google_business_profile: {
    scopes: ['openid','email','https://www.googleapis.com/auth/business.manage'],
    testUrl: 'https://mybusinessaccountmanagement.googleapis.com/v1/accounts?pageSize=1',
    label: 'Google Business Profile',
  },
};

const encoder = new TextEncoder();
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const corsBase = {
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Vary': 'Origin',
};

function allowedOrigins(): string[] {
  return (Deno.env.get('HX_ALLOWED_ORIGINS') || '').split(',').map(value => value.trim()).filter(Boolean);
}
function corsHeaders(origin: string | null): HeadersInit {
  const headers: Record<string,string> = {...corsBase};
  if (origin) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}
function jsonResponse(status:number,payload:Record<string,unknown>,origin:string|null):Response {
  return new Response(JSON.stringify(payload),{status,headers:{...corsHeaders(origin),'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
}
function base64Url(bytes:Uint8Array):string {
  let binary='';
  for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
  return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
async function sha256Hex(value:string):Promise<string> {
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(value)));
  return Array.from(digest).map(byte=>byte.toString(16).padStart(2,'0')).join('');
}
async function sha256Base64Url(value:string):Promise<string> {
  return base64Url(new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(value))));
}
function requiredEnv(name:string):string {
  const value=(Deno.env.get(name)||'').trim();
  if(!value)throw new Error(`${name}_NOT_CONFIGURED`);
  return value;
}
function appReturnUrl(result:string,provider:string,code?:string):string {
  const base=requiredEnv('HX_APP_BASE_URL');
  const parsed=new URL(base);
  if(parsed.protocol!=='https:' && !(parsed.protocol==='http:' && (parsed.hostname==='localhost'||parsed.hostname==='127.0.0.1')))throw new Error('APP_BASE_URL_MUST_BE_HTTPS');
  const target=new URL('/admin',parsed.origin);
  target.searchParams.set('hx_google_oauth',result);
  target.searchParams.set('provider',provider);
  if(code)target.searchParams.set('code',code);
  return target.toString();
}
function redirectResult(result:string,provider:string,code?:string):Response {
  try{return Response.redirect(appReturnUrl(result,provider,code),302);}
  catch{return new Response('HORIZONXPERT OAuth return URL is not configured.',{status:500,headers:{'Cache-Control':'no-store'}});}
}
function createClients(authorization?:string) {
  const url=requiredEnv('SUPABASE_URL');
  const anon=requiredEnv('SUPABASE_ANON_KEY');
  const service=requiredEnv('SUPABASE_SERVICE_ROLE_KEY');
  const userClient=authorization?createClient(url,anon,{global:{headers:{Authorization:authorization}},auth:{persistSession:false,autoRefreshToken:false}}):null;
  const serviceClient=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
  return {userClient,serviceClient};
}
function providerResourceCount(provider:GoogleProvider,payload:Record<string,unknown>):number {
  if(provider==='google_analytics')return Array.isArray(payload.accountSummaries)?payload.accountSummaries.length:0;
  if(provider==='google_search_console')return Array.isArray(payload.siteEntry)?payload.siteEntry.length:0;
  if(provider==='google_business_profile')return Array.isArray(payload.accounts)?payload.accounts.length:0;
  return 0;
}
function providerErrorCode(status:number,payload:Record<string,unknown>):string {
  const detail=JSON.stringify(payload).toLowerCase();
  if(status===403&&(detail.includes('service_disabled')||detail.includes('api has not been used')||detail.includes('accessnotconfigured')))return 'GOOGLE_API_NOT_ENABLED';
  if(detail.includes('insufficient authentication scopes')||detail.includes('insufficientpermissions'))return 'GOOGLE_SCOPE_INSUFFICIENT';
  if(status===401)return 'GOOGLE_ACCESS_TOKEN_REJECTED';
  if(status===403)return 'GOOGLE_API_ACCESS_DENIED';
  return 'GOOGLE_PROVIDER_REQUEST_FAILED';
}
async function refreshGoogleAccessToken(refreshToken:string):Promise<{access_token:string;expires_in:number;scope?:string;token_type?:string}> {
  const tokenParams=new URLSearchParams({
    client_id:requiredEnv('GOOGLE_OAUTH_CLIENT_ID'),
    client_secret:requiredEnv('GOOGLE_OAUTH_CLIENT_SECRET'),
    refresh_token:refreshToken,
    grant_type:'refresh_token',
  });
  const response=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:tokenParams});
  const payload=await response.json().catch(()=>({}));
  if(!response.ok||typeof payload.access_token!=='string')throw new Error('GOOGLE_TOKEN_REFRESH_FAILED');
  return {access_token:payload.access_token,expires_in:Number(payload.expires_in)||3600,scope:typeof payload.scope==='string'?payload.scope:undefined,token_type:typeof payload.token_type==='string'?payload.token_type:undefined};
}
async function recordProviderCheck(serviceClient:any,integrationId:string,provider:GoogleProvider,userId:string,status:'succeeded'|'failed',message:string,errorCode:string|null,latency:number):Promise<void> {
  const {data:integration}=await serviceClient.from('hx_integrations').select('scope_type,scope_id').eq('id',integrationId).maybeSingle();
  await serviceClient.from('hx_integration_checks').insert({
    integration_id:integrationId,provider_code:provider,scope_type:integration?.scope_type||'global',scope_id:integration?.scope_id||'',
    check_type:'connectivity',status,safe_message:message.slice(0,240),error_code:errorCode,
    latency_ms:Math.max(0,Math.round(latency)),actor_user_id:userId,
  });
}
async function testGoogleConnection(request:Request,origin:string|null):Promise<Response> {
  const authorization=request.headers.get('Authorization')||'';
  if(!authorization.startsWith('Bearer '))return jsonResponse(401,{ok:false,code:'AUTH_REQUIRED'},origin);
  let body:Record<string,unknown>;
  try{
    const raw=await request.text();
    if(encoder.encode(raw).length>8000)return jsonResponse(413,{ok:false,code:'REQUEST_TOO_LARGE'},origin);
    const parsed=JSON.parse(raw);
    if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw new Error('INVALID_BODY');
    body=parsed as Record<string,unknown>;
  }catch{return jsonResponse(400,{ok:false,code:'INVALID_JSON'},origin);}
  const integrationId=typeof body.integration_id==='string'?body.integration_id:'';
  if(!uuidPattern.test(integrationId))return jsonResponse(400,{ok:false,code:'INVALID_INTEGRATION_ID'},origin);
  const {userClient,serviceClient}=createClients(authorization);
  if(!userClient)return jsonResponse(401,{ok:false,code:'AUTH_REQUIRED'},origin);
  const {data:userResult,error:userError}=await userClient.auth.getUser();
  const user=userResult?.user;
  if(userError||!user)return jsonResponse(401,{ok:false,code:'INVALID_SESSION'},origin);
  const {data:integration,error:integrationError}=await serviceClient.from('hx_integrations')
    .select('id,provider_code,status,permission_mode').eq('id',integrationId).maybeSingle();
  if(integrationError||!integration)return jsonResponse(404,{ok:false,code:'INTEGRATION_NOT_FOUND'},origin);
  if(!(integration.provider_code in providers))return jsonResponse(400,{ok:false,code:'GOOGLE_PROVIDER_NOT_SUPPORTED'},origin);
  const provider=integration.provider_code as GoogleProvider;
  if(integration.status==='disabled')return jsonResponse(409,{ok:false,code:'INTEGRATION_DISABLED'},origin);
  const {data:permitted,error:permissionError}=await userClient.rpc('hx_can_access_integration',{
    _integration_id:integrationId,_required_level:'manage',
  });
  if(permissionError||permitted!==true)return jsonResponse(403,{ok:false,code:'INTEGRATION_PERMISSION_REQUIRED'},origin);

  const started=Date.now();
  try{
    const encryptionKey=requiredEnv('HX_INTEGRATION_ENCRYPTION_KEY');
    const {data:secret,error:secretError}=await serviceClient.from('hx_integration_secrets')
      .select('ciphertext,iv,key_version').eq('integration_id',integrationId)
      .eq('secret_key','provider_credentials').maybeSingle();
    if(secretError||!secret)return jsonResponse(409,{ok:false,code:'GOOGLE_CREDENTIALS_NOT_FOUND'},origin);
    let credentials=await decryptJson<StoredCredentials>(secret,encryptionKey,`${integrationId}:${provider}:v1`);
    const refreshToken=credentials.refresh_token;
    if(!refreshToken)throw new Error('GOOGLE_REFRESH_TOKEN_MISSING');

    let accessToken=credentials.access_token||'';
    let refreshed=false;
    const expiry=credentials.expires_at?Date.parse(credentials.expires_at):0;
    if(!accessToken||!Number.isFinite(expiry)||expiry<Date.now()+60_000){
      const fresh=await refreshGoogleAccessToken(refreshToken);
      accessToken=fresh.access_token;refreshed=true;
      credentials={...credentials,access_token:accessToken,expires_at:new Date(Date.now()+fresh.expires_in*1000).toISOString(),scope:fresh.scope||credentials.scope||providers[provider].scopes.join(' '),token_type:fresh.token_type||'Bearer'};
    }

    let apiResponse=await fetch(providers[provider].testUrl,{headers:{Authorization:`Bearer ${accessToken}`}});
    let apiPayload=await apiResponse.json().catch(()=>({}));
    if(apiResponse.status===401&&!refreshed){
      const fresh=await refreshGoogleAccessToken(refreshToken);
      accessToken=fresh.access_token;refreshed=true;
      credentials={...credentials,access_token:accessToken,expires_at:new Date(Date.now()+fresh.expires_in*1000).toISOString(),scope:fresh.scope||credentials.scope||providers[provider].scopes.join(' '),token_type:fresh.token_type||'Bearer'};
      apiResponse=await fetch(providers[provider].testUrl,{headers:{Authorization:`Bearer ${accessToken}`}});
      apiPayload=await apiResponse.json().catch(()=>({}));
    }

    const now=new Date().toISOString();
    if(refreshed){
      const encrypted=await encryptJson(credentials,encryptionKey,`${integrationId}:${provider}:v1`,1);
      const {error:saveError}=await serviceClient.from('hx_integration_secrets').upsert({
        integration_id:integrationId,secret_key:'provider_credentials',ciphertext:encrypted.ciphertext,
        iv:encrypted.iv,key_version:encrypted.key_version,created_by:user.id,updated_by:user.id,
      },{onConflict:'integration_id,secret_key'});
      if(saveError)throw new Error('GOOGLE_CREDENTIAL_REFRESH_SAVE_FAILED');
    }

    if(!apiResponse.ok){
      const code=providerErrorCode(apiResponse.status,apiPayload as Record<string,unknown>);
      const nextStatus=apiResponse.status===401?'error':'credentials_configured';
      await serviceClient.from('hx_integrations').update({status:nextStatus,last_checked_at:now,last_error_code:code,updated_by:user.id}).eq('id',integrationId);
      await recordProviderCheck(serviceClient,integrationId,provider,user.id,'failed','Google credentials are present, but the provider API did not confirm access.',code,Date.now()-started);
      return jsonResponse(200,{ok:false,connected:false,code,message:'Google credentials are stored securely, but the provider API did not confirm access.'},origin);
    }

    const count=providerResourceCount(provider,apiPayload as Record<string,unknown>);
    const {error:updateError}=await serviceClient.from('hx_integrations').update({status:'connected',last_checked_at:now,last_success_at:now,last_error_code:null,updated_by:user.id}).eq('id',integrationId);
    if(updateError)throw new Error('GOOGLE_INTEGRATION_STATUS_UPDATE_FAILED');
    await recordProviderCheck(serviceClient,integrationId,provider,user.id,'succeeded',count>0?'Google provider API verified; accessible resources were detected.':'Google provider API verified; no accessible resource was returned.',null,Date.now()-started);
    return jsonResponse(200,{ok:true,connected:true,resource_count:count,message:'Google provider API connection verified.'},origin);
  }catch(error){
    const code=error instanceof Error?error.message:'GOOGLE_PROVIDER_TEST_FAILED';
    const safeCode=/^[A-Z0-9_]{3,80}$/.test(code)?code:'GOOGLE_PROVIDER_TEST_FAILED';
    const now=new Date().toISOString();
    await serviceClient.from('hx_integrations').update({status:'error',last_checked_at:now,last_error_code:safeCode,updated_by:user.id}).eq('id',integrationId);
    await recordProviderCheck(serviceClient,integrationId,provider,user.id,'failed','Google provider connection test could not be completed.',safeCode,Date.now()-started);
    return jsonResponse(200,{ok:false,connected:false,code:safeCode,message:'Google provider connection test could not be completed.'},origin);
  }
}

async function startOAuth(request:Request,origin:string|null):Promise<Response> {
  const authorization=request.headers.get('Authorization')||'';
  if(!authorization.startsWith('Bearer '))return jsonResponse(401,{ok:false,code:'AUTH_REQUIRED'},origin);
  let body:Record<string,unknown>;
  try{
    const raw=await request.text();
    if(encoder.encode(raw).length>8000) return jsonResponse(413,{ok:false,code:'REQUEST_TOO_LARGE'},origin);
    const parsed=JSON.parse(raw);
    if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw new Error('INVALID_BODY');
    body=parsed as Record<string,unknown>;
  }catch{return jsonResponse(400,{ok:false,code:'INVALID_JSON'},origin);}
  const integrationId=typeof body.integration_id==='string'?body.integration_id:'';
  if(!uuidPattern.test(integrationId))return jsonResponse(400,{ok:false,code:'INVALID_INTEGRATION_ID'},origin);
  const {userClient,serviceClient}=createClients(authorization);
  if(!userClient)return jsonResponse(401,{ok:false,code:'AUTH_REQUIRED'},origin);
  const {data:userResult,error:userError}=await userClient.auth.getUser();
  const user=userResult?.user;
  if(userError||!user)return jsonResponse(401,{ok:false,code:'INVALID_SESSION'},origin);
  const {data:integration,error:integrationError}=await serviceClient.from('hx_integrations')
    .select('id,provider_code,status,scope_type,scope_id')
    .eq('id',integrationId).maybeSingle();
  if(integrationError||!integration)return jsonResponse(404,{ok:false,code:'INTEGRATION_NOT_FOUND'},origin);
  if(!(integration.provider_code in providers))return jsonResponse(400,{ok:false,code:'GOOGLE_PROVIDER_NOT_SUPPORTED'},origin);
  const provider=integration.provider_code as GoogleProvider;
  if(integration.status==='disabled')return jsonResponse(409,{ok:false,code:'INTEGRATION_DISABLED'},origin);
  const {data:permitted,error:permissionError}=await userClient.rpc('hx_can_access_integration',{
    _integration_id:integrationId,_required_level:'manage',
  });
  if(permissionError||permitted!==true)return jsonResponse(403,{ok:false,code:'INTEGRATION_PERMISSION_REQUIRED'},origin);

  const clientId=requiredEnv('GOOGLE_OAUTH_CLIENT_ID');
  const redirectUri=requiredEnv('GOOGLE_OAUTH_REDIRECT_URI');
  const redirect=new URL(redirectUri);
  if(redirect.protocol!=='https:')return jsonResponse(503,{ok:false,code:'GOOGLE_REDIRECT_URI_MUST_BE_HTTPS'},origin);
  const state=base64Url(crypto.getRandomValues(new Uint8Array(32)));
  const verifier=base64Url(crypto.getRandomValues(new Uint8Array(32)));
  const stateHash=await sha256Hex(state);
  const challenge=await sha256Base64Url(verifier);
  const now=new Date();
  await serviceClient.from('hx_oauth_states').delete().lt('expires_at',new Date(now.getTime()-24*60*60*1000).toISOString());
  const {error:stateError}=await serviceClient.from('hx_oauth_states').insert({
    state_hash:stateHash,integration_id:integrationId,provider_code:provider,user_id:user.id,
    code_verifier:verifier,expires_at:new Date(now.getTime()+10*60*1000).toISOString(),
  });
  if(stateError)return jsonResponse(503,{ok:false,code:'OAUTH_STATE_STORE_FAILED'},origin);
  const authUrl=new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authUrl.searchParams.set('client_id',clientId);
  authUrl.searchParams.set('redirect_uri',redirectUri);
  authUrl.searchParams.set('response_type','code');
  authUrl.searchParams.set('scope',providers[provider].scopes.join(' '));
  authUrl.searchParams.set('access_type','offline');
  authUrl.searchParams.set('include_granted_scopes','true');
  authUrl.searchParams.set('prompt','consent');
  authUrl.searchParams.set('state',state);
  authUrl.searchParams.set('code_challenge',challenge);
  authUrl.searchParams.set('code_challenge_method','S256');
  return jsonResponse(200,{ok:true,authorization_url:authUrl.toString()},origin);
}

async function consumeState(serviceClient:any,state:string):Promise<OAuthState|null> {
  const stateHash=await sha256Hex(state);
  const now=new Date().toISOString();
  const {data,error}=await serviceClient.from('hx_oauth_states')
    .update({consumed_at:now})
    .eq('state_hash',stateHash)
    .is('consumed_at',null)
    .gt('expires_at',now)
    .select('state_hash,integration_id,provider_code,user_id,code_verifier,expires_at,consumed_at')
    .maybeSingle();
  if(error||!data)return null;
  return data as OAuthState;
}
async function writeCheck(serviceClient:any,state:Pick<OAuthState,'integration_id'|'provider_code'|'user_id'>,checkStatus:'succeeded'|'failed'|'skipped',message:string,errorCode:string|null,latency:number):Promise<void> {
  const {data:integration}=await serviceClient.from('hx_integrations').select('scope_type,scope_id').eq('id',state.integration_id).maybeSingle();
  await serviceClient.from('hx_integration_checks').insert({
    integration_id:state.integration_id,provider_code:state.provider_code,scope_type:integration?.scope_type||'global',scope_id:integration?.scope_id||'',
    check_type:'connectivity',status:checkStatus,safe_message:message.slice(0,240),error_code:errorCode,
    latency_ms:Math.max(0,Math.round(latency)),actor_user_id:state.user_id,
  });
}
async function markFailure(serviceClient:any,state:OAuthState,code:string,message:string):Promise<void> {
  const now=new Date().toISOString();
  const {data:current}=await serviceClient.from('hx_integrations').select('status').eq('id',state.integration_id).maybeSingle();
  if(!['connected','credentials_configured'].includes(current?.status||''))await serviceClient.from('hx_integrations').update({status:'error',last_checked_at:now,last_error_code:code,updated_by:state.user_id}).eq('id',state.integration_id);
  await writeCheck(serviceClient,state,'failed',message,code,0);
}
async function callbackStillAuthorized(serviceClient:any,state:OAuthState):Promise<boolean> {
  const {data:integration,error:integrationError}=await serviceClient.from('hx_integrations')
    .select('permission_mode,status').eq('id',state.integration_id).maybeSingle();
  if(integrationError||!integration||integration.permission_mode!=='explicit'||integration.status==='disabled')return false;
  const {data:profile,error:profileError}=await serviceClient.from('hx_admin_profiles')
    .select('role,status').eq('user_id',state.user_id).maybeSingle();
  if(profileError||!profile||profile.status!=='active')return false;
  if(profile.role==='super_admin')return true;
  const {data:assignments,error:assignmentError}=await serviceClient.from('hx_admin_role_assignments')
    .select('role_id,expires_at').eq('user_id',state.user_id).eq('status','active');
  if(assignmentError)return false;
  const activeRoleIds=(assignments||[]).filter((item:any)=>!item.expires_at||Date.parse(item.expires_at)>Date.now()).map((item:any)=>item.role_id);
  if(activeRoleIds.length){
    const {data:assignedRoles,error:assignedRoleError}=await serviceClient.from('hx_admin_roles')
      .select('code').in('id',activeRoleIds);
    if(assignedRoleError)return false;
    if((assignedRoles||[]).some((item:any)=>item.code==='super_admin'))return true;
  }
  const {data:grant,error:grantError}=await serviceClient.from('hx_integration_user_permissions')
    .select('access_level,is_active,expires_at')
    .eq('integration_id',state.integration_id).eq('user_id',state.user_id).maybeSingle();
  if(grantError||!grant||grant.is_active!==true||grant.access_level!=='manage')return false;
  return !grant.expires_at||Date.parse(grant.expires_at)>Date.now();
}

async function handleCallback(request:Request):Promise<Response> {
  const url=new URL(request.url);
  const stateParam=url.searchParams.get('state')||'';
  const code=url.searchParams.get('code')||'';
  const googleError=url.searchParams.get('error')||'';
  if(!stateParam)return redirectResult('error','google','GOOGLE_OAUTH_STATE_MISSING');
  let serviceClient:any;
  try{serviceClient=createClients().serviceClient;}catch{return new Response('HORIZONXPERT OAuth server is not configured.',{status:503,headers:{'Cache-Control':'no-store'}});}
  const state=await consumeState(serviceClient,stateParam);
  if(!state)return redirectResult('error','google','GOOGLE_OAUTH_STATE_INVALID_OR_EXPIRED');
  const provider=state.provider_code;
  if(!(await callbackStillAuthorized(serviceClient,state))){
    await writeCheck(serviceClient,state,'failed','Administrator service access was revoked before the Google callback.','INTEGRATION_PERMISSION_REVOKED',0);
    await serviceClient.from('hx_oauth_states').update({code_verifier:''}).eq('state_hash',state.state_hash);
    return redirectResult('error',provider,'INTEGRATION_PERMISSION_REVOKED');
  }
  if(googleError||!code){
    await writeCheck(serviceClient,state,'failed','Google authorization was declined or cancelled.','GOOGLE_ACCESS_DENIED',0);
    await serviceClient.from('hx_oauth_states').update({code_verifier:''}).eq('state_hash',state.state_hash);
    return redirectResult('error',provider,'GOOGLE_ACCESS_DENIED');
  }
  const started=Date.now();
  try{
    const clientId=requiredEnv('GOOGLE_OAUTH_CLIENT_ID');
    const clientSecret=requiredEnv('GOOGLE_OAUTH_CLIENT_SECRET');
    const redirectUri=requiredEnv('GOOGLE_OAUTH_REDIRECT_URI');
    const encryptionKey=requiredEnv('HX_INTEGRATION_ENCRYPTION_KEY');
    const tokenParams=new URLSearchParams({
      code,client_id:clientId,client_secret:clientSecret,redirect_uri:redirectUri,
      grant_type:'authorization_code',code_verifier:state.code_verifier,
    });
    const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:tokenParams});
    const tokenBody=await tokenResponse.json().catch(()=>({}));
    if(!tokenResponse.ok||typeof tokenBody.access_token!=='string')throw new Error('GOOGLE_TOKEN_EXCHANGE_FAILED');

    let refreshToken=typeof tokenBody.refresh_token==='string'?tokenBody.refresh_token:'';
    if(!refreshToken){
      const {data:existingSecret,error:existingError}=await serviceClient.from('hx_integration_secrets')
        .select('ciphertext,iv,key_version').eq('integration_id',state.integration_id)
        .eq('secret_key','provider_credentials').maybeSingle();
      if(existingError)throw new Error('EXISTING_CREDENTIAL_READ_FAILED');
      if(existingSecret){
        try{
          const oldCredentials=await decryptJson<StoredCredentials>(existingSecret,encryptionKey,`${state.integration_id}:${provider}:v1`);
          refreshToken=oldCredentials.refresh_token||'';
        }catch{throw new Error('EXISTING_CREDENTIAL_DECRYPT_FAILED');}
      }
    }
    if(!refreshToken)throw new Error('GOOGLE_REFRESH_TOKEN_NOT_RETURNED');

    let providerEmail='';
    const userInfoResponse=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:`Bearer ${tokenBody.access_token}`}});
    if(userInfoResponse.ok){
      const userInfo=await userInfoResponse.json().catch(()=>({}));
      if(typeof userInfo.email==='string')providerEmail=userInfo.email.slice(0,120);
    }

    const apiResponse=await fetch(providers[provider].testUrl,{headers:{Authorization:`Bearer ${tokenBody.access_token}`}});
    const apiPayload=await apiResponse.json().catch(()=>({}));
    let apiErrorCode:string|null=null;
    let resourceCount=0;
    if(provider==='google_analytics')resourceCount=Array.isArray(apiPayload.accountSummaries)?apiPayload.accountSummaries.length:0;
    if(provider==='google_search_console')resourceCount=Array.isArray(apiPayload.siteEntry)?apiPayload.siteEntry.length:0;
    if(provider==='google_business_profile')resourceCount=Array.isArray(apiPayload.accounts)?apiPayload.accounts.length:0;
    if(!apiResponse.ok){
      const detail=JSON.stringify(apiPayload).toLowerCase();
      apiErrorCode=apiResponse.status===403&&detail.includes('service_disabled')?'GOOGLE_API_NOT_ENABLED':
        detail.includes('insufficient authentication scopes')?'GOOGLE_SCOPE_INSUFFICIENT':
        apiResponse.status===401?'GOOGLE_ACCESS_TOKEN_REJECTED':'GOOGLE_API_ACCESS_DENIED';
    }

    const expiresIn=Number(tokenBody.expires_in)||3600;
    const credentialPayload:Record<string,string>={
      access_token:String(tokenBody.access_token),refresh_token:refreshToken,
      expires_at:new Date(Date.now()+expiresIn*1000).toISOString(),
      scope:typeof tokenBody.scope==='string'?tokenBody.scope:providers[provider].scopes.join(' '),
      token_type:typeof tokenBody.token_type==='string'?tokenBody.token_type:'Bearer',
      provider_email:providerEmail,
    };
    const encrypted=await encryptJson(credentialPayload,encryptionKey,`${state.integration_id}:${provider}:v1`,1);
    const {error:saveError}=await serviceClient.from('hx_integration_secrets').upsert({
      integration_id:state.integration_id,secret_key:'provider_credentials',ciphertext:encrypted.ciphertext,
      iv:encrypted.iv,key_version:encrypted.key_version,created_by:state.user_id,updated_by:state.user_id,
    },{onConflict:'integration_id,secret_key'});
    if(saveError)throw new Error('GOOGLE_CREDENTIAL_SAVE_FAILED');

    const now=new Date().toISOString();
    const connected=apiResponse.ok;
    const status=connected?'connected':'credentials_configured';
    const updatePayload:Record<string,unknown>={
      status,last_checked_at:now,updated_by:state.user_id,
      last_error_code:apiErrorCode,
    };
    if(providerEmail)updatePayload.account_label=providerEmail;
    if(connected)updatePayload.last_success_at=now;
    const {error:updateError}=await serviceClient.from('hx_integrations').update(updatePayload).eq('id',state.integration_id);
    if(updateError)throw new Error('GOOGLE_INTEGRATION_STATUS_UPDATE_FAILED');

    const safeMessage=connected
      ?(resourceCount>0?'Google OAuth and provider API verified; accessible resources were detected.':'Google OAuth and provider API verified; no accessible property or site was returned.')
      :'Google OAuth completed and credentials were encrypted, but the provider API did not confirm access. Check API enablement and account permissions.';
    await writeCheck(serviceClient,state,connected?'succeeded':'failed',safeMessage,apiErrorCode,Date.now()-started);
    await serviceClient.from('hx_oauth_states').update({code_verifier:''}).eq('state_hash',state.state_hash);
    return redirectResult(connected?'success':'needs_setup',provider,apiErrorCode||undefined);
  }catch(error){
    const code=error instanceof Error?error.message:'GOOGLE_OAUTH_CALLBACK_FAILED';
    const safeCode=/^[A-Z0-9_]{3,80}$/.test(code)?code:'GOOGLE_OAUTH_CALLBACK_FAILED';
    await markFailure(serviceClient,state,safeCode,'Google OAuth could not be completed. Check the OAuth client configuration and try again.');
    await serviceClient.from('hx_oauth_states').update({code_verifier:''}).eq('state_hash',state.state_hash);
    return redirectResult('error',provider,safeCode);
  }
}

Deno.serve(async (request:Request):Promise<Response>=>{
  const origin=request.headers.get('origin');
  if(request.method==='OPTIONS'){
    const preflightAllowlist=allowedOrigins();
    if(origin&&!preflightAllowlist.includes(origin))return jsonResponse(403,{ok:false,code:'ORIGIN_NOT_ALLOWED'},origin);
    return new Response('ok',{status:204,headers:corsHeaders(origin)});
  }
  if(request.method==='GET')return await handleCallback(request);
  if(request.method!=='POST')return jsonResponse(405,{ok:false,code:'METHOD_NOT_ALLOWED'},origin);
  const allowlist=allowedOrigins();
  if(origin&&!allowlist.includes(origin))return jsonResponse(403,{ok:false,code:'ORIGIN_NOT_ALLOWED'},origin);
  try{
    const body=await request.clone().json().catch(()=>({}));
    if(body.action==='start')return await startOAuth(request,origin);
    if(body.action==='test')return await testGoogleConnection(request,origin);
    return jsonResponse(400,{ok:false,code:'UNSUPPORTED_ACTION'},origin);
  }catch(error){
    const code=error instanceof Error?error.message:'GOOGLE_OAUTH_RUNTIME_ERROR';
    const safeCode=/^[A-Z0-9_]{3,80}$/.test(code)?code:'GOOGLE_OAUTH_RUNTIME_ERROR';
    return jsonResponse(503,{ok:false,code:safeCode},origin);
  }
});
