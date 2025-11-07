import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { FaPhone, FaWhatsapp } from 'react-icons/fa';
import { Layout } from '../../components/layout/Layout';
import { useAsyncData } from '../../hooks/useAsyncData';
import { serviceApi } from '../../services/api';
import { formatCurrency } from '../../utils/format';
import styles from './ServiceDetailPage.module.css';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: service, loading, error } = useAsyncData(
    () => (slug ? serviceApi.getBySlug(slug) : Promise.reject(new Error('Missing slug'))),
    [slug],
  );

  const gallery = useMemo(() => {
    if (!service) return [];
    const { featuredImage, gallery: galleryImages } = service;
    const unique = new Set([featuredImage, ...(galleryImages ?? [])].filter(Boolean));
    return Array.from(unique);
  }, [service]);

  if (!slug) {
    return (
      <Layout>
        <div className={styles.state}>Missing service reference.</div>
      </Layout>
    );
  }

  if (loading) {
    return (
      <Layout>
        <div className={styles.state}>Loading service details...</div>
      </Layout>
    );
  }

  if (error || !service) {
    return (
      <Layout>
        <div className={styles.state}>We could not find this service.</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.wrapper}>
        {gallery.length > 0 ? (
          <div className={styles.gallery}>
            <div className={styles.heroImage}>
              <img src={gallery[0]} alt={service.name} />
            </div>
            {gallery.slice(1, 4).map((image, index) => (
              <div className={styles.thumb} key={image ?? index}>
                <img src={image} alt={`${service.name} ${index + 2}`} />
              </div>
            ))}
          </div>
        ) : null}

        <div className={styles.content}>
          <div className={styles.details}>
            <h1 className={styles.title}>{service.name}</h1>
            <p className={styles.description}>{service.description}</p>

            <div className={styles.metaGrid}>
              <div className={styles.metaCard}>{formatCurrency(service.priceFrom, service.currency)} onwards</div>
              {service.duration ? <div className={styles.metaCard}>{service.duration}</div> : null}
              {service.location ? <div className={styles.metaCard}>{service.location}</div> : null}
            </div>

            {service.highlights && service.highlights.length > 0 ? (
              <div className={styles.highlights}>
                {service.highlights.map((item, index) => (
                  <div className={styles.highlight} key={index}>
                    {item}
                  </div>
                ))}
              </div>
            ) : null}

            <a
              className={styles.ctaButton}
              href={`https://wa.me/+971505785164?text=I'm%20interested%20in%20${encodeURIComponent(
                service.name,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp /> Book via WhatsApp
            </a>
            <a className={styles.ctaButton} href="tel:+971505785164">
              <FaPhone /> Call to Book
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}

