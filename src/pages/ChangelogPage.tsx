import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Reveal } from '../components/Reveal';
import { VerticalLineBottom, VerticalLineTop } from '../components/DecorativeLines';

export const ChangelogPage: React.FC = () => {
  useDocumentTitle('Verdant');

  return (
    <>
      <Reveal delay={0.1} opacityOnly as="section" className="section-top">
        <Navbar />
        <div className="w-layout-grid grid-hero min-h-45vh">
          <VerticalLineTop delay={0.4} />
          <div className="block-hero">
            <Reveal delay={0.5} as="h1" className="heading-hero margin">
              Changelog
            </Reveal>
          </div>
          <VerticalLineBottom delay={0.6} />
        </div>
      </Reveal>

      <section className="section-first">
        <Reveal delay={0.3} className="content">
          <h3>Version 1.0</h3>
          <p>The template has been released!</p>
        </Reveal>
      </section>

      <Footer />
    </>
  );
};
