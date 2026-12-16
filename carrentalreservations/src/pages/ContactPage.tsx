import { FormEvent, useState } from 'react';
import Seo from '../components/seo/Seo';
import { siteConfig } from '../config/site';

const initialContact = {
  name: '',
  email: '',
  phone: '',
  reservationNumber: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [formValues, setFormValues] = useState(initialContact);
  const [status, setStatus] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`${formValues.subject} — ${formValues.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${formValues.name}`,
        `Email: ${formValues.email}`,
        `Phone: ${formValues.phone || 'Not provided'}`,
        `Reservation number: ${formValues.reservationNumber || 'Not provided'}`,
        '',
        formValues.message,
      ].join('\n'),
    );

    setStatus('Opening your email application so you can send this inquiry to our support team.');
    window.location.href = `mailto:${siteConfig.supportEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <Seo title="Contact | Car Rental Reservations" description="Contact Car Rental Reservations for reservation assistance and support." canonicalPath="/contact" />
      <section className="page-hero small-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Contact Us</h1>
        </div>
      </section>

      <section className="container content-section contact-layout">
        <div className="contact-card">
          <h2>Support</h2>
          <ul className="contact-list">
            {siteConfig.phone ? (
              <li><strong>Phone:</strong> <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a></li>
            ) : (
              <li><strong>Phone:</strong> {siteConfig.phoneLabel}</li>
            )}
            <li><strong>Email:</strong> <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li><strong>Business Hours:</strong> {siteConfig.businessHours}</li>
            <li><strong>Address:</strong> {siteConfig.address}</li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" value={formValues.name} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={formValues.email} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" value={formValues.phone} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="reservationNumber">Reservation Number</label>
            <input id="reservationNumber" name="reservationNumber" type="text" value={formValues.reservationNumber} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" type="text" value={formValues.subject} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} value={formValues.message} onChange={handleChange} required />
          </div>

          <label className="checkbox-row">
            <input type="checkbox" required />
            <span>I agree to be contacted regarding my inquiry.</span>
          </label>

          <button type="submit" className="primary-button">Send Message</button>
          {status ? <p className="form-status">{status}</p> : null}
        </form>
      </section>
    </>
  );
}
