import { useEffect } from 'react';
import { siteConfig } from '../../config/site';

type SeoProps = {
  title?: string;
  description?: string;
  canonicalPath?: string;
  image?: string;
};

export default function Seo({
  title,
  description,
  canonicalPath = '/',
  image = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
}: SeoProps) {
  useEffect(() => {
    document.title = title || 'Car Rental Reservations';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description || siteConfig.footerDescription);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${siteConfig.canonicalBase}${canonicalPath}`);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title || 'Car Rental Reservations');

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description || siteConfig.footerDescription);

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', image);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title || 'Car Rental Reservations');

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', description || siteConfig.footerDescription);

    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) twitterImage.setAttribute('content', image);
  }, [title, description, canonicalPath, image]);

  return null;
}
