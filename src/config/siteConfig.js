/**
 * ============================================================================
 *  ORCHESTWARE: CENTRAL SITE CONFIGURATION
 * ============================================================================
 *
 *  Every business detail that may change lives here. Components, metadata,
 *  structured data and the sitemap all read from this file, so a change made
 *  here updates the whole site on the next build.
 *
 *  Items marked  >>> REPLACE  are placeholders or values you still need to
 *  supply. Items marked  (optional)  can stay empty: the site hides them.
 *
 *  SECURITY: this file is bundled into the public website. NEVER put API
 *  keys, passwords, Google service-account JSON or any other secret here.
 *  The Google Apps Script web-app URL is safe to publish: it only accepts
 *  enquiries, and the script itself validates every submission.
 * ============================================================================
 */

const siteConfig = {
  // --------------------------------------------------------------------------
  // Brand
  // --------------------------------------------------------------------------
  brandName: "Orchestware",
  /** Short tagline (footer + structured data). */
  tagline:
    "AI Workflow Intelligence & Automation, with web and mobile engineering.",

  /**
   * Canonical production URL, WITH trailing slash. Used for canonical links,
   * Open Graph URLs, the sitemap and JSON-LD.
   */
  siteUrl: "https://orchestware.com/",

  // --------------------------------------------------------------------------
  // Contact details
  // --------------------------------------------------------------------------
  contactEmail: "orchestware@gmail.com",

  /**
   * >>> REPLACE (optional): business phone in international format,
   * e.g. '+91 98765 43210'. Leave empty to keep it off the site; the original
   * site shows no phone number, so nothing is displayed while this is empty.
   */
  phone: "8807207198",

  /** Business address, as shown in the footer and in structured data. */
  address: {
    streetAddress: "G Block, 10th Street, SRP Nagar, Kolathur",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600099",
    addressCountry: "IN",
    countryName: "India",
  },

  /**
   * >>> REPLACE (optional): public social profile URLs. Empty values are
   * ignored everywhere (they are not rendered and not added to JSON-LD).
   * Only add profiles that genuinely exist.
   */
  social: {
    linkedin: "",
    x: "", // e.g. 'https://x.com/orchestware'
    github: "",
    instagram: "",
    facebook: "",
    youtube: "",
  },
  /** >>> REPLACE (optional): X/Twitter handle incl. '@', for Twitter cards. */
  twitterHandle: "",

  // --------------------------------------------------------------------------
  // Founder (shown in "Work Directly With Your Engineer")
  // --------------------------------------------------------------------------
  founder: {
    name: "Vigneshwaran",
    title: "Founder & Software Engineer, Orchestware",
  },

  // --------------------------------------------------------------------------
  // Integrations
  // --------------------------------------------------------------------------
  /**
   * >>> REPLACE: Google Apps Script web-app URL that stores enquiries in
   * Google Sheets. It looks like:
   *   https://script.google.com/macros/s/AKfycb.../exec
   * See README → "Google Sheets contact form". While this is empty the form
   * tells visitors to email instead (same behaviour as the original site).
   */
  contactFormEndpoint:
    "https://script.google.com/macros/s/AKfycbzsn4AMheFZOHFdkTSgvwUKY-JsVursdjEY3QwB_l8CPZ3H9_7pwJ6VB8ObD9g73nl0/exec",

  /**
   * >>> REPLACE: hosted (live) URL of the interactive 3D store demo shown in
   * "Engineering in Practice". Use the live site URL, not a repository link.
   * While empty, the button shows "Demo link coming soon."
   */
  demoUrl: "",

  /** Subject line used by every "email us for a free prototype" link. */
  prototypeEmailSubject:
    "Request a Personalised Product Prototype – Orchestware",

  // --------------------------------------------------------------------------
  // Logos and icons (files live in /public)
  // --------------------------------------------------------------------------
  logos: {
    /** Full logo, transparent background, original framing (1024px). */
    main: "/logos/orchestware-logo.png",
    /** Compact mark for the navigation bar (shown at 40px, 2x+ for retina). */
    nav: "/logos/orchestware-mark-96.png",
    /** Mark in the centre of the hero animation (shown at 120px). */
    hero: "/logos/orchestware-mark-320.png",
    /** Tight mark (circle only) for light backgrounds. */
    markLight: "/logos/orchestware-mark-light-bg.png",
    /** Mark on a cream disc, for dark backgrounds. */
    markDark: "/logos/orchestware-mark-dark-bg.png",
    /** Square social-media profile image. */
    socialProfile: "/images/orchestware-social-profile.png",
  },
  icons: {
    favicon: "/icons/favicon.ico",
    favicon16: "/icons/favicon-16.png",
    favicon32: "/icons/favicon-32.png",
    // Multiples of 48px: the sizes Google Search uses for result favicons.
    favicon48: "/icons/favicon-48.png",
    favicon96: "/icons/favicon-96.png",
    favicon192: "/icons/favicon-192.png",
    appleTouch: "/icons/apple-touch-icon.png",
    icon192: "/icons/icon-192.png",
    icon512: "/icons/icon-512.png",
  },
  /** Open Graph / Twitter share image (1200 x 630). */
  ogImage: {
    url: "/images/og-image.png",
    width: 1200,
    height: 630,
    alt: "Orchestware: Make Your Business Work Smarter.",
  },

  // --------------------------------------------------------------------------
  // SEO
  // --------------------------------------------------------------------------
  seo: {
    title: "Orchestware | AI Workflow Intelligence & Business Automation",
    description:
      "Orchestware builds AI-powered business automation, intelligent workflows, business insights and custom web and mobile software solutions.",
    keywords: [
      "AI workflow automation",
      "AI business automation",
      "business process automation",
      "intelligent document processing",
      "AI integration services",
      "business intelligence solutions",
      "custom web applications",
      "mobile application development",
      "Orchestware",
    ],
    locale: "en_US",
    /** Brand colour for browser UI (matches the site's dark nav). */
    themeColor: "#0B0B0F",
    backgroundColor: "#F6F3EA",
  },

  // --------------------------------------------------------------------------
  // Business information (structured data). Only verified facts.
  // --------------------------------------------------------------------------
  business: {
    legalName: "Orchestware",
    description:
      "Founder-led software studio for AI workflow automation and business insights, supported by custom web and mobile engineering.",
    /** Services offered, as listed on the website. */
    services: [
      "AI Workflow Intelligence & Automation",
      "Business Intelligence & AI Insights",
      "Custom Web Applications",
      "Mobile Applications",
      "Existing Software Enhancement & Integrations",
    ],
    /** Copyright year shown in the footer. */
    copyrightYear: 2026,
  },

  // --------------------------------------------------------------------------
  // Navigation (order = display order). Hashes point at section ids.
  // --------------------------------------------------------------------------
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "Our Approach", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
};

// ---------------------------------------------------------------------------
// Derived helpers (no need to edit below this line)
// ---------------------------------------------------------------------------

/** mailto: link for the free-prototype request, with the subject encoded. */
export const prototypeMailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
  siteConfig.prototypeEmailSubject,
)}`;

/** Plain mailto: link. */
export const contactMailto = `mailto:${siteConfig.contactEmail}`;

/** Social profile URLs that are actually filled in. */
export const activeSocialLinks = Object.entries(siteConfig.social)
  .filter(([, url]) => Boolean(url))
  .map(([network, url]) => ({ network, url }));

/** Absolute URL for a site path, e.g. absoluteUrl('/privacy/'). */
export function absoluteUrl(path = "/") {
  return new URL(path.replace(/^\//, ""), siteConfig.siteUrl).toString();
}

export default siteConfig;
