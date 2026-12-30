/**
 * Contact Us submission workflow via Cloudflare Pages Function (/api/contact)
 * backed by the Brevo Transactional Email API.
 */
export async function submitContactEnquiry(payload) {
  if (payload.botcheck) {
    throw new Error('Spam check triggered.');
  }

  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      company: payload.company,
      service: payload.service,
      message: payload.message,
      botcheck: payload.botcheck || '',
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.success) {
    throw new Error(
      data.message || 'Unable to send your enquiry right now. Please try again later.'
    );
  }

  return {
    success: true,
    message:
      data.message ||
      'Thank you for reaching out. Your enquiry has been sent to our team, and a confirmation email has been sent to your inbox.',
  };
}
