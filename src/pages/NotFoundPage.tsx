import React from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { SubFooter } from '../components/SubFooter';
import { Reveal } from '../components/Reveal';
import { VerticalLineBottom, VerticalLineTop } from '../components/DecorativeLines';

export const NotFoundPage: React.FC = () => {
  useDocumentTitle('Verdant');

  return (
    <Reveal delay={0.1} opacityOnly as="main" className="utility-page-wrap">
      <Navbar />
      <div className="utility-page-content">
        <VerticalLineTop delay={0.4} />
        <div className="block-404">
          <Reveal delay={0.5} as="h1" className="heading-hero">
            404
          </Reveal>
          <Reveal delay={0.6} as="p" className="paragraph-hero">
            The page you are looking for doesn&apos;t exist or has been moved.
          </Reveal>
          <Reveal delay={0.7}>
            <Link to="/" className="button w-button">
              Back to Home
            </Link>
          </Reveal>
        </div>
        <VerticalLineBottom delay={0.6} />
      </div>
      <SubFooter />
    </Reveal>
  );
};
