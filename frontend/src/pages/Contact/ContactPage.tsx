import type { FormEvent } from 'react';
import { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import styles from './ContactPage.module.css';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialForm: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  service: 'Tours & Experiences',
  message: '',
};

const whatsappUrl = 'https://wa.me/+971505785164?text=Hello%20Blue%20Horizon%20Travel!';

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <Layout>
      <SectionHeading
        eyebrow="Contact"
        title="We’re Here to Craft Your Perfect Experience"
        subtitle="Reach out via WhatsApp, phone or the contact form below. Our concierge team replies within minutes."
      />

      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.title}>Concierge Hotline</div>
          <p className={styles.text}>
            Available daily from 9am to midnight GST. Share your travel plans and we’ll send tailored
            options with transparent pricing.
          </p>
          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <FaPhone />
              <a href="tel:+971505785164">+971 50 578 5164</a>
            </div>
            <div className={styles.infoItem}>
              <FaWhatsapp />
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp Concierge
              </a>
            </div>
            <div className={styles.infoItem}>
              <FaEnvelope />
              <a href="mailto:hello@bluehorizontravel.com">hello@bluehorizontravel.com</a>
            </div>
            <div className={styles.infoItem}>
              <FaMapMarkerAlt />
              <span>Dubai Marina, Dubai, UAE</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.title}>Request A Proposal</div>
          {submitted ? (
            <div className={styles.text}>Thank you! We will reach out shortly with suggested itineraries.</div>
          ) : null}
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="contact-name">
                Full Name
              </label>
              <input
                className={styles.input}
                id="contact-name"
                name="name"
                required
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="contact-email">
                Email
              </label>
              <input
                className={styles.input}
                id="contact-email"
                type="email"
                name="email"
                required
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="contact-phone">
                WhatsApp / Phone
              </label>
              <input
                className={styles.input}
                id="contact-phone"
                name="phone"
                required
                value={form.phone}
                onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="contact-service">
                Interested In
              </label>
              <select
                className={styles.select}
                id="contact-service"
                name="service"
                value={form.service}
                onChange={(event) => setForm((prev) => ({ ...prev, service: event.target.value }))}
              >
                <option>Tours & Experiences</option>
                <option>Private Yacht Charter</option>
                <option>Luxury Car Rental</option>
                <option>Corporate Event</option>
                <option>Something Else</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="contact-message">
                Tell us about your plans
              </label>
              <textarea
                className={styles.textarea}
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
              />
            </div>

            <button className={styles.submit} type="submit">
              Send Request
            </button>
          </form>
        </div>

        <div className={styles.card}>
          <div className={styles.title}>Visit Us</div>
          <p className={styles.text}>
            Meet us at Dubai Marina for yacht inspections or to finalise itineraries in person.
          </p>
          <div className={styles.map}>
            <iframe
              title="Blue Horizon Travel Office"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3611.588200697428!2d55.1382448!3d25.0804996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6cfc1f6d8f6b%3A0x6f631dadb76f8cb9!2sDubai%20Marina!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
              width="100%"
              height="320"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}

