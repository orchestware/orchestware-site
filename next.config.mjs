/**
 * Static export for GitHub Pages (no Node.js server at runtime).
 *
 * The site is served from the root of the custom domain
 * https://orchestware.com/, so no basePath is used and every asset path is
 * root-relative (/logos/..., /_next/...).
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // /privacy -> /privacy/index.html, which GitHub Pages serves natively.
  trailingSlash: true,
  images: {
    // The Next.js image optimiser needs a server; images are pre-sized instead.
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
