import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/**
 * Word-by-word masked reveal animation for headings and editorial statements.
 */
export default function SplitText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.05,
  gradientLastWord = false,
  immediate = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, amount: 0.05 });
  const shouldShow = immediate || inView;
  const words = String(text || '').split(/\s+/).filter(Boolean);

  if (prefersReducedMotion) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            {idx > 0 && ' '}
            <span className={gradientLastWord && idx === words.length - 1 ? 'text-gradient' : undefined}>
              {word}
            </span>
          </React.Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={headingRef} className={`split-text ${className}`.trim()}>
      {words.map((word, idx) => {
        const isGradient = gradientLastWord && idx === words.length - 1;
        return (
          <React.Fragment key={`${word}-${idx}`}>
            {idx > 0 && ' '}
            <span className="split-word-mask">
              <motion.span
                className={`split-word ${isGradient ? 'text-gradient' : ''}`.trim()}
                initial={{ y: '115%', opacity: 0 }}
                animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
                transition={{
                  duration: 0.65,
                  delay: delay + idx * stagger,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
