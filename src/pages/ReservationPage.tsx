import React, { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Navbar } from '../components/Navbar';
import { SubFooter } from '../components/SubFooter';
import { Reveal } from '../components/Reveal';
import { VerticalLineBottom, VerticalLineTop } from '../components/DecorativeLines';

export const ReservationPage: React.FC = () => {
  useDocumentTitle('Verdant');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    guests: '',
    date: '',
    time: '',
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.email.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  return (
    <Reveal delay={0.1} opacityOnly as="main" className="section-full">
      <Navbar />

      <div className="w-layout-grid grid-hero">
        <VerticalLineTop delay={0.4} />

        <div className="block-hero">
          <Reveal delay={0.5} as="h1" className="heading-hero">
            Reservation
          </Reveal>
          <Reveal delay={0.6} as="p" className="paragraph-hero">
            Orci urna, cras elementum sit sit fermentum, accumsan. Nibh arcu tristique
            quam lorem nibh sit.
          </Reveal>

          <Reveal delay={0.7} className="form-block w-form">
            {status === 'success' ? (
              <div className="success-message">
                <div className="text-success">
                  Thank you! Your submission has been received!
                </div>
              </div>
            ) : (
              <>
                <form
                  id="email-form"
                  name="email-form"
                  className="form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <input
                    id="First-Name"
                    name="firstName"
                    type="text"
                    className="text-field field-span-3 w-input"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                  <input
                    id="Last-Name"
                    name="lastName"
                    type="text"
                    className="text-field field-span-3 w-input"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                  <input
                    id="Phone"
                    name="phone"
                    type="tel"
                    className="text-field field-span-6 w-input"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <input
                    id="Email"
                    name="email"
                    type="email"
                    className="text-field field-span-6 w-input"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <input
                    id="Number-Of-Guests"
                    name="guests"
                    type="number"
                    min="1"
                    className="text-field field-span-2 w-input"
                    placeholder="Number Of Guests"
                    value={formData.guests}
                    onChange={handleChange}
                  />
                  <input
                    id="Date"
                    name="date"
                    type="text"
                    className="text-field field-span-2 w-input"
                    placeholder="Date"
                    value={formData.date}
                    onChange={handleChange}
                  />
                  <input
                    id="Time"
                    name="time"
                    type="text"
                    className="text-field field-span-2 w-input"
                    placeholder="Time"
                    value={formData.time}
                    onChange={handleChange}
                  />
                  <input
                    type="submit"
                    className="button-accent margin field-span-6 w-button"
                    value="Reserve"
                  />
                </form>

                {status === 'error' && (
                  <div className="error-message">
                    <div className="text-error">
                      Oops! Something went wrong while submitting the form.
                    </div>
                  </div>
                )}
              </>
            )}
          </Reveal>
        </div>

        <VerticalLineBottom delay={0.6} />
      </div>

      <SubFooter />
    </Reveal>
  );
};
