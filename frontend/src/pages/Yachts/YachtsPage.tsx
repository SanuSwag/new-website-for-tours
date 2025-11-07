import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import { YachtCard } from '../../components/cards/YachtCard';
import { useAsyncData } from '../../hooks/useAsyncData';
import { yachtApi } from '../../services/api';
import styles from './YachtsPage.module.css';

export function YachtsPage() {
  const { data: yachts, loading, error } = useAsyncData(() => yachtApi.list(), []);

  return (
    <Layout>
      <div className={styles.wrapper}>
        <SectionHeading
          eyebrow="Premium Fleet"
          title="Book a Yacht for Your Next Celebration"
          subtitle="Choose from curated yachts ideal for private parties, corporate events or sunset cruises across Dubai Marina and Palm Jumeirah."
        />

        {loading ? (
          <div className={styles.state}>Loading yachts...</div>
        ) : error ? (
          <div className={styles.state}>Unable to load yachts at the moment.</div>
        ) : yachts && yachts.length > 0 ? (
          <div className={styles.grid}>
            {yachts.map((yacht) => (
              <YachtCard key={yacht.id} yacht={yacht} />
            ))}
          </div>
        ) : (
          <div className={styles.state}>New yachts will be added soon.</div>
        )}
      </div>
    </Layout>
  );
}

