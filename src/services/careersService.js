/**
 * Careers application submission workflow via FormSubmit.co.
 * Uses multipart/form-data (FormData) so PDF resumes are attached and routed
 * directly to the designated HR email endpoint.
 */
export async function submitCareerApplication(payload, resumeFile) {
  if (payload._honey) {
    throw new Error('Spam check triggered.');
  }

  const endpoint = import.meta.env.VITE_FORMSUBMIT_HR_ENDPOINT;

  if (!endpoint || endpoint.includes('hr@kadambasoftware.com')) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      success: true,
      demo: true,
      message:
        'Demo mode: Application and PDF resume validated. Configure VITE_FORMSUBMIT_HR_ENDPOINT in .env (your activated FormSubmit alias) to deliver applications with PDF attachments to HR.',
    };
  }

  const formData = new FormData();
  formData.append('_subject', `Career Application: ${payload.position} — ${payload.fullName}`);
  formData.append('_template', 'table');
  formData.append('_honey', '');
  formData.append('Full Name', payload.fullName);
  formData.append('Email', payload.email);
  formData.append('Phone', payload.phone);
  formData.append('Position', payload.position);
  formData.append('Experience', payload.experience);
  formData.append('Skills', payload.skills);
  formData.append('LinkedIn Profile', payload.linkedinUrl);
  formData.append('Portfolio URL', payload.portfolioUrl || 'Not provided');
  formData.append('Additional Message', payload.message || 'None');

  if (resumeFile) {
    formData.append('attachment', resumeFile, resumeFile.name);
  }

  // Note: Do NOT set Content-Type manually when sending FormData; browser sets boundary.
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
    },
    body: formData,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.success === 'false' || data.success === false) {
    throw new Error(
      data.message || 'Unable to submit your application right now. Please try again.'
    );
  }

  return {
    success: true,
    demo: false,
    message:
      'Application submitted successfully! Your details and PDF resume have been sent to our HR team.',
  };
}
