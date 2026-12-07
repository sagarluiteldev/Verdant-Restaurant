import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ParallaxBoxProps {
  children: React.ReactNode;
  className?: string;
  /** Matches Webflow e-503 where parallax is active only on main, medium, small (>479px) */
  disableOnMobilePortrait?: boolean;
}

/**
 * Replicates Verdant's continuous scroll-in-view "Image Move" (a-16):
 * Keyframe 0%: translateY(70px) -> Keyframe 100%: translateY(-70px)
 * Smoothing: 96 (mapped to GSAP scrub: 1.4 for buttery inertial feel)
 */
export const ParallaxBox: React.FC<ParallaxBoxProps> = ({
  children,
  className = '',
  disableOnMobilePortrait = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.fromTo(
            el,
            { y: 70 },
            {
              y: -70,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.4,
              },
            }
          );
        }
      );

      const mobileQuery = disableOnMobilePortrait
        ? '(min-width: 480px) and (max-width: 767px) and (prefers-reduced-motion: no-preference)'
        : '(max-width: 767px) and (prefers-reduced-motion: no-preference)';

      mm.add(mobileQuery, () => {
        gsap.fromTo(
          el,
          { y: 40 },
          {
            y: -40,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [disableOnMobilePortrait] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
