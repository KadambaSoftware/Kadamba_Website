import {
  EMAIL_REGEX,
  PHONE_REGEX,
  checkRateLimit,
  getBrevoConfig,
  jsonResponse,
  normalizeText,
  sendBrevoEmail,
} from '../_lib/brevo.js';
import {
  buildContactAdminEmail,
  buildContactAutoReplyEmail,
} from '../_lib/emailTemplates.js';

const MAX_BODY_BYTES = 64 * 1024; // 64 KB
const ADMIN_RECIPIENT = 'contact@kadamba.io';

export async function onRequestPost(context) {
  const { request, env } = context;

  const rate = checkRateLimit(request);
  if (!rate.allowed) {
    return jsonResponse(
      { success: false, message: 'Too many requests. Please wait a few minutes and try again.' },
      429
    );
  }

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ success: false, message: 'Request payload is too large.' }, 413);
  }

  let body;
  try {
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return jsonResponse({ success: false, message: 'Request payload is too large.' }, 413);
    }
    body = JSON.parse(rawText);
  } catch {
    return jsonResponse({ success: false, message: 'Invalid JSON request body.' }, 400);
  }

  if (body?.botcheck) {
    return jsonResponse({ success: false, message: 'Spam check triggered.' }, 400);
  }

  const fullName = normalizeText(body?.fullName, 120);
  const email = normalizeText(body?.email, 160);
  const phone = normalizeText(body?.phone, 30);
  const company = normalizeText(body?.company, 140);
  const service = normalizeText(body?.service, 140);
  const message = normalizeText(body?.message, 4000);

  if (fullName.length < 2) {
    return jsonResponse({ success: false, message: 'Full name must be at least 2 characters.' }, 400);
  }
  if (!EMAIL_REGEX.test(email)) {
    return jsonResponse({ success: false, message: 'Please enter a valid email address.' }, 400);
  }
  if (!PHONE_REGEX.test(phone)) {
    return jsonResponse({ success: false, message: 'Please enter a valid phone number.' }, 400);
  }
  if (!company) {
    return jsonResponse({ success: false, message: 'Company name is required.' }, 400);
  }
  if (!service) {
    return jsonResponse({ success: false, message: 'Please select a service.' }, 400);
  }
  if (message.length < 15) {
    return jsonResponse(
      { success: false, message: 'Project description must be at least 15 characters.' },
      400
    );
  }

  try {
    const config = getBrevoConfig(env);

    const adminEmail = buildContactAdminEmail({
      fullName,
      email,
      phone,
      company,
      service,
      message,
    });

    await sendBrevoEmail(env, {
      senderName: 'Kadamba Software',
      senderEmail: config.senderEmail,
      to: { email: ADMIN_RECIPIENT, name: 'Kadamba Software' },
      replyTo: { email, name: fullName },
      subject: adminEmail.subject,
      htmlContent: adminEmail.htmlContent,
    });

    const autoReplyEmail = buildContactAutoReplyEmail({ name: fullName });

    // Send customer auto-reply; do not fail enquiry if auto-reply encounters a transient error
    await sendBrevoEmail(env, {
      senderName: 'Kadamba Software',
      senderEmail: config.senderEmail,
      to: { email, name: fullName },
      subject: autoReplyEmail.subject,
      htmlContent: autoReplyEmail.htmlContent,
    }).catch(() => {});

    return jsonResponse({
      success: true,
      message:
        'Thank you for reaching out. Your enquiry has been sent to our team, and a confirmation email has been sent to your inbox.',
    });
  } catch (err) {
    if (err.message === 'BREVO_NOT_CONFIGURED') {
      return jsonResponse(
        {
          success: false,
          message:
            'Email delivery service is not configured yet. Please set BREVO_API_KEY in Cloudflare Pages.',
        },
        503
      );
    }

    return jsonResponse(
      {
        success: false,
        message: 'Unable to send your enquiry right now. Please try again later.',
      },
      502
    );
  }
}
