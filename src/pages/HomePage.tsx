import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ASSETS } from '../data/assets';
import { BLOG_POSTS } from '../data/blogData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Reveal } from '../components/Reveal';
import { ParallaxBox } from '../components/ParallaxBox';
import {
  HorizontalDivider,
  SubtitleBar,
  VerticalLineBottom,
  VerticalLineTop,
} from '../components/DecorativeLines';
import { FeaturesGrid } from '../components/FeaturesGrid';
import { EventsSlider } from '../components/EventsSlider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const HomePage: React.FC = () => {
  useDocumentTitle('Verdant');

  const shapeRef = useRef<HTMLDivElement>(null);
  const imageShapeRef = useRef<HTMLDivElement>(null);
  const heroPosts = BLOG_POSTS.slice(0, 3);

  // Replicates Verdant's expanding gate-arch scroll interaction:
  // - Desktop (>=768px): .shape widens 50% -> 100%, .image-shape fades 0 -> 1
  // - Mobile (<768px): waits until arch enters lower viewport (top 84% -> top 14%)
  //   so it starts from below the hero fold and completes cleanly in view
  useGSAP(
    () => {
      const shapeEl = shapeRef.current;
      const imageEl = imageShapeRef.current;
      if (!shapeEl || !imageEl) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(shapeEl, { width: '100%' });
        gsap.set(imageEl, { opacity: 1, scale: 1 });
      });

      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: shapeEl,
              start: 'top 95%',
              end: 'center center',
              scrub: 1.4,
            },
          });

          tl.fromTo(
            shapeEl,
            { width: '50%' },
            { width: '100%', ease: 'none' },
            0
          ).fromTo(
            imageEl,
            { opacity: 0 },
            { opacity: 1, ease: 'none' },
            0
          );
        }
      );

      mm.add(
        '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: shapeEl,
              start: 'top 84%',
              end: 'top 14%',
              scrub: 0.65,
            },
          });

          tl.fromTo(
            shapeEl,
            { width: '52%' },
            { width: '100%', ease: 'power1.inOut', duration: 1 },
            0
          )
            .fromTo(
              imageEl,
              { opacity: 0 },
              { opacity: 1, ease: 'power2.out', duration: 0.65 },
              0
            )
            .fromTo(
              imageEl,
              { scale: 1.08 },
              { scale: 1, ease: 'power2.out', duration: 1 },
              0
            );
        }
      );

      return () => mm.revert();
    },
    { scope: shapeRef }
  );

  return (
    <>
      {/* Hero Section with Expanding Arch */}
      <Reveal delay={0.1} opacityOnly as="section" className="section-hero">
        <Navbar />

        <div className="w-layout-grid grid-hero">
          <VerticalLineTop delay={0.4} />

          <div className="block-hero">
            <Reveal delay={0.5} as="h1" className="heading-hero">
              Outstanding European Cuisine
            </Reveal>
            <Reveal delay={0.6} as="p" className="paragraph-hero">
              We use only the finest local ingredients available and offer seasonal
              specials throughout the year.
            </Reveal>
            <Reveal delay={0.7}>
              <Link to="/reservation" className="button w-button">
                Book a Table
              </Link>
            </Reveal>
          </div>

          <VerticalLineBottom delay={0.6} />
        </div>

        <div ref={shapeRef} className="shape">
          <div ref={imageShapeRef} className="image-shape" />
        </div>
      </Reveal>

      {/* About Us Section */}
      <section className="section">
        <div className="content">
          <div className="w-layout-grid grid">
            <div className="block">
              <SubtitleBar text="About Us" delay={0.1} />
              <Reveal delay={0.2} as="h2" className="heading">
                Verdant Gourmet Restaurant
              </Reveal>
              <Reveal delay={0.3} as="p" className="paragraph max-w-430">
                Duis sed quam egestas consectetur lacus, massa. Ipsum duis sit quis
                consectetur viverra porttitor elit magna. Lacus aliquet est bibendum
                magna.
              </Reveal>
              <Reveal delay={0.4}>
                <Link to="/about" className="button-accent w-button">
                  More About Us
                </Link>
              </Reveal>
            </div>

            <div className="image-block">
              <ParallaxBox className="image-absolute">
                <Reveal delay={0.6} className="image-block" as="div">
                  <img
                    src={ASSETS.img1}
                    alt="Verdant signature dish"
                    className="image shadow"
                  />
                </Reveal>
              </ParallaxBox>
              <Reveal delay={0.5} className="image-block">
                <img
                  src={ASSETS.img2}
                  alt="Verdant dining experience"
                  className="image"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Features + Our Kitchen Section (Light Cream Background) */}
      <section className="section background">
        <div className="content">
          <FeaturesGrid />

          <HorizontalDivider />

          <div className="w-layout-grid grid-modular">
            <div className="block-modular modular-heading">
              <SubtitleBar text="our kitchen" delay={0.1} />
              <Reveal delay={0.2} as="h2" className="heading">
                Prepared just for you, always using fresh ingredients
              </Reveal>
            </div>

            <div className="block-modular modular-text">
              <Reveal delay={0.3} as="p" className="paragraph">
                Sed tellus porttitor ornare blandit. Nibh felis, id cursus tincidunt
                facilisis amet, vitae rhoncus. Sit vulputate aliquet faucibus
                consectetur. Blandit lectus.
              </Reveal>
              <Reveal delay={0.4}>
                <Link to="/menu" className="button-accent w-button">
                  OUR MENU
                </Link>
              </Reveal>
            </div>

            <div className="image-block-modular modular-images">
              <Reveal delay={0.5} className="image-modular">
                <img
                  src={ASSETS.img4}
                  alt="Chef preparing fresh ingredients in the kitchen"
                  className="image"
                />
              </Reveal>
              <ParallaxBox className="image-modular-absolute">
                <Reveal delay={0.6}>
                  <img
                    src={ASSETS.img3}
                    alt="Craft cocktails at Verdant"
                    className="image shadow"
                  />
                </Reveal>
              </ParallaxBox>
            </div>
          </div>
        </div>
      </section>

      {/* Weddings & Events Carousel + Blog Section */}
      <section className="section">
        <div className="content">
          <div className="block-center">
            <SubtitleBar text="WEDDINGS & EVENTS" centered delay={0.1} />
            <Reveal delay={0.2} as="h2" className="heading">
              Catering For Your WEDDINGS &amp; EVENTS
            </Reveal>
            <Reveal delay={0.3} as="p" className="paragraph">
              Duis sed quam egestas consectetur lacus, massa. Ipsum duis sit quis
              consectetur viverra porttitor elit magna. Lacu
            </Reveal>
            <Reveal delay={0.4}>
              <Link to="/contact" className="button-accent w-button">
                book a catering
              </Link>
            </Reveal>
          </div>
        </div>

        <EventsSlider />

        <div className="content">
          <HorizontalDivider />

          <div className="block-center">
            <SubtitleBar text="Blog" centered delay={0.1} />
            <Reveal delay={0.2} as="h2" className="heading">
              News &amp; recipes
            </Reveal>
          </div>

          <div className="collection-list-wrapper">
            <div className="collection-list">
              {heroPosts.map((post) => (
                <article key={post.slug} className="collection-item">
                  <Reveal delay={0.3} className="link-image-blog">
                    <Link to={`/post/${post.slug}`} className="w-inline-block" style={{ width: '100%' }}>
                      <img
                        src={post.thumbImage}
                        alt={post.title}
                        className="image-blog"
                      />
                    </Link>
                  </Reveal>

                  <div className="block-blog">
                    <Reveal delay={0.4} className="date-blog">
                      {post.date}
                    </Reveal>
                    <Link
                      to={`/post/${post.slug}`}
                      className="link-heading-blog w-inline-block"
                    >
                      <Reveal delay={0.5} as="h5" className="heading-blog">
                        {post.title}
                      </Reveal>
                    </Link>
                    <Reveal delay={0.6} as="p" className="paragraph-summary">
                      {post.summary}
                    </Reveal>
                    <Reveal delay={0.7}>
                      <Link
                        to={`/post/${post.slug}`}
                        className="link-arrow w-inline-block"
                        aria-label={`Read ${post.title}`}
                      >
                        <img src={ASSETS.arrow} alt="" className="arrow" />
                      </Link>
                    </Reveal>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};
