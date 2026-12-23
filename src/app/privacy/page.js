import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import siteConfig, { contactMailto } from '@/config/siteConfig';
import { buildMetadata } from '@/lib/seo';
import styles from './privacy.module.css';

export const metadata = buildMetadata({
  title: `Privacy Policy | ${siteConfig.brandName}`,
  description: `How ${siteConfig.brandName} collects, uses and protects the details you send through the enquiry form.`,
  path: '/privacy/',
});

/**
 * Standalone privacy page. The policy wording is the same text as the privacy
 * disclosure in the contact section of the home page.
 */
export default function PrivacyPage() {
  return (
    <>
      <Header homeHref="/" />
      <main id="top">
        <article className={styles.panel}>
          <a className={styles.back} href="/">
            <ArrowLeft size={16} aria-hidden="true" /> Back to {siteConfig.brandName}
          </a>
          <h1>Privacy policy</h1>
          <p>
            We collect the name, email, company and message you submit, process
            them through trusted third-party cloud service providers, and use
            them only to evaluate and answer your enquiry. To see or delete your
            details, email{' '}
            <a href={contactMailto}>{siteConfig.contactEmail}</a>.
          </p>
          <p>
            Your information will be used only to evaluate and respond to your
            enquiry. We won’t share it for unrelated marketing purposes.
          </p>
        </article>
      </main>
      <Footer privacyHref="/privacy/" />
    </>
  );
}
