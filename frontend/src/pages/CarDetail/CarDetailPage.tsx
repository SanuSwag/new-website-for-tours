import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import { Layout } from '../../components/layout/Layout';
import { useAsyncData } from '../../hooks/useAsyncData';
import { carApi } from '../../services/api';
import { formatCurrency } from '../../utils/format';
import styles from './CarDetailPage.module.css';

export function CarDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: car, loading, error } = useAsyncData(
    () => (slug ? carApi.getBySlug(slug) : Promise.reject(new Error('Missing slug'))),
    [slug],
  );

  const gallery = useMemo(() => {
    if (!car) return [];
    const unique = new Set([car.featuredImage, ...(car.gallery ?? [])].filter(Boolean));
    return Array.from(unique);
  }, [car]);

  if (!slug) {
    return (
      <Layout>
        <div className={styles.state}>Missing car reference.</div>
      </Layout>
    );
  }

  if (loading) {
    return (
      <Layout>
        <div className={styles.state}>Loading car details...</div>
      </Layout>
    );
  }

  if (error || !car) {
    return (
      <Layout>
        <div className={styles.state}>We could not find this car.</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.wrapper}>
        {gallery.length > 0 ? (
          <div className={styles.gallery}>
            <div className={styles.heroImage}>
              <img src={gallery[0]} alt={car.name} />
            </div>
            {gallery.slice(1, 4).map((image, index) => (
              <div className={styles.thumb} key={image ?? index}>
                <img src={image} alt={`${car.name} ${index + 2}`} />
              </div>
            ))}
          </div>
        ) : null}

        <div className={styles.content}>
          <div className={styles.details}>
            <h1 className={styles.title}>{car.name}</h1>
            <p className={styles.description}>{car.description}</p>

            <div className={styles.metaGrid}>
              <div className={styles.metaCard}>{formatCurrency(car.pricePerDay, car.currency)} / day</div>
              {typeof car.seats === 'number' ? <div className={styles.metaCard}>{car.seats} seats</div> : null}
              {car.transmission ? <div className={styles.metaCard}>{car.transmission}</div> : null}
              <div className={styles.metaCard}>{car.available ? 'Available' : 'Not Available'}</div>
            </div>

            {car.features && car.features.length > 0 ? (
              <div className={styles.features}>
                {car.features.map((feature) => (
                  <span className={styles.feature} key={feature}>
                    {feature}
                  </span>
                ))}
              </div>
            ) : null}

            <div className={styles.ctaGroup}>
              <a
                className={`${styles.ctaButton} ${styles.ctaPrimary}`}
                href={`https://wa.me/+971505785164?text=I'm%20interested%20in%20renting%20${encodeURIComponent(
                  car.name,
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp /> Book via WhatsApp
              </a>
              <a className={`${styles.ctaButton} ${styles.ctaSecondary}`} href="tel:+971505785164">
                <FaPhone /> Call to Book
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

