'use client';

import { useEffect, useRef } from 'react';

/**
 * Our Approach. The maroon line beside the steps fills as the list scrolls
 * past 70% of the viewport height (same formula as the original script).
 */
const steps = [
  ['1. Understand', 'We learn about your business, users, existing systems and the problem worth solving.'],
  ['2. Architect', 'We define the solution, technical architecture, integrations, scope and delivery plan.'],
  ['3. Engineer', 'We build in focused iterations, using AI-assisted development where it adds genuine value.'],
  ['4. Validate and launch', 'We test functionality, security considerations, integrations and real-world workflows before deployment and handover.'],
  ['5. Evolve', 'We provide agreed support, maintenance and improvements as your business and software grow.'],
];

export default function Process() {
  const olRef = useRef(null);

  useEffect(() => {
    const ol = olRef.current;
    if (!ol) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = ol.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.7 - r.top) / r.height));
      ol.style.setProperty('--p', `${p * 100}%`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="process" aria-labelledby="process-title">
      <h2 id="process-title">A Thoughtful Process. Clear Accountability.</h2>
      <ol ref={olRef}>
        {steps.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
