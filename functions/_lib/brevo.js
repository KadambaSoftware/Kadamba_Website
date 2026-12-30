const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';
const DEFAULT_SENDER_EMAIL = 'contact@kadamba.io';
const DEFAULT_SENDER_NAME = 'Kadamba Software';

// Best-effort per-isolate rate limiter (for strict global rate limiting, pair with Cloudflare WAF Rate Limiting Rules)
const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 8;

export function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export function checkRateLimit(request) {
  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';

  const now = Date.now();
  const entry = rateLimitStore.get(clientIp);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(clientIp, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return { allowed: false };
  }

  entry.count += 1;
  return { allowed: true };
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function normalizeText(value, maxLength = 2000) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
export const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;
export const URL_REGEX = /^https?:\/\/[^\s$.?#].[^\s]*$/i;

export function getBrevoConfig(env) {
  const apiKey = env?.BREVO_API_KEY?.trim();
  const senderEmail = env?.BREVO_SENDER_EMAIL?.trim() || DEFAULT_SENDER_EMAIL;
  const senderName = env?.BREVO_SENDER_NAME?.trim() || DEFAULT_SENDER_NAME;

  if (!apiKey) {
    throw new Error('BREVO_NOT_CONFIGURED');
  }

  return { apiKey, senderEmail, senderName };
}

/**
 * Sends an email through Brevo Transactional Email API v3 using native fetch.
 */
export async function sendBrevoEmail(
  env,
  { senderName, senderEmail, to, replyTo, subject, htmlContent, textContent, attachments }
) {
  const config = getBrevoConfig(env);

  const body = {
    sender: {
      name: senderName || config.senderName,
      email: senderEmail || config.senderEmail,
    },
    to: Array.isArray(to) ? to : [to],
    subject,
    htmlContent,
  };

  if (textContent) {
    body.textContent = textContent;
  }

  if (replyTo) {
    body.replyTo = replyTo;
  }

  if (Array.isArray(attachments) && attachments.length > 0) {
    body.attachment = attachments;
  }

  const response = await fetch(BREVO_API_URL, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': config.apiKey,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    // Log only non-PII status code for diagnostics
    console.error(`Brevo API error: HTTP ${response.status}`);
    throw new Error('BREVO_DELIVERY_FAILED');
  }

  return response.json().catch(() => ({}));
}

/**
 * Safely encodes an ArrayBuffer to base64 in chunks (avoids call-stack overflow on 4 MB PDFs).
 */
export function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';

  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(null, chunk);
  }

  return btoa(binary);
}
