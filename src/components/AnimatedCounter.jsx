import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useScrollEffects';

export default function AnimatedCounter({ value }) {
  const [display, setDisplay] = useState(value);
  const elRef = useRef(null);
  const animatedRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setDisplay(value);
    animatedRef.current = false;
  }, [value]);

  useEffect(() => {
    const el = elRef.current;
    if (!el || reducedMotion) {
      setDisplay(value);
      return undefined;
    }

    const runAnimation = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const raw = String(value || '').trim();
      const match = raw.match(/^(\d+)(.*)$/);
      if (!match) return;

      const target = parseInt(match[1], 10);
      const suffix = match[2] || '';
      const duration = 1200;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const current = Math.round(target * (1 - Math.pow(1 - progress, 3)));
        setDisplay(`${current}${suffix}`);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      runAnimation();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, reducedMotion]);

  return <span ref={elRef}>{display}</span>;
}
