import { absoluteUrl } from '@/config/siteConfig';

// Required for `output: 'export'`: the sitemap is written to out/sitemap.xml
// at build time.
export const dynamic = 'force-static';

/** Sitemap. Add new pages here as the site grows. */
export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: absoluteUrl('/'), lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/privacy/'), lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
