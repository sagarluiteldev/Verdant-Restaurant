import React from 'react';
import { Reveal } from './Reveal';

export const SubFooter: React.FC = () => {
  return (
    <div className="sub-footer">
      <Reveal delay={0.1} opacityOnly className="text-sub-footer">
        Made by{' '}
        <a
          href="https://webflow.com/templates/designers/maxim-white"
          target="_blank"
          rel="noreferrer"
          className="link-sub-footer"
        >
          Maxim W.
        </a>
        &nbsp;&nbsp;&nbsp;Powered by{' '}
        <a
          href="https://webflow.com/"
          target="_blank"
          rel="noreferrer"
          className="link-sub-footer"
        >
          WEBFLOW
        </a>
      </Reveal>
    </div>
  );
};
