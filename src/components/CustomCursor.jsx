import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useScrollEffects';

/**
 * Custom desktop cursor with smooth trailing glow ring and contextual hover states.
 */
export default function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // default | pointer | view
  const [visible, setVisible] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const posRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      return undefined;
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      setEnabled(false);
      return undefined;
    }
    setEnabled(true);

    let rafId = 0;

    const updateCursorState = (target) => {
      if (!target || !(target instanceof Element)) {
        setCursorMode('default');
        return;
      }
      if (target.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (target.closest('a, button, [role="button"], input, textarea, [data-cursor="magnetic"]')) {
        setCursorMode('pointer');
      } else {
        setCursorMode('default');
      }
    };

    const onMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      updateCursorState(e.target);
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const animate = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.16;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [reducedMotion, visible]);

  if (!enabled) return null;

  return (
    <div
      className={`custom-cursor-layer ${visible ? 'is-visible' : ''} mode-${cursorMode}`}
      aria-hidden="true"
    >
      <div ref={ringRef} className="custom-cursor-ring">
        {cursorMode === 'view' && <span className="cursor-view-label">VIEW</span>}
      </div>
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
