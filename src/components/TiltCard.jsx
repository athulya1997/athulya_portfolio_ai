import React, { useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useScrollEffects';

/**
 * Interactive 3D tilt container with mouse-tracking radial spotlight glow.
 */
export default function TiltCard({
  as: Component = 'div',
  className = '',
  maxTilt = 6,
  children,
  style = {},
  ...rest
}) {
  const cardRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [tiltStyle, setTiltStyle] = useState({});

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`,
      '--spot-x': `${(px * 100).toFixed(1)}%`,
      '--spot-y': `${(py * 100).toFixed(1)}%`,
      '--spot-opacity': 1,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      '--spot-opacity': 0,
    });
  };

  return (
    <Component
      ref={cardRef}
      className={`tilt-card ${className}`.trim()}
      style={{ ...style, ...tiltStyle }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <span className="tilt-spotlight" aria-hidden="true" />
      {children}
    </Component>
  );
}
