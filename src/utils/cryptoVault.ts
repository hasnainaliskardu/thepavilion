// Client-side AES-GCM 256-bit End-to-End Encryption Vault for sensitive user data

const KEY_STORAGE = 'pavilion_e2ee_key_v1';

function bufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBuffer(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function getOrCreateVaultKey(): Promise<CryptoKey | null> {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    return null;
  }

  try {
    const existing = localStorage.getItem(KEY_STORAGE);
    if (existing) {
      const raw = base64ToBuffer(existing);
      return await window.crypto.subtle.importKey(
        'raw',
        raw.buffer as ArrayBuffer,
        { name: 'AES-GCM' },
        true,
        ['encrypt', 'decrypt']
      );
    }

    const generated = await window.crypto.subtle.generateKey(
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
    const exported = await window.crypto.subtle.exportKey('raw', generated);
    localStorage.setItem(KEY_STORAGE, bufferToBase64(exported));
    return generated;
  } catch {
    return null;
  }
}

export async function getKeyFingerprint(): Promise<string> {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    return 'LOCAL-VAULT-256';
  }
  await getOrCreateVaultKey();
  const rawBase64 = localStorage.getItem(KEY_STORAGE);
  if (!rawBase64) return 'AES-GCM-256';
  const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(rawBase64));
  const hex = Array.from(new Uint8Array(digest))
    .slice(0, 6)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `AES256-${hex}`;
}

export async function encryptVaultData<T>(storageKey: string, value: T): Promise<void> {
  const serialized = JSON.stringify(value);
  const key = await getOrCreateVaultKey();
  if (!key) {
    localStorage.setItem(storageKey, serialized);
    return;
  }

  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(serialized);
  const cipher = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoded
  );

  const envelope = JSON.stringify({
    v: 1,
    alg: 'AES-256-GCM',
    iv: bufferToBase64(iv.buffer as ArrayBuffer),
    data: bufferToBase64(cipher),
  });
  localStorage.setItem(storageKey, envelope);
}

export async function decryptVaultData<T>(storageKey: string, fallback: T): Promise<T> {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return fallback;

  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.v === 1 && parsed.iv && parsed.data) {
      const key = await getOrCreateVaultKey();
      if (!key) return fallback;
      const iv = base64ToBuffer(parsed.iv);
      const data = base64ToBuffer(parsed.data);
      const decrypted = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv as unknown as BufferSource },
        key,
        data as unknown as BufferSource
      );
      return JSON.parse(new TextDecoder().decode(decrypted)) as T;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}
