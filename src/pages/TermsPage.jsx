import { useDocumentTitle } from '../hooks/useDocumentTitle';
import LegalLayout from '../layouts/LegalLayout';
import { TERMS_AND_CONDITIONS } from '../data/legal';

export default function TermsPage() {
  useDocumentTitle('Terms and Conditions', 'Structured placeholder Terms and Conditions for Kadamba Software Private Limited.');

  return (
    <LegalLayout
      eyebrow="Legal Placeholder"
      title="Terms and Conditions"
      lastUpdated={TERMS_AND_CONDITIONS.lastUpdated}
      notice={TERMS_AND_CONDITIONS.notice}
      sections={TERMS_AND_CONDITIONS.sections}
    />
  );
}
