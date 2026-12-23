import siteConfig from '@/config/siteConfig';

export const dynamic = 'force-static';

/** Web app manifest, generated from siteConfig at build time. */
export default function manifest() {
  return {
    name: siteConfig.brandName,
    short_name: siteConfig.brandName,
    description: siteConfig.seo.description,
    start_url: '/',
    display: 'browser',
    background_color: siteConfig.seo.backgroundColor,
    theme_color: siteConfig.seo.themeColor,
    icons: [
      { src: siteConfig.icons.icon192, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: siteConfig.icons.icon512, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: siteConfig.icons.icon512, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
