'use client';

import { useState } from 'react';
import siteConfig from '@/config/siteConfig';

/**
 * Engineering in Practice. The 3D store demo is only loaded (as an iframe)
 * when the visitor asks for it, so it costs nothing on first page load.
 * The demo URL is set in siteConfig.demoUrl.
 */
export default function OurWork() {
  const [loaded, setLoaded] = useState(false);
  const [note, setNote] = useState('');

  const load = () => {
    if (!siteConfig.demoUrl) {
      setNote('Demo link coming soon.');
      return;
    }
    setLoaded(true);
  };

  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title">Engineering in Practice</h2>
      <p>
        An interactive e-commerce concept demonstrating product visualisation,
        customisation and shopping workflows through a 3D web experience.
        Developed as an independent studio project to explore immersive product
        interactions.
      </p>
      <div className="demo" id="demo">
        {loaded ? (
          <iframe
            src={siteConfig.demoUrl}
            title="3D product store demo"
            loading="lazy"
            allow="fullscreen; xr-spatial-tracking"
          />
        ) : (
          <>
            <button className="btn" id="load" type="button" onClick={load}>
              Explore the Interactive Demo
            </button>
            <p id="note" role="status">
              {note}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
