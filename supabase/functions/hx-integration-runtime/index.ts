import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { encryptJson } from '../_shared/integration-crypto.ts';

const corsHeadersBase = {
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Vary': 'Origin',
};
const allowedCredentialFields = new Set([
  'api_key', 'client_id', 'client_secret', 'refresh_token', 'access_token',
  'merchant_id', 'merchant_secret', 'webhook_secret', 'service_account_json',
  'consumer_key', 'consumer_secret', 'tenant_id', 'account_id',
  'developer_token', 'subscription_key', 'username', 'password',
]);
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const encoder = new TextEncoder();

function allowedOrigins(): string[] {
  return (Deno.env.get('HX_ALLOWED_ORIGINS') || '')
    .split(',').map((value) => value.trim()).filter(Boolean);
}

function corsHeaders(origin: string | null): HeadersInit {
  const headers: Record<string, string> = { ...corsHeadersBase };
  if (origin) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}

function jsonResponse(status: number, payload: Record<string, unknown>, origin: string | null): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...corsHeaders(origin), 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function validateCredentials(value: unknown): Record<string, string> | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.length < 1 || entries.length > 16) return null;
  const result: Record<string, string> = {};
  for (const [key, raw] of entries) {
    if (!allowedCredentialFields.has(key) || typeof raw !== 'string') return null;
    const normalized = raw.trim();
    if (!normalized || normalized.length > 16000) return null;
    result[key] = normalized;
  }
  if (encoder.encode(JSON.stringify(result)).length > 32000) return null;
  return result;
}

