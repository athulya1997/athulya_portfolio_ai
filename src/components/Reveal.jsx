import React from 'react';
import { useInView } from '../hooks/useScrollEffects';

export default function Reveal({
  as: Component = 'div',
  variant = 'fade-up',
  delay = 0,
  className = '',
  style = {},
  children,
  ...rest
}) {
  const [ref, isVisible] = useInView();

  return (
    <Component
      ref={ref}
      className={`reveal reveal-${variant} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
}
