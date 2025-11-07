import type { FormEvent } from 'react';
import { useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import styles from './AboutPage.module.css';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const initialState: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export function AboutPage() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialState);
  };

  return (
    <Layout>
      <SectionHeading
        eyebrow="About Us"
        title="Blue Horizon Travel — Crafted Journeys Across the Emirates"
        subtitle="A concierge-style travel company built on trust, local expertise and a passion for hospitality."
      />

      <div className={styles.layout}>
        <div className={styles.content}>
          <p>
            For more than a decade, Blue Horizon Travel has curated bespoke tours, private yacht
            experiences and luxury car rentals for discerning travellers. With teams in Dubai and Abu
            Dhabi, we orchestrate every detail — from multilingual guides and VIP access to onboard
            catering, chauffeurs and last-minute changes.
          </p>
          <div className={styles.highlight}>
            Our promise is simple: memorable journeys delivered with impeccable service and
            transparency. Every itinerary is vetted by our concierge team and supported by trusted
            partners on the ground.
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>10+</span>
              <span>Years crafting experiences</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>75+</span>
              <span>Signature tours & attractions</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>4.9/5</span>
              <span>Average guest rating</span>
            </div>
          </div>
        </div>

        <div className={styles.formWrapper}>
          <div className={styles.formTitle}>Request a Call Back</div>
          {submitted && <div className={styles.message}>Thank you! We will contact you shortly.</div>}
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="name">
                Full Name
              </label>
              <input
                className={styles.input}
                id="name"
                name="name"
                placeholder="John Doe"
                required
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="email">
                Email
              </label>
              <input
                className={styles.input}
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="phone">
                WhatsApp / Phone
              </label>
              <input
                className={styles.input}
                id="phone"
                name="phone"
                placeholder="+971 50 000 0000"
                required
                value={form.phone}
                onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="message">
                Tell us about your plans
              </label>
              <textarea
                className={styles.textarea}
                id="message"
                name="message"
                rows={4}
                placeholder="Preferred date, group size, occasion..."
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
      </div>
    </Layout>
  );
}

