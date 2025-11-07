import { FaCompass, FaKey, FaShip } from 'react-icons/fa';
import { Layout } from '../../components/layout/Layout';
import { Hero } from '../../components/common/Hero';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ServiceCard } from '../../components/cards/ServiceCard';
import { YachtCard } from '../../components/cards/YachtCard';
import { CarCard } from '../../components/cards/CarCard';
import { useAsyncData } from '../../hooks/useAsyncData';
import { carApi, serviceApi, yachtApi } from '../../services/api';
import styles from './HomePage.module.css';

export function HomePage() {
  const servicesState = useAsyncData(() => serviceApi.list(), []);
  const yachtsState = useAsyncData(() => yachtApi.list(), []);
  const carsState = useAsyncData(() => carApi.list(), []);

  const services = servicesState.data?.slice(0, 3) ?? [];
  const yachts = yachtsState.data?.slice(0, 3) ?? [];
  const cars = carsState.data?.slice(0, 3) ?? [];

  return (
    <Layout withWhitespace={false}>
      <Hero
        eyebrow="Luxury Experiences"
        title="Discover Iconic Tours, Private Yachts & Elite Cars"
        subtitle="Crafted itineraries across the Emirates. From desert adventures and city tours to exclusive yacht charters and premium car rentals, we create unforgettable memories."
        primaryCta={{ label: 'Plan a Trip', to: '/contact' }}
        secondaryCta={{ label: 'Explore Services', to: '/services' }}
      />

      <div className={styles.page}>
        <section className={`${styles.section} ${styles.intro}`}>
          <SectionHeading
            eyebrow="Why Travel With Us"
            title="Signature Experiences Backed by Local Expertise"
            subtitle="Our team curates immersive tours, charters and rentals with meticulous attention to detail so you can enjoy the Emirates in style."
          />

          <div className={styles.introGrid}>
            <div className={styles.introCard}>
              <div className={styles.introIcon}>
                <FaCompass />
              </div>
              <div className={styles.introTitle}>Curated Tours</div>
              <p>
                Private and shared tours across Dubai, Abu Dhabi and the Emirates with multilingual
                guides.
              </p>
            </div>
            <div className={styles.introCard}>
              <div className={styles.introIcon}>
                <FaShip />
              </div>
              <div className={styles.introTitle}>Premium Yachts</div>
              <p>
                Hand-picked yacht fleet with bespoke hospitality onboard and optional catering or
                entertainment.
              </p>
            </div>
            <div className={styles.introCard}>
              <div className={styles.introIcon}>
                <FaKey />
              </div>
              <div className={styles.introTitle}>Elite Cars</div>
              <p>
                Choose from SUVs, supercars or executive sedans with flexible rentals and chauffeured
                options.
              </p>
            </div>
          </div>
        </section>

        <section className={`${styles.servicesSection}`}>
          <SectionHeading
            eyebrow="Our Highlights"
            title="Featured Tours & Experiences"
            subtitle="Signature experiences guests love the most. Ask our concierge for tailored recommendations."
          />

          {servicesState.loading ? (
            <div className={styles.loading}>Loading signature tours...</div>
          ) : servicesState.error ? (
            <div className={styles.error}>Unable to load services at the moment.</div>
          ) : (
            <div className={styles.section}>
              <div className={styles.grid}>
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          )}
        </section>

        <section className={styles.section}>
          <SectionHeading
            eyebrow="Yacht Collection"
            title="Sail Dubai’s Iconic Coastline"
            subtitle="Celebrate on board with curated routes, live BBQ, DJs and dedicated crews."
          />

          {yachtsState.loading ? (
            <div className={styles.loading}>Loading yachts...</div>
          ) : yachtsState.error ? (
            <div className={styles.error}>Unable to load yachts at the moment.</div>
          ) : (
            <div className={styles.grid}>
              {yachts.map((yacht) => (
                <YachtCard key={yacht.id} yacht={yacht} />
              ))}
            </div>
          )}
        </section>

        <section className={styles.section}>
          <SectionHeading
            eyebrow="Luxury Cars"
            title="Arrive in Style with Premium Car Rentals"
            subtitle="Ready-to-drive fleet with airport delivery and optional chauffeur service."
          />

          {carsState.loading ? (
            <div className={styles.loading}>Loading cars...</div>
          ) : carsState.error ? (
            <div className={styles.error}>Unable to load cars at the moment.</div>
          ) : (
            <div className={styles.grid}>
              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </section>

        <section className={styles.servicesSection}>
          <div className={styles.ctaBanner}>
            <div>
              <div className={styles.ctaTitle}>Let's Tailor Your Next Experience</div>
              <p className={styles.ctaText}>
                Message us on WhatsApp or send a quick brief. Our concierge will reply within minutes
                with tailored options and pricing.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a
                className={styles.ctaPrimary}
                href="https://wa.me/+971505785164?text=Hello%20Blue%20Horizon%20Travel!"
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
              <a className={styles.ctaSecondary} href="tel:+971505785164">
                Call +971 50 578 5164
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

