import { FaCompass, FaShip, FaSuitcaseRolling, FaRegClock, FaRegStar } from 'react-icons/fa';
import { LuGlobe } from 'react-icons/lu';
import { Layout } from '../../components/layout/Layout';
import { Hero } from '../../components/common/Hero';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ServiceCard } from '../../components/cards/ServiceCard';
import { YachtCard } from '../../components/cards/YachtCard';
import { CarCard } from '../../components/cards/CarCard';
import { BlogCard } from '../../components/cards/BlogCard';
import { useAsyncData } from '../../hooks/useAsyncData';
import { blogApi, carApi, serviceApi, yachtApi } from '../../services/api';
import { useContent } from '../../hooks/useContent';
import styles from './HomePage.module.css';

export function HomePage() {
  const { content } = useContent();
  const servicesState = useAsyncData(() => serviceApi.list(), []);
  const yachtsState = useAsyncData(() => yachtApi.list(), []);
  const carsState = useAsyncData(() => carApi.list(), []);
  const blogState = useAsyncData(() => blogApi.list(), []);
  const stats = [
    {
      icon: <FaRegStar />,
      value: '4.9/5',
      label: 'Guest satisfaction rating across 300+ charters',
    },
    {
      icon: <FaShip />,
      value: '120+',
      label: 'Luxury yachts, boats and water toys in our fleet',
    },
    {
      icon: <LuGlobe />,
      value: '15',
      label: 'Nationalities on our multilingual concierge team',
    },
    {
      icon: <FaRegClock />,
      value: '24/7',
      label: 'Concierge assistance for same-day bookings',
    },
  ];

  const services = servicesState.data
    ?.sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false))
    .slice(0, 3) ?? [];
  const yachts = yachtsState.data
    ?.sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false))
    .slice(0, 3) ?? [];
  const cars = carsState.data
    ?.sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false))
    .slice(0, 3) ?? [];
  const blogPosts = blogState.data?.slice(0, 3) ?? [];

  return (
    <Layout withWhitespace={false}>
      <Hero
        eyebrow={content['home.hero.eyebrow']}
        title={content['home.hero.title']}
        subtitle={content['home.hero.subtitle']}
        primaryCta={{ label: content['home.hero.primaryLabel'], to: content['home.hero.primaryLink'] }}
        secondaryCta={{
          label: content['home.hero.secondaryLabel'],
          to: content['home.hero.secondaryLink'],
        }}
      />

      <div className={styles.page}>
        <section className={`${styles.section} ${styles.intro}`}>
          <SectionHeading
            eyebrow={content['home.intro.title']}
            title={content['home.intro.subtitle']}
            subtitle=""
          />

          <div className={styles.introGrid}>
            <div className={`${styles.introCard} ${styles.floatOne}`}>
              <div className={styles.introIcon}>
                <FaShip />
              </div>
              <div className={styles.introTitle}>{content['home.intro.card1.title']}</div>
              <p>{content['home.intro.card1.body']}</p>
            </div>
            <div className={`${styles.introCard} ${styles.floatTwo}`}>
              <div className={styles.introIcon}>
                <FaCompass />
              </div>
              <div className={styles.introTitle}>{content['home.intro.card2.title']}</div>
              <p>{content['home.intro.card2.body']}</p>
            </div>
            <div className={`${styles.introCard} ${styles.floatThree}`}>
              <div className={styles.introIcon}>
                <FaSuitcaseRolling />
              </div>
              <div className={styles.introTitle}>{content['home.intro.card3.title']}</div>
              <p>{content['home.intro.card3.body']}</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.statsSection}`}>
          <div className={styles.statsGlow} />
          <div className={styles.statsGrid}>
            {stats.map((item) => (
              <div key={item.label} className={styles.statCard}>
                <div className={styles.statIcon}>{item.icon}</div>
                <div className={styles.statValue}>{item.value}</div>
                <p className={styles.statLabel}>{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <SectionHeading
            eyebrow="Our Highlights"
            title={content['home.services.title']}
            subtitle={content['home.services.subtitle']}
          />

          {servicesState.loading ? (
            <div className={styles.loading}>Loading signature tours...</div>
          ) : servicesState.error ? (
            <div className={styles.error}>Unable to load services at the moment.</div>
          ) : (
            <div className={styles.grid}>
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </section>

        <section className={styles.section}>
          <SectionHeading
            eyebrow="Yacht Collection"
            title={content['home.yachts.title']}
            subtitle={content['home.yachts.subtitle']}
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
            title={content['home.cars.title']}
            subtitle={content['home.cars.subtitle']}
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

        <section className={`${styles.section} ${styles.ctaSection}`}>
          <div className={styles.ctaBanner}>
            <div>
              <div className={styles.ctaTitle}>{content['home.cta.title']}</div>
              <p className={styles.ctaText}>{content['home.cta.subtitle']}</p>
            </div>
            <div className={styles.ctaActions}>
              <a
                className={styles.ctaPrimary}
                href={content['home.cta.primaryLink']}
                target="_blank"
                rel="noreferrer"
              >
                {content['home.cta.primaryLabel']}
              </a>
              <a className={styles.ctaSecondary} href={content['home.cta.secondaryLink']}>
                {content['home.cta.secondaryLabel']}
              </a>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.blogSection}`}>
          <SectionHeading
            eyebrow="GoBlue Insights"
            title={content['home.blog.title']}
            subtitle={content['home.blog.subtitle']}
          />

          {blogState.loading ? (
            <div className={styles.loading}>Loading stories...</div>
          ) : blogState.error ? (
            <div className={styles.error}>Unable to load blog posts right now.</div>
          ) : blogPosts.length > 0 ? (
            <div className={styles.grid}>
              {blogPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className={styles.error}>New blog posts coming soon.</div>
          )}
        </section>
      </div>
    </Layout>
  );
}

