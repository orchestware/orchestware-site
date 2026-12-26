import siteConfig, { absoluteUrl, activeSocialLinks } from '@/config/siteConfig';

/**
 * Build Next.js Metadata for a page. Everything comes from siteConfig, so the
 * values are baked into the static HTML at build time (no client-side DOM
 * manipulation).
 *
 * @param {object} [opts]
 * @param {string} [opts.title]       Full page title (defaults to the SEO title).
 * @param {string} [opts.description] Page description.
 * @param {string} [opts.path]        Path with trailing slash, e.g. '/privacy/'.
 */
export function buildMetadata({ title, description, path = '/' } = {}) {
  const { seo, brandName, ogImage, icons, twitterHandle } = siteConfig;
  const pageTitle = title || seo.title;
  const pageDescription = description || seo.description;
  const url = absoluteUrl(path);

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: pageTitle,
    description: pageDescription,
    keywords: seo.keywords,
    applicationName: brandName,
    authors: [{ name: siteConfig.founder.name }],
    creator: brandName,
    publisher: brandName,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: brandName,
      title: pageTitle,
      description: pageDescription,
      locale: seo.locale,
      images: [
        {
          url: ogImage.url,
          width: ogImage.width,
          height: ogImage.height,
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
      ...(twitterHandle ? { site: twitterHandle, creator: twitterHandle } : {}),
    },
    icons: {
      icon: [
        { url: icons.favicon, sizes: 'any' },
        // Larger PNGs first in size order; Google Search picks a 48px-multiple.
        { url: icons.favicon192, sizes: '192x192', type: 'image/png' },
        { url: icons.favicon96, sizes: '96x96', type: 'image/png' },
        { url: icons.favicon48, sizes: '48x48', type: 'image/png' },
        { url: icons.favicon32, sizes: '32x32', type: 'image/png' },
        { url: icons.favicon16, sizes: '16x16', type: 'image/png' },
      ],
      apple: [{ url: icons.appleTouch, sizes: '180x180', type: 'image/png' }],
    },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

/**
 * JSON-LD structured data: Organization + ProfessionalService + WebSite.
 * Only verified facts from siteConfig are included: no ratings, reviews,
 * awards or customer numbers.
 */
export function buildJsonLd() {
  const { brandName, business, address, contactEmail, phone, founder } =
    siteConfig;
  const orgId = absoluteUrl('/#organization');
  const sameAs = activeSocialLinks.map((s) => s.url);

  const postalAddress = {
    '@type': 'PostalAddress',
    streetAddress: address.streetAddress,
    addressLocality: address.addressLocality,
    addressRegion: address.addressRegion,
    postalCode: address.postalCode,
    addressCountry: address.addressCountry,
  };

  const contactPoint = {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: contactEmail,
    ...(phone ? { telephone: phone } : {}),
    availableLanguage: ['English'],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': orgId,
        name: brandName,
        legalName: business.legalName,
        url: siteConfig.siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl(siteConfig.logos.main),
          width: 1024,
          height: 1024,
        },
        image: absoluteUrl(siteConfig.ogImage.url),
        description: business.description,
        slogan: siteConfig.tagline,
        email: contactEmail,
        ...(phone ? { telephone: phone } : {}),
        address: postalAddress,
        contactPoint,
        founder: { '@type': 'Person', name: founder.name, jobTitle: founder.title },
        knowsAbout: [
          'AI workflow automation',
          'Business process automation',
          'Intelligent document processing',
          'AI integration services',
          'Business intelligence',
          'Custom web application development',
          'Mobile application development',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${brandName} services`,
          itemListElement: business.services.map((name) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name },
          })),
        },
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': absoluteUrl('/#website'),
        url: siteConfig.siteUrl,
        name: brandName,
        inLanguage: 'en',
        publisher: { '@id': orgId },
      },
    ],
  };
}
