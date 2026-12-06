import React from 'react';
import { CONTACT_INFO } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { SubFooter } from '../components/SubFooter';
import { Reveal } from '../components/Reveal';
import { VerticalLineBottom, VerticalLineTop } from '../components/DecorativeLines';

export const ContactPage: React.FC = () => {
  useDocumentTitle('Verdant');

  return (
    <Reveal delay={0.1} opacityOnly as="main" className="section-full">
      <Navbar />

      <div className="w-layout-grid grid-hero">
        <VerticalLineTop delay={0.4} />

        <div className="block-hero">
          <Reveal delay={0.5} as="h1" className="heading-hero">
            Have a question?
          </Reveal>

          <Reveal delay={0.6} className="w-layout-grid grid-contact">
            <div className="circle" />
            <div className="contact">
              <div className="text-subtitle-contact">Phone</div>
              <h5 className="heading-contact">
                <a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
              </h5>
            </div>

            <div className="circle" />
            <div className="contact">
              <div className="text-subtitle-contact">Email</div>
              <h5 className="heading-contact">
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </h5>
            </div>

            <div className="circle" />
            <div className="contact">
              <div className="text-subtitle-contact">Address</div>
              <h5 className="heading-contact">
                {CONTACT_INFO.addressLine1}
                <br />
                {CONTACT_INFO.addressLine2}
              </h5>
            </div>
          </Reveal>
        </div>

        <VerticalLineBottom delay={0.6} />
      </div>

      <SubFooter />
    </Reveal>
  );
};
