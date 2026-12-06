import React from 'react';
import { ASSETS } from '../data/assets';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Reveal } from '../components/Reveal';
import {
  HorizontalDivider,
  VerticalLineBottom,
  VerticalLineTop,
} from '../components/DecorativeLines';

export const StyleGuidePage: React.FC = () => {
  useDocumentTitle('Verdant');

  return (
    <>
      <Reveal delay={0.1} opacityOnly as="section" className="section-top">
        <Navbar />
        <div className="w-layout-grid grid-hero min-h-45vh">
          <VerticalLineTop delay={0.4} />
          <div className="block-hero">
            <Reveal delay={0.5} as="h1" className="heading-hero margin">
              Style Guide
            </Reveal>
          </div>
          <VerticalLineBottom delay={0.6} />
        </div>
      </Reveal>

      <section className="section-first">
        <Reveal delay={0.3} className="content slim">
          <h3>Typography</h3>
          <p>
            Cum sociis natoque penatibus et magnis dis parturient montes, nascetur
            ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu.
            <br />
            <br />
            <a href="#typography" className="link" onClick={(e) => e.preventDefault()}>
              Paragraph Links
            </a>{' '}
            — <strong>Bold Text</strong> — <em>Italic Text</em>
            <br />
            <br />
            Vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis
            vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer
            tincidunt.
          </p>

          <ul>
            <li>In enim justo, rhoncus ut, imperdiet a, venenatis vitae.</li>
            <li>Nullam dictum felis eu pede mollis pretium.</li>
            <li>Integer tincidunt. Cras dapibus.</li>
          </ul>

          <ol>
            <li>In enim justo, rhoncus ut, imperdiet a, venenatis vitae.</li>
            <li>Nullam dictum felis eu pede mollis pretium.</li>
            <li>Integer tincidunt. Cras dapibus.</li>
          </ol>

          <p>
            Nisl convallis amet, quisque mus turpis urna. At cursus vitae ac blandit
            integer lacus. Aliquam, lorem turpis magna sed purus.
          </p>

          <blockquote>
            “Etiam lectus bibendum nam tortor, est posuere. Mauris tempus eget tempor
            nunc ultricies. Sem morbi volutpat.”
          </blockquote>

          <div className="rich-text-block">
            <p>
              Sollicitudin rhoncus, convallis rutrum vitae fusce. Pretium volutpat
              arcu, ultrices vestibulum scelerisque faucibus neque adipiscing.
            </p>
            <figure className="w-richtext-align-fullwidth">
              <div>
                <img src={ASSETS.styleGuideFigure} alt="Style guide sample" />
              </div>
              <figcaption>
                Commodo consequat imperdiet vitae. Vitae id at nisl phasellus.
              </figcaption>
            </figure>
            <p>
              Nec quis ipsum quam pharetra condimentum tellus. Et luctus ut dui,
              habitant tincidunt. Non facilisi eu ut suspendisse magna.
            </p>
          </div>

          <h1>Heading H1</h1>
          <h2>Heading H2</h2>
          <h3>Heading H3</h3>
          <h4>Heading H4</h4>
          <h5>Heading H5</h5>
          <h6>Heading H6</h6>

          <HorizontalDivider variant="short" animate={false} />

          <h3>Buttons</h3>
          <div className="template-info">
            <a href="#btn" onClick={(e) => e.preventDefault()} className="button w-button">
              Button Normal
            </a>
            <a href="#btn" onClick={(e) => e.preventDefault()} className="button small w-button">
              Button Small
            </a>
          </div>
          <div className="template-info">
            <a href="#btn" onClick={(e) => e.preventDefault()} className="button-accent w-button">
              Button Normal
            </a>
            <a href="#btn" onClick={(e) => e.preventDefault()} className="button-accent small w-button">
              Button Small
            </a>
          </div>
          <div className="template-info">
            <a href="#btn" onClick={(e) => e.preventDefault()} className="button-light w-button">
              Button Normal
            </a>
            <a href="#btn" onClick={(e) => e.preventDefault()} className="button-light small w-button">
              Button Small
            </a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  );
};
