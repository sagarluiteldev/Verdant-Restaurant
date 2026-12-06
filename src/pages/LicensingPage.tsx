import React from 'react';
import { LICENSING_IMAGES } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Reveal } from '../components/Reveal';
import {
  HorizontalDivider,
  VerticalLineBottom,
  VerticalLineTop,
} from '../components/DecorativeLines';

export const LicensingPage: React.FC = () => {
  useDocumentTitle('Verdant');

  return (
    <>
      <Reveal delay={0.1} opacityOnly as="section" className="section-top">
        <Navbar />
        <div className="w-layout-grid grid-hero min-h-45vh">
          <VerticalLineTop delay={0.4} />
          <div className="block-hero">
            <Reveal delay={0.5} as="h1" className="heading-hero">
              Licensing
            </Reveal>
            <Reveal delay={0.6} as="p" className="paragraph-hero margin">
              All graphical assets in this template are licensed for personal and
              commercial use. If you’d like to use a specific asset, please check the
              license below
            </Reveal>
          </div>
          <VerticalLineBottom delay={0.6} />
        </div>
      </Reveal>

      <section className="section-first">
        <Reveal delay={0.3} className="content slim">
          <h3>Photography</h3>
          <p>
            Photography is sourced from{' '}
            <a
              href="https://www.lummi.ai/"
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              Lummi
            </a>{' '}
            —{' '}
            <a
              href="https://www.lummi.ai/terms"
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              Lummi License
            </a>
          </p>

          <div className="w-layout-grid grid-licensing">
            {LICENSING_IMAGES.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt={`Licensed photography ${idx + 1}`}
                className="licensing"
              />
            ))}
          </div>

          <HorizontalDivider variant="short" animate={false} />

          <h3>Fonts</h3>
          <p>
            Fonts is sourced from Google Fonts.{' '}
            <a
              href="https://fonts.google.com/specimen/Poppins?query=Poppins"
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              Poppins
            </a>{' '}
            and{' '}
            <a
              href="https://fonts.google.com/specimen/Forum?query=Forum"
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              Forum.
            </a>
          </p>

          <div className="template-info">
            <h4 className="forum">Forum</h4>
          </div>
          <div className="template-info">
            <h4 className="poppins">Poppins</h4>
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  );
};
