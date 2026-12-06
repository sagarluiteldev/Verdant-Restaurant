import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  opacityOnly?: boolean;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

/**
 * Replicates Verdant's Webflow IX2 Scroll-Into-View reveals:
 * - Standard ("View 0.1s" .. "View 0.8s"): opacity 0 -> 1, y: 15px -> 0px, duration 1.0s, ease
 * - Opacity only ("View Opacity 0.1s"): opacity 0 -> 1, duration 1.0s, ease
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0.1,
  opacityOnly = false,
  className = '',
  as = 'div',
}) => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: opacityOnly ? 0 : 15,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
        }
      );
    },
    { scope: ref, dependencies: [delay, opacityOnly] }
  );

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
};
