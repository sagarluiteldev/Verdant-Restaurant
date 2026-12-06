import React from 'react';
import { MENU_CATEGORIES } from '../data/menuData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Reveal } from '../components/Reveal';
import {
  HorizontalDivider,
  VerticalLineBottom,
  VerticalLineTop,
} from '../components/DecorativeLines';

export const MenuPage: React.FC = () => {
  useDocumentTitle('Verdant');

  return (
    <>
      <Reveal delay={0.1} opacityOnly as="section" className="section-top">
        <Navbar />
        <div className="w-layout-grid grid-hero min-h-45vh">
          <VerticalLineTop delay={0.4} />
          <div className="block-hero">
            <Reveal delay={0.5} as="h1" className="heading-hero">
              Menu
            </Reveal>
            <Reveal delay={0.6} as="p" className="paragraph-hero margin">
              Pharetra facilisis amet, id sit. At scelerisque lectus pharetra. Urna
              rhoncus amet dignissim pretium.
            </Reveal>
          </div>
          <VerticalLineBottom delay={0.6} />
        </div>
      </Reveal>

      <section className="section-first">
        <div className="content">
          {MENU_CATEGORIES.map((category, catIdx) => (
            <React.Fragment key={category.id}>
              <Reveal delay={0.3} className="menu">
                <img
                  src={category.image}
                  alt={category.title}
                  className="image-menu"
                />
                <h3 className="heading-menu">{category.title}</h3>
              </Reveal>

              {category.items.map((dish) => (
                <Reveal
                  key={dish.name}
                  delay={0.1}
                  opacityOnly
                  className={`w-layout-grid grid-menu-item${
                    dish.transparent ? ' transparent' : ''
                  }`}
                >
                  <Reveal delay={0.1} className="menu-item">
                    {dish.name}
                  </Reveal>
                  <Reveal delay={0.2} as="p" className="menu-paragraph">
                    {dish.description}
                  </Reveal>
                  <Reveal delay={0.3} className="menu-price">
                    {dish.price}
                  </Reveal>
                </Reveal>
              ))}

              <HorizontalDivider
                variant={catIdx === MENU_CATEGORIES.length - 1 ? 'margin' : 'default'}
              />
            </React.Fragment>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};
