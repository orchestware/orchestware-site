# Orchestware website

The Orchestware marketing site, rebuilt from the original single-file `orchestware.html` as a **Next.js (App Router) static site** for **GitHub Pages** on **https://orchestware.com/**.

The visible design, content, section order and behaviour match the original HTML. What changed is the code underneath: components, central configuration, metadata baked into the HTML for SEO, self-hosted fonts, a working Google Sheets contact form and automated deployment.

---

## Contents

1. [Tech stack](#tech-stack)
2. [Project structure](#project-structure)
3. [Install, develop, build](#install-develop-build)
4. [Configuration: `src/config/siteConfig.js`](#configuration)
5. [Google Sheets contact form](#google-sheets-contact-form)
6. [SEO](#seo)
7. [Logo and icon assets](#logo-and-icon-assets)
8. [Deployment: GitHub Pages and GoDaddy DNS](#deployment)
9. [Design fidelity notes](#design-fidelity-notes)
10. [Validation checklist](#validation-checklist)

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, **JavaScript only** |
| Output | `output: 'export'`: plain HTML/CSS/JS in `out/`, no Node.js server |
| Styling | Global CSS (the original stylesheet) + CSS Modules for new UI |
| Fonts | Inter and Playfair Display via `next/font/google` (self-hosted at build time) |
| Icons | `lucide-react` for interface icons |
| Forms | Google Apps Script web app → Google Sheets |
| Hosting | GitHub Pages, custom domain, HTTPS |
| CI/CD | GitHub Actions (`.github/workflows/deploy.yml`) |

## Project structure

```
src/
  app/
    layout.js           Global metadata (Metadata API), fonts, JSON-LD
    page.js             Home page: sections in the original order + FAQ JSON-LD
    globals.css         Original stylesheet (verbatim, same cascade order)
    sitemap.js          → out/sitemap.xml (static)
    manifest.js         → out/manifest.webmanifest (static)
    not-found.js        → out/404.html
    privacy/
      page.js           Standalone privacy page (/privacy/)
      privacy.module.css
  components/
    Header.js           Floating dark nav, mobile menu, scrollspy
    Hero.js             Hero + service overview
    HeroStage.js        Animated canvas rings behind the hero logo
    Philosophy.js       "Understand the operation. Then automate it."
    Services.js         Intelligent Automation, "AI Solutions Beyond the Examples", additional services
    Industries.js       "Where Automation Can Help" (5 industry tabs)
    Prototype.js        "Request a Free Prototype"
    OurWork.js          "Engineering in Practice" (3D demo loader)
    Process.js          "A Thoughtful Process" (scroll progress line)
    About.js            About the founder
    FAQ.js              FAQ (native <details>)
    Creed.js            Closing statement
    ContactForm.js      Contact section, enquiry form, privacy disclosure
    Footer.js
    RevealOnScroll.js   Fade-in of sections/cards on scroll
  config/
    siteConfig.js       ← every editable business detail
  lib/
    seo.js              Metadata + JSON-LD builders
    contact.js          Form validation + submission
public/
  logos/  icons/  images/   Generated brand assets (see below)
  robots.txt  CNAME  .nojekyll
google-apps-script/Code.gs  Contact-form backend (paste into Apps Script)
scripts/generate-logo-assets.py   Rebuilds all logo/icon/OG assets
brand/orchestware-logo-master.png Master logo (source of every asset)
.github/workflows/deploy.yml      Build + deploy to GitHub Pages
orchestware.html                  The original site (reference only; not deployed)
```

## Install, develop, build

Requires **Node.js 20.9+** (CI uses Node 22).

```bash
npm install          # install dependencies
npm run dev          # http://localhost:3000 with hot reload
npm run build        # static export → out/
npm run start        # preview out/ locally (npx serve)
```

`npm run build` downloads the two Google Fonts once at build time, so it needs internet access. GitHub Actions has it.

## Configuration

**Every business detail lives in [`src/config/siteConfig.js`](src/config/siteConfig.js).** Components, metadata, JSON-LD, the manifest and the sitemap all read from it, so nothing is hard-coded in several places. Each field is commented, and placeholders are marked `>>> REPLACE`.

| Field | Status | Notes |
| --- | --- | --- |
| `brandName`, `tagline` | Set | From the original site |
| `siteUrl` | Set | `https://orchestware.com/` (keep the trailing slash) |
| `contactEmail` | Set | `orchestware@gmail.com` |
| `address` | Set | Chennai address from the original footer |
| `founder` | Set | Shown in the About section |
| **`contactFormEndpoint`** | **Replace** | Apps Script `/exec` URL (see next section) |
| **`demoUrl`** | **Replace** | Live URL of the 3D store demo; until then the button says "Demo link coming soon." |
| `phone` | Optional | Empty means hidden (the original shows no phone) |
| `social.*`, `twitterHandle` | Optional | Only filled-in profiles are rendered and added to JSON-LD |
| `seo.*` | Set | Title, description, keywords, theme colour |
| `logos`, `icons`, `ogImage` | Set | Paths to the generated assets |
| `navLinks` | Set | Navigation labels and targets |
| `business.copyrightYear` | Set | Footer year (2026) |

> **Never put secrets in `siteConfig.js`.** It is shipped to every visitor's browser. The Apps Script URL is fine to publish: it only accepts enquiries, and the script validates them. No API keys or service-account credentials are needed anywhere.

If the domain ever changes, update `siteConfig.siteUrl`, `public/CNAME` and the `Sitemap:` line in `public/robots.txt`.

## Google Sheets contact form

Enquiries are posted to a Google Apps Script web app that appends one row per enquiry to a Google Sheet. Columns (row 1 of the sheet): **Timestamp, Name, Email, Company, Requirement, Description, Status, Notes**. Each new enquiry gets Status `New` and an empty Notes cell, so the sheet doubles as a simple CRM you update while following up.

### 1. Create the Google Sheet
Create a sheet in Google Drive, e.g. *Orchestware – Client Enquiries*, with the headers above in row 1 (or leave it empty and the script adds them). By default the script writes to the **first tab**; set `SHEET_NAME` in the script to use another tab.

### 2. Create the Apps Script
In the Sheet, open **Extensions → Apps Script**. Delete the sample code and paste the whole of [`google-apps-script/Code.gs`](google-apps-script/Code.gs). Save.

Optional: set `NOTIFY_EMAIL` at the top of the script to get an email for each enquiry.

### 3. Authorise it once
In the editor, choose the `setup` function and click **Run**. Approve the permission prompt (the script needs your spreadsheet, plus email if `NOTIFY_EMAIL` is set). The log shows which tab it will write to.

### 4. Deploy it as a web app
**Deploy → New deployment →** gear icon **→ Web app**:
- **Execute as:** *Me*
- **Who has access:** *Anyone*

Click **Deploy**.

### 5. Access, and why it is safe
"Anyone" lets the public website call the script without signing in. The script runs **as you**, so visitors can't read the Sheet; they can only submit an enquiry, which the script validates. It also checks required fields and email format, caps field lengths, drops honeypot (bot) submissions, prevents spreadsheet formula injection and serialises concurrent writes.

### 6. Copy the URL into `siteConfig.js`
Copy the **Web app URL** (ends in `/exec`) and paste it into:

```js
// src/config/siteConfig.js
contactFormEndpoint: 'https://script.google.com/macros/s/AKfycb.../exec',
```

Commit and push; the site redeploys automatically.

### 7. Test a submission
1. Open the `/exec` URL in a browser. You should see `{"ok":true,"service":"orchestware-contact"}`.
2. On the live site (or `npm run dev`), submit the form. You should see **"Enquiry received. Thank you."** and a new row with Status `New` in the sheet.
3. If you see **"We couldn't confirm your enquiry…"**, check **Apps Script → Executions** for errors and confirm the deployment access is *Anyone*.

**Updating the script later:** use **Deploy → Manage deployments → Edit → Version: New version**. That keeps the same URL. A *New deployment* creates a new URL, which you would then have to paste into `siteConfig.js` again.

### How the browser talks to Apps Script (CORS)
The form sends a `POST` with an `application/x-www-form-urlencoded` body. That is a CORS *simple request*: no preflight `OPTIONS` call, which Apps Script cannot answer. Apps Script replies through a redirect to `script.googleusercontent.com`, which allows any origin, so the page can read the JSON `{ ok: true }` and only shows success once the row is actually saved.

### Form behaviour
- Native `required` / `type="email"` checks (as in the original), plus JavaScript checks: trimmed values, an email that must have a domain suffix, and length limits. Errors appear in the form's status line and the field is marked `aria-invalid` and focused.
- While sending, the status reads "Sending…" and the button is disabled. A guard also ignores repeated clicks and Enter presses.
- Success clears the form. Failures (network, timeout after 20s, rejected) show the email fallback message.
- While `contactFormEndpoint` is empty, the form shows *"The form is not connected yet. Please email us instead."* (the original's wording) and sends nothing.

**Status:** the form code was tested against a mocked Apps Script response. It will only work for real once you deploy the script and set `contactFormEndpoint`. Test it with step 7 after that.

## SEO

All metadata goes into the static HTML at build time through the **Next.js Metadata API**. Nothing is injected client-side.

- **`src/app/layout.js`** exports `metadata` (built by `src/lib/seo.js` from `siteConfig`). It covers the title, description, keywords, `applicationName`, `metadataBase`, canonical (`https://orchestware.com/`), robots (index/follow with large image previews), Open Graph (with the 1200×630 image), Twitter `summary_large_image`, favicons, apple-touch-icon and theme colour.
- **`/privacy/`** has its own title, description and canonical.
- **Structured data (JSON-LD):** `Organization` + `ProfessionalService` (name, URL, logo, email, Chennai address, founder, services from the site, `sameAs` only for social links you fill in) and `WebSite`. The home page also has `FAQPage`, built from the same FAQ text the page shows. There are no ratings, reviews, awards or invented figures.
- **`public/robots.txt`** allows everything and points to the sitemap.
- **`src/app/sitemap.js`** generates `out/sitemap.xml`. Add new pages to it.
- **`src/app/manifest.js`** generates the web manifest from config.
- **On-page:** one `<h1>`, `<h2>` per section and `<h3>`/`<h4>` beneath. Semantic `header`/`nav`/`main`/`section`/`footer`, sections labelled by their headings, descriptive alt text and link text.

After launch, add the site to **Google Search Console** (verify with a DNS TXT record at GoDaddy) and submit `https://orchestware.com/sitemap.xml`. Check the share card with the LinkedIn Post Inspector or opengraph.xyz.

## Logo and icon assets

Every asset is **derived from the master logo** (`brand/orchestware-logo-master.png`) by [`scripts/generate-logo-assets.py`](scripts/generate-logo-assets.py). The script removes the paper background with a colour-to-alpha pass that keeps the soft stroke edges, then crops, resizes and composites. The circle, `</>` brackets, baton, proportions and colours are the original pixels and are never redrawn.

| File | Use |
| --- | --- |
| `public/logos/orchestware-logo.png` | Main logo, transparent, original framing (1024px) |
| `public/logos/orchestware-mark-96.png` | Compact navigation logo (shown at 40px) |
| `public/logos/orchestware-mark-320.png` | Hero mark (shown at 120px) |
| `public/logos/orchestware-mark.png` / `-light-bg.png` | Tight mark for light backgrounds (512px) |
| `public/logos/orchestware-mark-dark-bg.png` | Mark on a cream disc for dark backgrounds (the same treatment the site's dark nav uses) |
| `public/icons/favicon.ico`, `favicon-16/32/48.png` | Browser favicon |
| `public/icons/apple-touch-icon.png` | iOS home screen (180px, opaque) |
| `public/icons/icon-192.png`, `icon-512.png` | Web manifest / Android (maskable-safe) |
| `public/images/orchestware-social-profile.png` | Social media profile picture (1024px, safe for circular crops) |
| `public/images/og-image.png` | Open Graph / Twitter share card (1200×630), using the site's own hero copy, palette and fonts |

**Why not AI image generation?** An image model redraws a logo rather than resizing it, so strokes, proportions and colours drift, which is what the brief asked to avoid. Deriving each variant from the master's pixels gives exact consistency. If you later want stylised artwork (for example a monochrome or embossed version), treat it as a separate design task and review it against the master.

Regenerate after changing the master:

```bash
pip install pillow numpy
python scripts/generate-logo-assets.py
```

(`scripts/fonts/` holds Inter and Playfair Display, both SIL Open Font License, which the OG image uses.)

## Deployment

### GitHub Pages (one-time)
1. Create a GitHub repository and push this project to the `main` branch.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Every push to `main` runs `.github/workflows/deploy.yml`. It installs, builds, checks the export (index, privacy, 404, sitemap, robots, CNAME, canonical) and publishes `out/`. You can also run it manually from the **Actions** tab.
4. **Settings → Pages → Custom domain:** enter `orchestware.com` and save (it matches `public/CNAME`).
5. Once DNS resolves and the certificate is issued (minutes to a few hours), tick **Enforce HTTPS**.

Recommended: verify the domain under **GitHub → Settings (your account or org) → Pages → Add a domain**. This stops anyone else claiming it for their Pages site.

### GoDaddy DNS
In GoDaddy: **My Products → orchestware.com → DNS → Manage DNS**.

1. Remove any existing **A** record for `@` (such as GoDaddy's "Parked" record) and turn off **Domain Forwarding** if it is on.
2. Add these records:

| Type | Name | Value | TTL |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | 1 hour |
| A | `@` | `185.199.109.153` | 1 hour |
| A | `@` | `185.199.110.153` | 1 hour |
| A | `@` | `185.199.111.153` | 1 hour |
| AAAA | `@` | `2606:50c0:8000::153` | 1 hour |
| AAAA | `@` | `2606:50c0:8001::153` | 1 hour |
| AAAA | `@` | `2606:50c0:8002::153` | 1 hour |
| AAAA | `@` | `2606:50c0:8003::153` | 1 hour |
| CNAME | `www` | `<your-github-username>.github.io` | 1 hour |

3. If GitHub asks you to verify the domain, add the **TXT** record it shows (`_github-pages-challenge-<username>`).
4. Check propagation with `nslookup orchestware.com` (it should return the four 185.199.x.153 addresses). `www.orchestware.com` then redirects to `orchestware.com` automatically.

Keep any existing **MX** records (email). The records above don't touch them.

### Routing on static hosting
`trailingSlash: true` exports `/privacy/` as `out/privacy/index.html`, which GitHub Pages serves natively. Unknown URLs get `out/404.html`. `public/.nojekyll` makes sure the `_next/` folder is served.

## Design fidelity notes

- **Stylesheet:** the original CSS is in `globals.css` **verbatim and in the same order**. It is a layered sheet where later blocks override earlier ones, so splitting it into CSS Modules would change the cascade and the design. CSS Modules are used for new UI (the privacy page).
- **Only rendering-neutral changes:**
  - Fonts are self-hosted (same families and weights) with metric-matched fallbacks, so there is no layout shift.
  - The hero canvas draws at device pixel ratio (same geometry, sharper lines) and pauses off-screen.
  - Reveal-on-scroll starts from CSS before first paint, so content doesn't flash before hydration.
  - The process line also sets its fill on load, not only after the first scroll.
- **Markup fix:** the original nested `<ul>` and a `<div>` inside a `<p>` ("AI Workflow Intelligence & Automation" card). Browsers auto-correct that, and the React version outputs the corrected structure, so it looks the same.
- **Additions that don't change the default look:** `aria-*` states (menu, tabs, form), Escape closes the mobile menu, a disabled-button style while sending, `autocomplete` hints, and a privacy page (`/privacy/`) using the existing privacy text. The footer link still opens the in-page privacy disclosure, as in the original.
- **Heading levels:** the four hero capability cards use `<h3>` directly under the `<h1>`, as in the original. Making them `<h2>` would change their typography.

## Validation checklist

Run after `npm run build`:

- [x] Production build succeeds; every route is static (`/`, `/privacy/`, `/404`, `/sitemap.xml`, `/manifest.webmanifest`)
- [x] Every original section and sentence is present, in the original order
- [x] Pixel comparison with the original at 1440px, 820px and 390px; the only differences are the logo's resampling, the sharper canvas and a sub-pixel text offset
- [x] Navigation, scrollspy, mobile menu (open, Escape, link closes), industry tabs, demo button, FAQ, privacy link
- [x] All `#` links resolve; prototype `mailto:` subject matches the original
- [x] Form: native + JS validation, unconfigured message, loading state, one request per submit, success + reset, error message (tested against a mocked endpoint)
- [x] Metadata, canonical, OG/Twitter, icons and JSON-LD present in `out/index.html`; JSON-LD parses
- [x] `sitemap.xml`, `robots.txt`, `CNAME`, `.nojekyll`, `404.html` in `out/`
- [ ] Live form test after deploying the Apps Script (step 7 above)
- [ ] First GitHub Actions run, DNS propagation and **Enforce HTTPS**
