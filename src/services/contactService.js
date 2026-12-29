const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Contact Us submission workflow via Web3Forms.
 * Routes enquiries to the official company email configured for the public access key.
 */
export async function submitContactEnquiry(payload) {
  if (payload.botcheck) {
    throw new Error('Spam check triggered.');
  }

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      success: true,
      demo: true,
      message:
        'Demo mode: All fields validated. Configure VITE_WEB3FORMS_ACCESS_KEY in .env to deliver enquiries to your official company email.',
    };
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Contact Enquiry: ${payload.service} — ${payload.fullName}`,
      from_name: payload.fullName,
      name: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      company: payload.company,
      service: payload.service,
      budget: payload.budget || 'Not specified',
      message: payload.message,
      botcheck: '',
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
    demo: false,
    message:
      'Thank you for reaching out. Your enquiry has been sent to our team, and we will respond shortly.',
  };
}
