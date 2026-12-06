import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { QUICK_LINKS, SOCIAL_LINKS } from '../data/siteData';
import { Reveal } from './Reveal';
import { SubtitleBar, VerticalLineBottom } from './DecorativeLines';
import { SubFooter } from './SubFooter';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <Reveal delay={0.1} opacityOnly as="footer" className="section-footer">
      <div className="content">
        {/* Olive Green Newsletter Card */}
        <Reveal delay={0.1} className="newsletter">
          <SubtitleBar text="Newsletter" centered light delay={0.2} />
          <Reveal delay={0.3} as="h3" className="heading-newsletter light">
            sign up to our newsletter
          </Reveal>

          <Reveal delay={0.4} className="form-block-newsletter w-form">
            {status === 'success' ? (
              <div className="success-message dark">
                <div className="text-success dark">
                  Thank you! Your submission has been received!
                </div>
              </div>
            ) : (
              <>
                <form
                  id="wf-form-Newsletter"
                  name="wf-form-Newsletter"
                  className="form-newsletter"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <input
                    id="Newsletter-Email"
                    name="Email"
                    type="email"
                    className="text-field w-input"
                    placeholder="Your email..."
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    required
                  />
                  <input
                    type="submit"
                    className="button-accent w-button"
                    value="Subscribe"
                  />
                </form>
                {status === 'error' && (
                  <div className="error-message dark">
                    <div className="text-error dark">
                      Oops! Something went wrong while submitting the form.
                    </div>
                  </div>
                )}
              </>
            )}
          </Reveal>
        </Reveal>

        {/* Social & Quick Links Grid */}
        <div className="w-layout-grid grid-footer">
          <Reveal delay={0.1} className="block-footer">
            <h6 className="heading-footer">Social</h6>
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="link-footer"
              >
                {item.label}
              </a>
            ))}
          </Reveal>

          <VerticalLineBottom delay={0.2} />

          <Reveal delay={0.3} className="block-footer">
            <h6 className="heading-footer">Quick Links</h6>
            {QUICK_LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="link-footer">
                {item.label}
              </Link>
            ))}
          </Reveal>
        </div>
      </div>

      <SubFooter />
    </Reveal>
  );
};
