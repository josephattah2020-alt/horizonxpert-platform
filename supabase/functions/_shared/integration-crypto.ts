export type EncryptedEnvelope = { ciphertext: string; iv: string; key_version: number };

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

async function importEncryptionKey(encodedKey: string, usage: KeyUsage[]): Promise<CryptoKey> {
  if (!encodedKey) throw new Error('ENCRYPTION_KEY_NOT_CONFIGURED');
  const rawKey = fromBase64(encodedKey);
  if (rawKey.length !== 32) throw new Error('ENCRYPTION_KEY_INVALID');
  return crypto.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, usage);
}

export async function encryptJson(
  payload: Record<string, string>,
  encodedKey: string,
  additionalDataText: string,
  keyVersion = 1,
): Promise<EncryptedEnvelope> {
  if (keyVersion !== 1) throw new Error('UNSUPPORTED_ENCRYPTION_KEY_VERSION');
  const key = await importEncryptionKey(encodedKey, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const additionalData = encoder.encode(additionalDataText);
  const plaintext = encoder.encode(JSON.stringify(payload));
  const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData, tagLength: 128 }, key, plaintext);
  return { ciphertext: toBase64(new Uint8Array(encrypted)), iv: toBase64(iv), key_version: keyVersion };
}

export async function decryptJson<T extends Record<string, string>>(
  envelope: EncryptedEnvelope,
  encodedKey: string,
  additionalDataText: string,
): Promise<T> {
  if (envelope.key_version !== 1) throw new Error('UNSUPPORTED_ENCRYPTION_KEY_VERSION');
  const key = await importEncryptionKey(encodedKey, ['decrypt']);
  const plaintext = await crypto.subtle.decrypt({
    name: 'AES-GCM',
    iv: fromBase64(envelope.iv),
    additionalData: encoder.encode(additionalDataText),
    tagLength: 128,
  }, key, fromBase64(envelope.ciphertext));
  const parsed = JSON.parse(decoder.decode(plaintext));
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('INVALID_DECRYPTED_PAYLOAD');
  return parsed as T;
}
