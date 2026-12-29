import { useEffect } from 'react';

const SITE_URL = 'https://kadamba.io';

export function useDocumentTitle(title, description) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Kadamba Software Private Limited`
      : 'Kadamba Software Private Limited | Growing Ideas. Engineering the Future.';

    document.title = fullTitle;

    const canonicalUrl = `${SITE_URL}${window.location.pathname}`;
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', description);

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
