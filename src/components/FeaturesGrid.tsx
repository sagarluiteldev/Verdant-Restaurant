import React from 'react';
import { FEATURES } from '../data/siteData';
import { Reveal } from './Reveal';

export const FeaturesGrid: React.FC = () => {
  return (
    <div className="w-layout-grid grid-features">
      {FEATURES.map((feat) => (
        <div key={feat.title} className="feature">
          <Reveal delay={feat.delays.image}>
            <img src={feat.numberSrc} alt="" className="number" />
          </Reveal>
          <Reveal delay={feat.delays.heading} as="h4" className="heading-feature">
            {feat.title}
          </Reveal>
          <Reveal delay={feat.delays.paragraph} as="p" className="paragraph-feature">
            {feat.description}
          </Reveal>
        </div>
      ))}
    </div>
  );
};