async function main(request: Request): Promise<Response> {
  const origin = request.headers.get('origin');
  const allowlist = allowedOrigins();
  if (origin && !allowlist.includes(origin)) return jsonResponse(403, { ok: false, code: 'ORIGIN_NOT_ALLOWED' }, null);
  if (request.method === 'OPTIONS') return new Response('ok', { status: 204, headers: corsHeaders(origin) });
  if (request.method !== 'POST') return jsonResponse(405, { ok: false, code: 'METHOD_NOT_ALLOWED' }, origin);

  const authorization = request.headers.get('Authorization') || '';
  if (!authorization.startsWith('Bearer ')) return jsonResponse(401, { ok: false, code: 'AUTH_REQUIRED' }, origin);

  const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return jsonResponse(503, { ok: false, code: 'RUNTIME_ENVIRONMENT_INCOMPLETE' }, origin);
  }

  let body: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (encoder.encode(rawBody).length > 48000) return jsonResponse(413, { ok: false, code: 'REQUEST_TOO_LARGE' }, origin);
    const parsed = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('INVALID_BODY');
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse(400, { ok: false, code: 'INVALID_JSON' }, origin);
  }

  const action = body.action;
  const integrationId = typeof body.integration_id === 'string' ? body.integration_id : '';
  if (!['health', 'check_configuration', 'credential_status', 'store_credentials', 'delete_credentials'].includes(String(action))) {
    return jsonResponse(400, { ok: false, code: 'UNSUPPORTED_ACTION' }, origin);
  }

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const serviceClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: userResult, error: userError } = await userClient.auth.getUser();
  const user = userResult?.user;
  if (userError || !user) return jsonResponse(401, { ok: false, code: 'INVALID_SESSION' }, origin);

  // Authenticated health probe: confirms deployment, CORS, session validation,
  // admin profile access and AES-256 key readiness without exposing secrets.
  if (action === 'health') {
    const { data: capabilities, error: capabilityError } = await userClient.rpc('hx_my_admin_capabilities');
    if (capabilityError || (capabilities as { is_admin?: boolean } | null)?.is_admin !== true) {
      return jsonResponse(403, { ok: false, code: 'ADMIN_PROFILE_REQUIRED' }, origin);
    }
    const encodedKey = Deno.env.get('HX_INTEGRATION_ENCRYPTION_KEY') || '';
    let encryptionReady = false;
    try {
      encryptionReady = atob(encodedKey).length === 32;
    } catch {
      encryptionReady = false;
    }
    return jsonResponse(200, { ok: true, ready: true, encryption_ready: encryptionReady }, origin);
  }

  if (!uuidPattern.test(integrationId)) return jsonResponse(400, { ok: false, code: 'INVALID_INTEGRATION_ID' }, origin);

  const { data: integration, error: integrationError } = await serviceClient
    .from('hx_integrations')
    .select('id,provider_code,status,scope_type,scope_id')
    .eq('id', integrationId)
    .maybeSingle();
  if (integrationError || !integration) return jsonResponse(404, { ok: false, code: 'INTEGRATION_NOT_FOUND' }, origin);

  const { data: permitted, error: permissionError } = await userClient.rpc('hx_can_access_integration', {
    _integration_id: integrationId,
    _required_level: 'manage',
  });
  if (permissionError || permitted !== true) return jsonResponse(403, { ok: false, code: 'INTEGRATION_PERMISSION_REQUIRED' }, origin);
  if (integration.status === 'disabled' && !['credential_status','delete_credentials'].includes(String(action))) {
    return jsonResponse(409, { ok: false, code: 'INTEGRATION_DISABLED' }, origin);
  }

  const startedAt = Date.now();
  const { data: storedSecret, error: secretReadError } = await serviceClient
    .from('hx_integration_secrets')
    .select('id,updated_at,key_version')
    .eq('integration_id', integrationId)
    .eq('secret_key', 'provider_credentials')
    .maybeSingle();
  if (secretReadError) return jsonResponse(503, { ok: false, code: 'CREDENTIAL_STORE_UNAVAILABLE' }, origin);

  if (action === 'credential_status') {
    return jsonResponse(200, {
      ok: true,
      configured: Boolean(storedSecret),
      updated_at: storedSecret?.updated_at ?? null,
      key_version: storedSecret?.key_version ?? null,
    }, origin);
  }

  if (action === 'check_configuration') {
    const configured = Boolean(storedSecret);
    const status = configured ? 'succeeded' : 'skipped';
    const safeMessage = configured
      ? 'Encrypted credentials are present; no external provider request was made.'
      : 'Credentials are not configured; no external provider request was made.';
    const { error: logError } = await serviceClient.from('hx_integration_checks').insert({
      integration_id: integrationId,
      provider_code: integration.provider_code,
      scope_type: integration.scope_type,
      scope_id: integration.scope_id,
      check_type: 'configuration',
      status,
      safe_message: safeMessage,
      error_code: configured ? null : 'CREDENTIALS_MISSING',
      latency_ms: Date.now() - startedAt,
      actor_user_id: user.id,
    });
    if (logError) return jsonResponse(503, { ok: false, code: 'CHECK_LOG_FAILED' }, origin);
    return jsonResponse(200, { ok: true, configured, status, message: safeMessage }, origin);
  }

  if (action === 'store_credentials') {
    if (integration.status === 'connected') return jsonResponse(409, { ok: false, code: 'DISABLE_BEFORE_ROTATING_CREDENTIALS' }, origin);
    const credentials = validateCredentials(body.credentials);
    if (!credentials) return jsonResponse(400, { ok: false, code: 'INVALID_CREDENTIAL_PAYLOAD' }, origin);
    let encrypted: { ciphertext: string; iv: string };
    try {
      encrypted = await encryptJson(credentials, Deno.env.get('HX_INTEGRATION_ENCRYPTION_KEY') || '', `${integrationId}:${integration.provider_code}:v1`, 1);
    } catch (error) {
      const code = error instanceof Error ? error.message : 'ENCRYPTION_FAILED';
      return jsonResponse(503, { ok: false, code }, origin);
    }
    const { error: saveError } = await serviceClient.from('hx_integration_secrets').upsert({
      integration_id: integrationId,
      secret_key: 'provider_credentials',
      ciphertext: encrypted.ciphertext,
      iv: encrypted.iv,
      key_version: encrypted.key_version,
      created_by: user.id,
      updated_by: user.id,
    }, { onConflict: 'integration_id,secret_key' });
    if (saveError) return jsonResponse(503, { ok: false, code: 'CREDENTIAL_SAVE_FAILED' }, origin);
    const { error: statusError } = await serviceClient.from('hx_integrations')
      .update({ status: 'credentials_configured', updated_by: user.id })
      .eq('id', integrationId);
    if (statusError) return jsonResponse(503, { ok: false, code: 'STATUS_UPDATE_FAILED' }, origin);
    const { error: logError } = await serviceClient.from('hx_integration_checks').insert({
      integration_id: integrationId,
      provider_code: integration.provider_code,
      scope_type: integration.scope_type,
      scope_id: integration.scope_id,
      check_type: 'configuration',
      status: 'succeeded',
      safe_message: 'Credentials encrypted and saved; external provider connection has not been tested.',
      latency_ms: Date.now() - startedAt,
      actor_user_id: user.id,
    });
    if (logError) return jsonResponse(503, { ok: false, code: 'CREDENTIAL_AUDIT_FAILED' }, origin);
    return jsonResponse(200, { ok: true, configured: true, status: 'credentials_configured' }, origin);
  }

  if (action === 'delete_credentials') {
    if (integration.status === 'connected') return jsonResponse(409, { ok: false, code: 'DISABLE_BEFORE_REMOVING_CREDENTIALS' }, origin);
    const { error: deleteError } = await serviceClient.from('hx_integration_secrets')
      .delete().eq('integration_id', integrationId).eq('secret_key', 'provider_credentials');
    if (deleteError) return jsonResponse(503, { ok: false, code: 'CREDENTIAL_DELETE_FAILED' }, origin);
    if (integration.status !== 'disabled') {
      const { error: statusError } = await serviceClient.from('hx_integrations')
        .update({ status: 'awaiting_credentials', updated_by: user.id })
        .eq('id', integrationId);
      if (statusError) return jsonResponse(503, { ok: false, code: 'STATUS_UPDATE_FAILED' }, origin);
    }
    const { error: logError } = await serviceClient.from('hx_integration_checks').insert({
      integration_id: integrationId,
      provider_code: integration.provider_code,
      scope_type: integration.scope_type,
      scope_id: integration.scope_id,
      check_type: 'configuration',
      status: 'skipped',
      safe_message: 'Stored credentials were removed; no external provider request was made.',
      error_code: 'CREDENTIALS_REMOVED',
      latency_ms: Date.now() - startedAt,
      actor_user_id: user.id,
    });
    if (logError) return jsonResponse(503, { ok: false, code: 'CREDENTIAL_AUDIT_FAILED' }, origin);
    return jsonResponse(200, { ok: true, configured: false, status: integration.status === 'disabled' ? 'disabled' : 'awaiting_credentials' }, origin);
  }

  return jsonResponse(400, { ok: false, code: 'UNSUPPORTED_ACTION' }, origin);
}

Deno.serve((request: Request) => main(request).catch((error: unknown) => {
  // Never log request bodies, credential values, tokens, or ciphertext.
  const safeCode = error instanceof Error ? error.name : 'UNKNOWN_RUNTIME_ERROR';
  console.error('hx-integration-runtime failed:', safeCode);
  return jsonResponse(500, { ok: false, code: 'INTEGRATION_RUNTIME_ERROR' }, request.headers.get('origin'));
}));
