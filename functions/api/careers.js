import {
  EMAIL_REGEX,
  PHONE_REGEX,
  URL_REGEX,
  arrayBufferToBase64,
  checkRateLimit,
  getBrevoConfig,
  jsonResponse,
  normalizeText,
  sendBrevoEmail,
} from '../_lib/brevo.js';
import {
  buildCareersAdminEmail,
  buildCareersAutoReplyEmail,
} from '../_lib/emailTemplates.js';

const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4 MB
const MAX_MULTIPART_BYTES = 6 * 1024 * 1024; // 6 MB total multipart request limit
const ADMIN_RECIPIENT = 'contact@kadamba.io';

function sanitizeFilename(filename) {
  const base = String(filename || 'resume.pdf')
    .replace(/[/\\?%*:|"<>]/g, '_')
    .trim();
  if (!base.toLowerCase().endsWith('.pdf')) {
    return `${base}.pdf`;
  }
  return base.slice(0, 120);
}

function isPdfHeader(arrayBuffer) {
  if (arrayBuffer.byteLength < 5) return false;
  const header = new Uint8Array(arrayBuffer.slice(0, 5));
  // %PDF-
  return (
    header[0] === 0x25 &&
    header[1] === 0x50 &&
    header[2] === 0x44 &&
    header[3] === 0x46 &&
    header[4] === 0x2d
  );
}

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
  if (contentLength > MAX_MULTIPART_BYTES) {
    return jsonResponse(
      { success: false, message: 'Uploaded request exceeds maximum allowed size.' },
      413
    );
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ success: false, message: 'Invalid multipart form submission.' }, 400);
  }

  if (formData.get('_honey')) {
    return jsonResponse({ success: false, message: 'Spam check triggered.' }, 400);
  }

  const fullName = normalizeText(formData.get('fullName'), 120);
  const email = normalizeText(formData.get('email'), 160);
  const phone = normalizeText(formData.get('phone'), 30);
  const experience = normalizeText(formData.get('experience'), 80);
  const position = normalizeText(formData.get('position'), 140);
  const skills = normalizeText(formData.get('skills'), 400);
  const linkedinUrl = normalizeText(formData.get('linkedinUrl'), 300);
  const portfolioUrl = normalizeText(formData.get('portfolioUrl'), 300);
  const message = normalizeText(formData.get('message'), 3000);
  const resume = formData.get('resume');

  if (fullName.length < 2) {
    return jsonResponse({ success: false, message: 'Full name must be at least 2 characters.' }, 400);
  }
  if (!EMAIL_REGEX.test(email)) {
    return jsonResponse({ success: false, message: 'Please enter a valid email address.' }, 400);
  }
  if (!PHONE_REGEX.test(phone)) {
    return jsonResponse({ success: false, message: 'Please enter a valid phone number.' }, 400);
  }
  if (!experience) {
    return jsonResponse({ success: false, message: 'Total experience is required.' }, 400);
  }
  if (!position) {
    return jsonResponse({ success: false, message: 'Position is required.' }, 400);
  }
  if (!skills) {
    return jsonResponse({ success: false, message: 'Key skills are required.' }, 400);
  }
  if (!URL_REGEX.test(linkedinUrl)) {
    return jsonResponse({ success: false, message: 'Please enter a valid LinkedIn URL.' }, 400);
  }
  if (portfolioUrl && !URL_REGEX.test(portfolioUrl)) {
    return jsonResponse({ success: false, message: 'Please enter a valid Portfolio / GitHub URL.' }, 400);
  }

  // Server-side PDF resume validation & base64 encoding
  if (!resume || typeof resume === 'string' || typeof resume.arrayBuffer !== 'function') {
    return jsonResponse({ success: false, message: 'Please attach your resume in PDF format.' }, 400);
  }

  const isPdfExtension = String(resume.name || '').toLowerCase().endsWith('.pdf');
  const isPdfMime = resume.type === 'application/pdf' || resume.type === '';
  if (!isPdfExtension || !isPdfMime) {
    return jsonResponse(
      { success: false, message: 'Only PDF (.pdf) files are accepted for resume uploads.' },
      400
    );
  }

  if (resume.size <= 0 || resume.size > MAX_RESUME_BYTES) {
    return jsonResponse(
      { success: false, message: 'Resume file size must be between 1 byte and 4 MB.' },
      400
    );
  }

  let base64Resume;
  try {
    const buffer = await resume.arrayBuffer();
    if (buffer.byteLength > MAX_RESUME_BYTES || !isPdfHeader(buffer)) {
      return jsonResponse(
        { success: false, message: 'The uploaded file is not a valid PDF document.' },
        400
      );
    }
    base64Resume = arrayBufferToBase64(buffer);
  } catch {
    return jsonResponse(
      { success: false, message: 'Unable to process the uploaded PDF resume.' },
      400
    );
  }

  const safeFilename = sanitizeFilename(resume.name);
  const resumeSizeLabel = `${(resume.size / (1024 * 1024)).toFixed(2)} MB`;

  try {
    const config = getBrevoConfig(env);

    const adminEmail = buildCareersAdminEmail({
      fullName,
      email,
      phone,
      experience,
      position,
      skills,
      linkedinUrl,
      portfolioUrl,
      message,
      resumeFilename: safeFilename,
      resumeSizeLabel,
    });

    await sendBrevoEmail(env, {
      senderName: 'Kadamba Software',
      senderEmail: config.senderEmail,
      to: { email: ADMIN_RECIPIENT, name: 'Kadamba Software' },
      replyTo: { email, name: fullName },
      subject: adminEmail.subject,
      htmlContent: adminEmail.htmlContent,
      attachments: [
        {
          name: safeFilename,
          content: base64Resume,
        },
      ],
    });

    const autoReplyEmail = buildCareersAutoReplyEmail({
      name: fullName,
      position,
    });

    await sendBrevoEmail(env, {
      senderName: 'Kadamba Careers',
      senderEmail: config.senderEmail,
      to: { email, name: fullName },
      subject: autoReplyEmail.subject,
      htmlContent: autoReplyEmail.htmlContent,
    }).catch(() => {});

    return jsonResponse({
      success: true,
      message:
        'Application submitted successfully! Your details and PDF resume have been sent to our recruitment team.',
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
        message: 'Unable to submit your application right now. Please try again later.',
      },
      502
    );
  }
}
