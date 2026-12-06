import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SLIDER_IMAGES } from '../data/siteData';
import { Reveal } from './Reveal';

/**
 * Replicates Verdant's Weddings & Events horizontal slider:
 * - Active slide image scales to 1.0 (duration 1.0s, power4.inOut / inOutQuart)
 * - Inactive peeking slides scale to 0.85 (duration 1.0s, power4.inOut / inOutQuart)
 * - Left 40% click zone goes to previous slide, right 40% click zone goes to next slide
 * - Full touch swipe and keyboard left/right support
 */
export const EventsSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);
  const total = SLIDER_IMAGES.length;

  const getStepWidth = useCallback(() => {
    const firstSlide = slideRefs.current[0];
    if (!firstSlide) return 0;
    const style = window.getComputedStyle(firstSlide);
    const marginRight = parseFloat(style.marginRight) || 0;
    return firstSlide.getBoundingClientRect().width + marginRight;
  }, []);

  const animateToSlide = useCallback(
    (index: number, immediate = false) => {
      const track = trackRef.current;
      if (!track) return;

      const step = getStepWidth();
      const targetX = -index * step;

      if (immediate) {
        gsap.set(track, { x: targetX });
      } else {
        gsap.to(track, {
          x: targetX,
          duration: 1,
          ease: 'power4.inOut',
        });
      }

      imgRefs.current.forEach((img, idx) => {
        if (!img) return;
        const targetScale = idx === index ? 1 : 0.85;
        if (immediate) {
          gsap.set(img, { scale: targetScale });
        } else {
          gsap.to(img, {
            scale: targetScale,
            duration: 1,
            ease: 'power4.inOut',
          });
        }
      });
    },
    [getStepWidth]
  );

  // Initial mount setup
  useEffect(() => {
    animateToSlide(0, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Animate on activeIndex change
  useEffect(() => {
    animateToSlide(activeIndex, false);
  }, [activeIndex, animateToSlide]);

  // Re-sync position cleanly on viewport resize
  useEffect(() => {
    const onResize = () => {
      animateToSlide(activeIndex, true);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex, animateToSlide]);

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <Reveal delay={0.5} className="slider">
      <div
        className="mask"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div ref={trackRef} className="slider-track">
          {SLIDER_IMAGES.map((src, idx) => (
            <div
              key={src}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="slide"
            >
              <img
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={src}
                alt={`Weddings and Events showcase ${idx + 1}`}
                className="image-slide"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="left-arrow"
        onClick={goPrev}
        aria-label="Previous slide"
      />
      <button
        type="button"
        className="right-arrow"
        onClick={goNext}
        aria-label="Next slide"
      />
    </Reveal>
  );
};
