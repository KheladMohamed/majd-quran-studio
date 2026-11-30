const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || 'majd-quran-studio-admin-secret-key-2026';
export const SESSION_COOKIE_NAME = 'admin_session';

// ================= SESSION TOKEN (Web Crypto API - Works in Edge & Node) ================= //

export async function signSessionToken(
  username: string,
  role: 'user' | 'admin' = 'user',
  durationMs: number = 7 * 24 * 60 * 60 * 1000
): Promise<string> {
  const enc = new TextEncoder();
  const expiresAt = Date.now() + durationMs;
  const userEnc = encodeURIComponent(username).replace(/\./g, '%2E');
  const payload = `${userEnc}.${role}.${expiresAt}`;

  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(SESSION_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const sigBuffer = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  const signatureHex = Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return `${payload}.${signatureHex}`;
}

export async function verifySessionToken(
  token: string
): Promise<{ valid: boolean; username?: string; role?: 'user' | 'admin' }> {
  try {
    if (!token) return { valid: false };

    const parts = token.split('.');
    if (parts.length < 3) {
      return { valid: false };
    }

    const signatureHex = parts[parts.length - 1];
    const expStr = parts[parts.length - 2];
    const rolePart = parts[parts.length - 3];
    const isRolePart = parts.length >= 4 && (rolePart === 'admin' || rolePart === 'user');
    const userEnc = parts.slice(0, isRolePart ? -3 : -2).join('.');
    const username = decodeURIComponent(userEnc);
    const role: 'user' | 'admin' = isRolePart
      ? rolePart
      : username === 'Khelad@attia' || username === 'admin'
        ? 'admin'
        : 'user';
    const expiresAt = Number(expStr);
    const payload = isRolePart
      ? `${userEnc}.${rolePart}.${expStr}`
      : `${userEnc}.${expStr}`;

    if (isNaN(expiresAt) || Date.now() > expiresAt) {
      return { valid: false };
    }

    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(SESSION_SECRET),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const sigBytes = new Uint8Array(
      signatureHex.match(/.{1,2}/g)?.map((byte) => parseInt(byte, 16)) || []
    );

    const isValid = await crypto.subtle.verify('HMAC', key, sigBytes, enc.encode(payload));

    if (!isValid) return { valid: false };

    return { valid: true, username, role };
  } catch {
    return { valid: false };
  }
}
