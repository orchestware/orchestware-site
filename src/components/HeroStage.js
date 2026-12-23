'use client';

import { useEffect, useRef } from 'react';

/**
 * Animated "orchestration rings" behind the hero logo: five rotating ellipses
 * that tilt with the pointer and turn with scroll. Ported 1:1 from the
 * original canvas script; the drawing is now scaled for high-DPI screens
 * (same geometry and line width, sharper lines) and the animation loop stops
 * while the stage is off-screen or the component unmounts.
 */
export default function HeroStage({ children }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const s = stageRef.current;
    const c = canvasRef.current;
    if (!s || !c) return;
    const g = c.getContext('2d');
    if (!g) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx = 0;
    let my = 0;
    let raf = 0;
    let visible = true;

    const onMove = (e) => {
      mx = e.offsetX / s.clientWidth - 0.5;
      my = e.offsetY / s.clientHeight - 0.5;
    };
    s.addEventListener('pointermove', onMove);

    const draw = (t) => {
      const W = s.clientWidth;
      const H = s.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const R = Math.min(W, H) * 0.34;
      const a = (calm ? 0 : t / 4000) + mx * 2 + window.scrollY / 600;
      for (let j = 0; j < 5; j++) {
        g.beginPath();
        for (let i = 0; i <= 90; i++) {
          const u = (i / 90) * 6.283;
          const r = R * (1 - j * 0.09);
          const x = Math.cos(u) * r;
          const y = Math.sin(u) * r * Math.cos(j * 0.62 + my);
          const z = Math.sin(u) * r * Math.sin(j * 0.62 + my);
          const X = x * Math.cos(a) + z * Math.sin(a);
          g.lineTo(W / 2 + X, H / 2 + y);
        }
        g.strokeStyle = j % 2 ? '#8B1E2D' : '#3A3F47';
        g.lineWidth = 1.4;
        g.stroke();
      }
      if (!calm && visible) raf = requestAnimationFrame(draw);
    };

    // Pause the loop while the hero is scrolled out of view.
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !calm) {
        cancelAnimationFrame(raf); // never run two loops at once
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(s);

    draw(0);
    // With reduced motion, redraw once on resize so the rings stay centred.
    const onResize = () => calm && draw(0);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      s.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="stage" ref={stageRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
      {children}
    </div>
  );
}
