export const emailPattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export const phonePattern = /^[+]?[\d\s()-]{7,20}$/;

export const urlPattern = /^https?:\/\/[^\s$.?#].[^\s]*$/i;

export const MAX_RESUME_SIZE_MB = Number(import.meta.env.VITE_MAX_RESUME_SIZE_MB) || 4;
export const MAX_RESUME_SIZE_BYTES = MAX_RESUME_SIZE_MB * 1024 * 1024;

export function validatePdfResume(file) {
  if (!file) {
    return 'Please upload your resume in PDF format.';
  }
  const isPdfType =
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfType) {
    return 'Only PDF (.pdf) files are accepted for resume uploads.';
  }
  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return `Resume file size must be ${MAX_RESUME_SIZE_MB} MB or less.`;
  }
  return true;
}
