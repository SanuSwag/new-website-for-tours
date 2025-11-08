import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import { CarCard } from '../../components/cards/CarCard';
import { useAsyncData } from '../../hooks/useAsyncData';
import { carApi } from '../../services/api';
import styles from './CarsPage.module.css';

export function CarsPage() {
  const { data: cars, loading, error } = useAsyncData(() => carApi.list(), []);

  return (
    <Layout>
      <div className={styles.wrapper}>
        <SectionHeading
          eyebrow="Luxury Fleet"
          title="Premium Car Rental in Dubai & Abu Dhabi"
          subtitle="Book supercars, SUVs and executive sedans. Daily, weekly or monthly rentals with optional chauffeur."
        />

        {loading ? (
          <div className={styles.state}>Loading cars...</div>
        ) : error ? (
          <div className={styles.state}>Unable to load cars at the moment.</div>
        ) : cars && cars.length > 0 ? (
          <div className={styles.grid}>
            {[...cars]
              .sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false))
              .map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
          </div>
        ) : (
          <div className={styles.state}>Our car collection is being updated.</div>
        )}
      </div>
    </Layout>
  );
}

