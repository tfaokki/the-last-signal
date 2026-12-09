import React, { useEffect, useRef } from 'react';

export default function CinematicEffects() {
  const glowRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const handleMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, rgba(93, 155, 118, 0.055), transparent 70%)`;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-500"
        aria-hidden="true"
      />
      <div
        className="crt-scanlines pointer-events-none fixed inset-0 z-30 opacity-40"
        aria-hidden="true"
      />
      <div
        className="film-grain pointer-events-none fixed inset-0 z-30 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-30 shadow-[inset_0_0_130px_rgba(0,0,0,0.85)]"
        aria-hidden="true"
      />
    </>
  );
}
