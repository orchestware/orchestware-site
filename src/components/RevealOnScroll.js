'use client';

import { useEffect } from 'react';

/**
 * Reveal-on-scroll, as in the original: sections and cards fade/slide in the
 * first time they enter the viewport. Renders nothing.
 *
 * The hidden starting state comes from CSS (`html.rv-on ... :not(.shown)`),
 * set by an inline script in layout.js before first paint and only when the
 * visitor has not asked for reduced motion.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('rv-on')) return;
    const els = document.querySelectorAll('main>section, .cols>div');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('shown'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('shown');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -60px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
