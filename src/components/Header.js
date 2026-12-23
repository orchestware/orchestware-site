'use client';

import { useEffect, useRef, useState } from 'react';
import siteConfig from '@/config/siteConfig';

/**
 * Floating dark navigation bar.
 * Behaviour ported from the original script:
 *  - "Menu" button toggles the link panel below 860px; any link click closes it.
 *  - Scrollspy: the link of the section crossing the middle of the viewport
 *    gets the `.on` highlight.
 */
export default function Header({ homeHref = '' }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const navRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }),
      { rootMargin: '-40% 0px -55%' },
    );
    sections.forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  // Close the open menu with Escape and return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        navRef.current?.querySelector('.menu')?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header>
      <nav ref={navRef} aria-label="Main">
        <a className="brand" href={`${homeHref}#top`}>
          {/* Decorative: the brand name follows as text. */}
          <img src={siteConfig.logos.nav} alt="" width={40} height={40} />
          {siteConfig.brandName}
        </a>
        <div
          className={open ? 'links open' : 'links'}
          id="site-links"
          onClick={() => setOpen(false)}
        >
          {siteConfig.navLinks.map((l) => (
            <a
              key={l.href}
              href={`${homeHref}${l.href}`}
              className={active === l.href ? 'on' : undefined}
              aria-current={active === l.href ? 'location' : undefined}
            >
              {l.label}
            </a>
          ))}
        </div>
        <a className="free" href={`${homeHref}#sample`}>
          <span className="get">Get </span>
          <mark>Free</mark> Prototype
        </a>
        <button
          className="menu"
          type="button"
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
      </nav>
    </header>
  );
}
