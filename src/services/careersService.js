/**
 * Careers application submission workflow via Cloudflare Pages Function (/api/careers)
 * backed by the Brevo Transactional Email API.
 * Sends multipart/form-data including the actual PDF resume file.
 */
export async function submitCareerApplication(payload, resumeFile) {
  if (payload._honey) {
    throw new Error('Spam check triggered.');
  }

  const formData = new FormData();
  formData.append('fullName', payload.fullName);
  formData.append('email', payload.email);
  formData.append('phone', payload.phone);
  formData.append('experience', payload.experience);
  formData.append('position', payload.position);
  formData.append('skills', payload.skills);
  formData.append('linkedinUrl', payload.linkedinUrl);
  formData.append('portfolioUrl', payload.portfolioUrl || '');
  formData.append('message', payload.message || '');
  formData.append('_honey', payload._honey || '');

  if (resumeFile) {
    formData.append('resume', resumeFile, resumeFile.name);
  }

  // Do NOT set Content-Type manually for FormData; the browser sets the multipart boundary.
  const response = await fetch('/api/careers', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
    },
    body: formData,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.success) {
    throw new Error(
      data.message || 'Unable to submit your application right now. Please try again.'
    );
  }

  return {
    success: true,
    message:
      data.message ||
      'Application submitted successfully! Your details and PDF resume have been sent to our recruitment team.',
  };
}
