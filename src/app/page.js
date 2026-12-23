import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Philosophy from '@/components/Philosophy';
import Services from '@/components/Services';
import Industries from '@/components/Industries';
import Prototype from '@/components/Prototype';
import OurWork from '@/components/OurWork';
import Process from '@/components/Process';
import About from '@/components/About';
import FAQ, { faqs } from '@/components/FAQ';
import Creed from '@/components/Creed';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import RevealOnScroll from '@/components/RevealOnScroll';

// FAQ structured data, built from the same content the page shows.
const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}).replace(/</g, '\\u003c');

/**
 * Home page. Section order matches the original orchestware.html exactly:
 * hero + service overview, philosophy, intelligent automation (incl. "AI
 * Solutions Beyond the Examples" and additional services), where automation
 * can help, free prototype, engineering in practice, our approach, about the
 * founder, FAQ, closing statement, contact form + privacy policy, footer.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Philosophy />
        <Services />
        <Industries />
        <Prototype />
        <OurWork />
        <Process />
        <About />
        <FAQ />
        <Creed />
        <ContactForm />
      </main>
      <Footer />
      <RevealOnScroll />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    </>
  );
}
