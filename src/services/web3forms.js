const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Submits form payloads to Web3Forms without a custom backend.
 * Set VITE_WEB3FORMS_ACCESS_KEY in your .env file before deploying.
 */
export async function submitToWeb3Forms(payload) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
    // Graceful local-demo fallback when key is not yet configured
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      success: true,
      demo: true,
      message:
        'Demo mode: Form validated locally. Add VITE_WEB3FORMS_ACCESS_KEY in .env to enable live email delivery.',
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
      ...payload,
    }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Unable to submit form right now. Please try again.');
  }

  return data;
}
