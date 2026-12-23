'use client';

import siteConfig, { activeSocialLinks, contactMailto } from '@/config/siteConfig';

const SOCIAL_LABELS = {
  linkedin: 'LinkedIn',
  x: 'X (Twitter)',
  github: 'GitHub',
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
};

/**
 * Footer. "Privacy policy" opens the privacy disclosure in the contact
 * section (original behaviour). On pages without that disclosure, pass
 * privacyHref="/privacy/" to link to the standalone page instead.
 */
export default function Footer({ privacyHref = '#privacy' }) {
  const { brandName, tagline, contactEmail, phone, address, business } = siteConfig;

  const openPrivacy = () => {
    const d = document.getElementById('privacy');
    if (d) d.open = true;
  };

  return (
    <footer>
      <div className="w foot">
        <div>
          <strong>{brandName}</strong>
          <p>{tagline}</p>
        </div>
        <div>
          <strong>Contact</strong>
          <a href={contactMailto}>{contactEmail}</a>
          {phone ? <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a> : null}
          <a href={privacyHref} onClick={privacyHref.startsWith('#') ? openPrivacy : undefined}>
            Privacy policy
          </a>
        </div>
        <div>
          <strong>Address</strong>
          <address>
            {address.streetAddress},
            <br />
            {address.addressLocality}, {address.addressRegion} {address.postalCode},{' '}
            {address.countryName}
          </address>
        </div>
        {activeSocialLinks.length > 0 && (
          <div>
            <strong>Follow</strong>
            {activeSocialLinks.map(({ network, url }) => (
              <a key={network} href={url} rel="me noopener" target="_blank">
                {SOCIAL_LABELS[network] || network}
              </a>
            ))}
          </div>
        )}
        <small>
          © {business.copyrightYear} {brandName}
        </small>
      </div>
    </footer>
  );
}
