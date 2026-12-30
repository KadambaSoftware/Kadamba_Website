import { escapeHtml } from './brevo.js';

function wrapEmailLayout({ preheader, eyebrow, headerTitle, headerAccent, headerSubtitle, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(headerTitle)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F8F1;font-family:'Inter','Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#263238;-webkit-font-smoothing:antialiased;">
  <span style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${escapeHtml(preheader)}</span>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F4F8F1;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E7EB;">
          <!-- Top Brand Accent Bar -->
          <tr>
            <td style="height:5px;background-color:#57952D;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Editorial White Header (Matches Kadamba Website Theme) -->
          <tr>
            <td style="padding:28px 32px 22px 32px;border-bottom:1px solid #E5E7EB;background-color:#FFFFFF;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#F4F8F1;border:1px solid #A6D957;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#57952D;">
                      ${escapeHtml(eyebrow)}
                    </span>
                  </td>
                  <td align="right" valign="middle" style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#64748B;">
                    KADAMBA.IO
                  </td>
                </tr>
              </table>

              <h1 style="margin:16px 0 0 0;font-size:24px;line-height:1.25;font-weight:800;letter-spacing:-0.4px;color:#263238;">
                ${escapeHtml(headerTitle)}${
                  headerAccent
                    ? ` <span style="color:#57952D;">${escapeHtml(headerAccent)}</span>`
                    : ''
                }
              </h1>
              ${
                headerSubtitle
                  ? `<p style="margin:8px 0 0 0;font-size:14px;line-height:1.55;color:#64748B;">${escapeHtml(headerSubtitle)}</p>`
                  : ''
              }
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:28px 32px;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Minimal Editorial Footer -->
          <tr>
            <td style="background-color:#F4F8F1;padding:20px 32px;border-top:1px solid #E5E7EB;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="top">
                    <p style="margin:0;font-size:12px;font-weight:700;color:#263238;">
                      Kadamba Software Private Limited
                    </p>
                    <p style="margin:4px 0 0 0;font-size:11px;line-height:1.5;color:#64748B;">
                      Technology Rooted in Growth · Madhapur, Hyderabad
                    </p>
                  </td>
                  <td align="right" valign="middle" style="white-space:nowrap;">
                    <a href="https://kadamba.io" style="font-size:12px;font-weight:700;color:#57952D;text-decoration:none;">
                      https://kadamba.io &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderFieldRows(fields) {
  const rows = fields
    .map(
      ({ label, value }, idx) => `
      <tr>
        <td width="34%" valign="top" style="padding:11px 0;${idx < fields.length - 1 ? 'border-bottom:1px solid #E5E7EB;' : ''}font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#57952D;">
          ${escapeHtml(label)}
        </td>
        <td width="66%" valign="top" style="padding:11px 0 11px 14px;${idx < fields.length - 1 ? 'border-bottom:1px solid #E5E7EB;' : ''}font-size:14px;line-height:1.55;color:#263238;word-break:break-word;">
          ${value}
        </td>
      </tr>`
    )
    .join('');

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #E5E7EB;border-bottom:1px solid #E5E7EB;border-collapse:collapse;">
    ${rows}
  </table>`;
}

/**
 * 1. Contact Form — Admin Notification Email
 */
export function buildContactAdminEmail(data) {
  const safeMessage = escapeHtml(data.message).replace(/\r?\n/g, '<br />');

  const tableHtml = renderFieldRows([
    { label: 'Full Name', value: `<strong>${escapeHtml(data.fullName)}</strong>` },
    {
      label: 'Email Address',
      value: `<a href="mailto:${escapeHtml(data.email)}" style="color:#57952D;text-decoration:none;font-weight:600;">${escapeHtml(data.email)}</a>`,
    },
    { label: 'Phone Number', value: escapeHtml(data.phone) },
    { label: 'Company Name', value: escapeHtml(data.company) },
    { label: 'Service', value: escapeHtml(data.service) },
  ]);

  const bodyHtml = `
    <p style="margin:0 0 18px 0;font-size:14px;line-height:1.65;color:#64748B;">
      A new business enquiry was submitted through the Contact Us page on <strong style="color:#263238;">kadamba.io</strong>.
    </p>
    ${tableHtml}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;border-left:3px solid #57952D;background-color:#F4F8F1;border-radius:0 10px 10px 0;">
      <tr>
        <td style="padding:16px 18px;">
          <p style="margin:0 0 6px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#57952D;">
            Project Description / Message
          </p>
          <p style="margin:0;font-size:14px;line-height:1.65;color:#263238;">
            ${safeMessage}
          </p>
        </td>
      </tr>
    </table>
  `;

  return {
    subject: `New Business Enquiry - ${data.fullName}`,
    htmlContent: wrapEmailLayout({
      preheader: `New business enquiry from ${data.fullName} (${data.company})`,
      eyebrow: 'Business Enquiry',
      headerTitle: 'New Enquiry from',
      headerAccent: data.fullName,
      headerSubtitle: `${data.company} · ${data.service}`,
      bodyHtml,
    }),
  };
}

/**
 * 2. Contact Form — Customer Auto-Reply Acknowledgement
 */
export function buildContactAutoReplyEmail({ name }) {
  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.65;color:#263238;">
      Dear <strong>${escapeHtml(name)}</strong>,
    </p>
    <p style="margin:0 0 14px 0;font-size:14px;line-height:1.7;color:#64748B;">
      Thank you for contacting <strong style="color:#263238;">Kadamba Software Private Limited</strong>. We confirm that your enquiry has been successfully received.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:18px 0 22px 0;border-left:3px solid #57952D;background-color:#F4F8F1;border-radius:0 10px 10px 0;">
      <tr>
        <td style="padding:14px 18px;font-size:14px;line-height:1.65;color:#263238;">
          Our engineering and consulting team will carefully review your requirements and follow up with you regarding next steps.
        </td>
      </tr>
    </table>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px 0;">
      <tr>
        <td style="background-color:#57952D;border-radius:999px;">
          <a href="https://kadamba.io" style="display:inline-block;padding:12px 24px;font-size:13px;font-weight:700;color:#FFFFFF;text-decoration:none;">
            Visit kadamba.io &rarr;
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:0;font-size:13px;line-height:1.6;color:#64748B;">
      Warm regards,<br />
      <strong style="color:#263238;">Kadamba Software Team</strong>
    </p>
  `;

  return {
    subject: 'Thank You for Contacting Kadamba Software',
    htmlContent: wrapEmailLayout({
      preheader: 'We have received your enquiry at Kadamba Software Private Limited.',
      eyebrow: 'Enquiry Confirmed',
      headerTitle: 'Thank You for',
      headerAccent: 'Contacting Us.',
      headerSubtitle: 'Your message has been delivered to our team.',
      bodyHtml,
    }),
  };
}

/**
 * 3. Careers Form — Admin Notification Email
 */
export function buildCareersAdminEmail(data) {
  const safeMessage = data.message
    ? escapeHtml(data.message).replace(/\r?\n/g, '<br />')
    : '<span style="color:#64748B;">None provided</span>';

  const tableHtml = renderFieldRows([
    { label: 'Full Name', value: `<strong>${escapeHtml(data.fullName)}</strong>` },
    {
      label: 'Email Address',
      value: `<a href="mailto:${escapeHtml(data.email)}" style="color:#57952D;text-decoration:none;font-weight:600;">${escapeHtml(data.email)}</a>`,
    },
    { label: 'Phone Number', value: escapeHtml(data.phone) },
    { label: 'Position', value: `<strong>${escapeHtml(data.position)}</strong>` },
    { label: 'Experience', value: escapeHtml(data.experience) },
    { label: 'Key Skills', value: escapeHtml(data.skills) },
    {
      label: 'LinkedIn',
      value: `<a href="${escapeHtml(data.linkedinUrl)}" style="color:#57952D;text-decoration:none;">${escapeHtml(data.linkedinUrl)}</a>`,
    },
    {
      label: 'Portfolio / GitHub',
      value: data.portfolioUrl
        ? `<a href="${escapeHtml(data.portfolioUrl)}" style="color:#57952D;text-decoration:none;">${escapeHtml(data.portfolioUrl)}</a>`
        : '<span style="color:#64748B;">Not provided</span>',
    },
    {
      label: 'PDF Resume',
      value: `${escapeHtml(data.resumeFilename)} (${escapeHtml(data.resumeSizeLabel)})`,
    },
  ]);

  const bodyHtml = `
    <p style="margin:0 0 18px 0;font-size:14px;line-height:1.65;color:#64748B;">
      A new candidate application has been submitted via the Kadamba Careers page. The applicant&rsquo;s PDF resume is attached to this email.
    </p>
    ${tableHtml}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;border-left:3px solid #57952D;background-color:#F4F8F1;border-radius:0 10px 10px 0;">
      <tr>
        <td style="padding:16px 18px;">
          <p style="margin:0 0 6px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#57952D;">
            Additional Message
          </p>
          <p style="margin:0;font-size:14px;line-height:1.65;color:#263238;">
            ${safeMessage}
          </p>
        </td>
      </tr>
    </table>
  `;

  return {
    subject: `New Career Application - ${data.position}`,
    htmlContent: wrapEmailLayout({
      preheader: `New career application from ${data.fullName} for ${data.position}`,
      eyebrow: 'Careers Portal',
      headerTitle: 'New Application:',
      headerAccent: data.position,
      headerSubtitle: `Candidate: ${data.fullName} · ${data.experience}`,
      bodyHtml,
    }),
  };
}

/**
 * 4. Careers Form — Applicant Auto-Reply Acknowledgement
 */
export function buildCareersAutoReplyEmail({ name, position }) {
  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.65;color:#263238;">
      Dear <strong>${escapeHtml(name)}</strong>,
    </p>
    <p style="margin:0 0 14px 0;font-size:14px;line-height:1.7;color:#64748B;">
      Thank you for applying for the <strong style="color:#263238;">${escapeHtml(position)}</strong> role at <strong style="color:#263238;">Kadamba Software Private Limited</strong>. We confirm that your application and resume have been received.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:18px 0 22px 0;border-left:3px solid #57952D;background-color:#F4F8F1;border-radius:0 10px 10px 0;">
      <tr>
        <td style="padding:14px 18px;font-size:14px;line-height:1.65;color:#263238;">
          Our recruitment team will review your profile and qualifications against our current hiring needs and reach out if your background aligns with the next stage.
        </td>
      </tr>
    </table>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px 0;">
      <tr>
        <td style="background-color:#57952D;border-radius:999px;">
          <a href="https://kadamba.io" style="display:inline-block;padding:12px 24px;font-size:13px;font-weight:700;color:#FFFFFF;text-decoration:none;">
            Explore Kadamba Software &rarr;
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:0;font-size:13px;line-height:1.6;color:#64748B;">
      Best regards,<br />
      <strong style="color:#263238;">Kadamba Careers Team</strong>
    </p>
  `;

  return {
    subject: 'Your Application Has Been Received - Kadamba Software',
    htmlContent: wrapEmailLayout({
      preheader: `Application received for ${position} at Kadamba Software.`,
      eyebrow: 'Application Received',
      headerTitle: 'We Have Received Your',
      headerAccent: 'Application.',
      headerSubtitle: `Role: ${position}`,
      bodyHtml,
    }),
  };
}
