import { Inter, Playfair_Display } from 'next/font/google';
import siteConfig from '@/config/siteConfig';
import { buildMetadata, buildJsonLd } from '@/lib/seo';
import './globals.css';

// Same families and weights the original loaded from Google Fonts, now
// self-hosted at build time (no third-party request, no layout shift).
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
});
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-playfair',
});

/**
 * Global metadata (Next.js Metadata API). Rendered into the static HTML <head>
 * at build time: title, description, keywords, metadataBase, canonical,
 * robots, Open Graph, Twitter card, icons and application name.
 */
export const metadata = buildMetadata({ path: '/' });

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: siteConfig.seo.themeColor,
};

// Runs before first paint: enable the reveal-on-scroll animation only when
// the visitor allows motion (mirrors the original `calm` check).
const revealBootstrap =
  "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rv-on')}catch(e){}";

export default function RootLayout({ children }) {
  const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c');
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
