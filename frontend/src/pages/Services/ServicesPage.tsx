import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import { ServiceCard } from '../../components/cards/ServiceCard';
import { useAsyncData } from '../../hooks/useAsyncData';
import { serviceApi } from '../../services/api';
import styles from './ServicesPage.module.css';

export function ServicesPage() {
  const { data: services, loading, error } = useAsyncData(() => serviceApi.list(), []);

  return (
    <Layout>
      <div className={styles.wrapper}>
        <SectionHeading
          eyebrow="Our Services"
          title="From Iconic Landmarks to Unforgettable Adventures"
          subtitle="Select from curated city tours, adrenaline-fuelled excursions, cultural immersions and luxury experiences across the UAE."
        />

        {loading ? (
          <div className={styles.state}>Loading services...</div>
        ) : error ? (
          <div className={styles.state}>Unable to load services at the moment.</div>
        ) : services && services.length > 0 ? (
          <div className={styles.grid}>
            {[...services]
              .sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false))
              .map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
          </div>
        ) : (
          <div className={styles.state}>Check back soon for new experiences.</div>
        )}
      </div>
    </Layout>
  );
}

