import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Page not found | Orchestware',
  robots: { index: false, follow: true },
};

/** 404 page (GitHub Pages serves out/404.html for unknown paths). */
export default function NotFound() {
  return (
    <>
      <Header homeHref="/" />
      <main id="top">
        <div className="hero" style={{ display: 'block' }}>
          <h1>Page not found.</h1>
          <p>The page you’re looking for doesn’t exist or has moved.</p>
          <a className="btn" href="/">
            Back to the home page
          </a>
        </div>
      </main>
      <Footer privacyHref="/privacy/" />
    </>
  );
}
