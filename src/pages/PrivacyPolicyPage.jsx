import { useDocumentTitle } from '../hooks/useDocumentTitle';
import LegalLayout from '../layouts/LegalLayout';
import { PRIVACY_POLICY } from '../data/legal';

export default function PrivacyPolicyPage() {
  useDocumentTitle('Privacy Policy', 'Structured placeholder Privacy Policy for Kadamba Software Private Limited.');

  return (
    <LegalLayout
      eyebrow="Legal Placeholder"
      title="Privacy Policy"
      lastUpdated={PRIVACY_POLICY.lastUpdated}
      notice={PRIVACY_POLICY.notice}
      sections={PRIVACY_POLICY.sections}
    />
  );
}
