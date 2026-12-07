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

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(el, { opacity: 1, ...(opacityOnly ? {} : { y: 0 }) });
      });

      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.fromTo(
            el,
            {
              opacity: 0,
              ...(opacityOnly ? {} : { y: 15 }),
            },
            {
              opacity: 1,
              ...(opacityOnly ? {} : { y: 0, clearProps: 'transform' }),
              duration: 1,
              delay,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 96%',
                once: true,
              },
            }
          );
        }
      );

      mm.add(
        '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        () => {
          const isAboveFoldHero =
            el.closest(
              '.section-hero, .section-top, .section-full, .utility-page-wrap'
            ) !== null;

          gsap.fromTo(
            el,
            {
              opacity: 0,
              ...(opacityOnly ? {} : { y: 28 }),
            },
            {
              opacity: 1,
              ...(opacityOnly ? {} : { y: 0, clearProps: 'transform' }),
              duration: 0.75,
              delay: isAboveFoldHero
                ? delay * 0.65
                : Math.min(delay * 0.5, 0.25),
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: isAboveFoldHero ? 'top 96%' : 'top 84%',
                once: true,
              },
            }
          );
        }
      );

      return () => mm.revert();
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
