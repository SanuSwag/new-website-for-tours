import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import { Layout } from '../../components/layout/Layout';
import { useAsyncData } from '../../hooks/useAsyncData';
import { yachtApi } from '../../services/api';
import { formatCurrency } from '../../utils/format';
import styles from './YachtDetailPage.module.css';

const availabilityLabels: Record<string, string> = {
  available: 'Available',
  unavailable: 'Currently Booked',
  maintenance: 'Under Maintenance',
};

export function YachtDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: yacht, loading, error } = useAsyncData(
    () => (slug ? yachtApi.getBySlug(slug) : Promise.reject(new Error('Missing slug'))),
    [slug],
  );

  const gallery = useMemo(() => {
    if (!yacht) return [];
    const { featuredImage, gallery: images } = yacht;
    const unique = new Set([featuredImage, ...(images ?? [])].filter(Boolean));
    return Array.from(unique);
  }, [yacht]);

  if (!slug) {
    return (
      <Layout>
        <div className={styles.state}>Missing yacht reference.</div>
      </Layout>
    );
  }

  if (loading) {
    return (
      <Layout>
        <div className={styles.state}>Loading yacht details...</div>
      </Layout>
    );
  }

  if (error || !yacht) {
    return (
      <Layout>
        <div className={styles.state}>We could not find this yacht.</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.wrapper}>
        {gallery.length > 0 ? (
          <div className={styles.gallery}>
            <div className={styles.heroImage}>
              <img src={gallery[0]} alt={yacht.name} />
            </div>
            {gallery.slice(1, 4).map((image, index) => (
              <div className={styles.thumb} key={image ?? index}>
                <img src={image} alt={`${yacht.name} ${index + 2}`} />
              </div>
            ))}
          </div>
        ) : null}

        <div className={styles.content}>
          <div className={styles.details}>
            <h1 className={styles.title}>{yacht.name}</h1>
            <p className={styles.description}>{yacht.description}</p>

            <div className={styles.metaGrid}>
              <div className={styles.metaCard}>{yacht.capacity} guests</div>
              <div className={styles.metaCard}>{formatCurrency(yacht.pricePerHour, yacht.currency)} / hour</div>
              {yacht.length ? <div className={styles.metaCard}>{yacht.length}</div> : null}
              {yacht.buildYear ? <div className={styles.metaCard}>Built {yacht.buildYear}</div> : null}
              <div className={styles.metaCard}>
                {availabilityLabels[yacht.availabilityStatus] ?? yacht.availabilityStatus}
              </div>
            </div>

            {yacht.amenities && yacht.amenities.length > 0 ? (
              <div className={styles.amenities}>
                {yacht.amenities.map((amenity) => (
                  <span className={styles.amenity} key={amenity}>
                    {amenity}
                  </span>
                ))}
              </div>
            ) : null}

            <div className={styles.ctaGroup}>
              <a
                className={`${styles.ctaButton} ${styles.ctaPrimary}`}
                href={`https://wa.me/+971505785164?text=I'm%20interested%20in%20chartering%20${encodeURIComponent(
                  yacht.name,
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp /> Book via WhatsApp
              </a>
              <a className={`${styles.ctaButton} ${styles.ctaSecondary}`} href="tel:+971505785164">
                <FaPhone /> Call Concierge
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

