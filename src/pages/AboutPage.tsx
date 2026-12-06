import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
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

export const AboutPage: React.FC = () => {
  useDocumentTitle('Verdant');

  return (
    <>
      <Reveal delay={0.1} opacityOnly as="section" className="section-top">
        <Navbar />
        <div className="w-layout-grid grid-hero min-h-45vh">
          <VerticalLineTop delay={0.4} />
          <div className="block-hero">
            <Reveal delay={0.5} as="h1" className="heading-hero">
              About
            </Reveal>
            <Reveal delay={0.6} as="p" className="paragraph-hero margin">
              Pharetra, purus sed elit dignissim. Pulvinar mi quam phasellus id risus
              vehicula quisque adipiscing.
            </Reveal>
          </div>
          <VerticalLineBottom delay={0.6} />
        </div>
      </Reveal>

      {/* Cuisine Introduction 6-Col Asymmetric Grid */}
      <section className="section-first">
        <Reveal delay={0.3} className="content">
          <div className="w-layout-grid grid-about">
            <div className="image-block about-img-primary">
              <Reveal delay={0.3}>
                <img
                  src={ASSETS.img8}
                  alt="Verdant restaurant interior"
                  className="image"
                />
              </Reveal>
            </div>

            <ParallaxBox
              className="image-block about-img-secondary"
              disableOnMobilePortrait
            >
              <Reveal delay={0.4}>
                <img
                  src={ASSETS.img9}
                  alt="Verdant culinary ambiance"
                  className="image shadow"
                />
              </Reveal>
            </ParallaxBox>

            <div className="block-about about-text">
              <Reveal delay={0.2} as="h3" className="heading">
                Cuisine Introduction
              </Reveal>
              <Reveal delay={0.3} as="p" className="paragraph max-w-430">
                Sed tellus porttitor ornare blandit. Nibh felis, id cursus tincidunt
                facilisis amet, vitae rhoncus. Sit vulputate aliquet faucibus
                consectetur.
                <br />
                Blandit lectus.
              </Reveal>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Executive Chef Milo Newman */}
      <section className="section background">
        <div className="content">
          <div className="w-layout-grid grid">
            <div className="image-block">
              <Reveal delay={0.2}>
                <img
                  src={ASSETS.img7}
                  alt="Executive Chef Milo Newman"
                  className="image"
                />
              </Reveal>
            </div>

            <div className="block">
              <Reveal delay={0.3} as="h3" className="heading">
                Executive Chef Milo Newman
              </Reveal>
              <Reveal delay={0.4} as="p" className="paragraph margin">
                Hac a enim, ultricies hac id non arcu ipsum. Sed sem velit cras congue
                a et adipiscing senectus ultrices. Risus rhoncus metus eu iaculis
                turpis a, varius fermentum. Placerat sit libero, sit vitae. Elit nunc
                sit at magna. Praesent etiam vulputate nec sit est amet.
                <br />
                <br />
                Eget sit ullamcorper dis pellentesque ut nulla cursus. Curabitur quis
                nec nunc id eget elementum nulla nec. Bibendum eget ut dictum felis
                egestas.
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Careers & Features */}
      <section className="section">
        <div className="content">
          <div className="block-center">
            <SubtitleBar text="Careers" centered delay={0.1} />
            <Reveal delay={0.2} as="h2" className="heading">
              A look behind the scenes
            </Reveal>
            <Reveal delay={0.3} as="p" className="paragraph">
              Sodales dolor felis, sed in. Faucibus eget libero risus elementum magna
              quam. In tortor, nisl porttitor enim ultrices aliquet mauris a feugiat.
              Fermentum aliquam diam eget elit.
            </Reveal>
            <Reveal delay={0.4}>
              <Link to="/contact" className="button-accent w-button">
                JOIN US
              </Link>
            </Reveal>
          </div>

          <div className="image-block-careers">
            <Reveal delay={0.3}>
              <img
                src={ASSETS.img5}
                alt="Behind the scenes in Verdant kitchen"
                className="image"
              />
            </Reveal>
            <ParallaxBox className="image-careers-absolute">
              <Reveal delay={0.4} className="image-block">
                <img
                  src={ASSETS.img6}
                  alt="Verdant kitchen detail"
                  className="image shadow"
                />
              </Reveal>
            </ParallaxBox>
          </div>

          <FeaturesGrid />

          <HorizontalDivider variant="margin" />
        </div>
      </section>

      <Footer />
    </>
  );
};
