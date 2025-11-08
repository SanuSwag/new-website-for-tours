import { useMemo, useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import { WaterSportCard } from '../../components/cards/WaterSportCard';
import { useAsyncData } from '../../hooks/useAsyncData';
import { waterSportApi } from '../../services/api';
import styles from './WaterSportsPage.module.css';
import { useContent } from '../../hooks/useContent';

export function WaterSportsPage() {
  const { content } = useContent();
  const { data: activities, loading, error } = useAsyncData(() => waterSportApi.list(), []);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const categories = useMemo(() => {
    if (!activities) return [];
    const set = new Set<string>();
    activities.forEach((item) => {
      if (item.category) {
        set.add(item.category);
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [activities]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category],
    );
  };

  const filteredActivities = useMemo(() => {
    if (!activities) return [];
    return activities
      .filter((item) => {
        if (featuredOnly && !item.bestSeller) return false;
        if (selectedCategories.length > 0) {
          return selectedCategories.includes(item.category ?? '');
        }
        return true;
      })
      .sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false));
  }, [activities, selectedCategories, featuredOnly]);

  return (
    <Layout>
      <div className={styles.wrapper}>
        <SectionHeading
          eyebrow="Splash & Thrill"
          title={content['watersports.heading.title']}
          subtitle={content['watersports.heading.subtitle']}
        />

        <section className={styles.filters}>
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Featured</span>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={(event) => setFeaturedOnly(event.target.checked)}
              />
              Best sellers only
            </label>
          </div>

          {categories.length > 0 ? (
            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>Categories</span>
              <div className={styles.chipGroup}>
                {categories.map((category) => {
                  const active = selectedCategories.includes(category);
                  return (
                    <button
                      key={category}
                      type="button"
                      className={`${styles.chip} ${active ? styles.chipActive : ''}`}
                      onClick={() => toggleCategory(category)}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </section>

        {loading ? (
          <div className={styles.state}>Loading water sports…</div>
        ) : error ? (
          <div className={styles.state}>Unable to load water sports at the moment.</div>
        ) : filteredActivities.length > 0 ? (
          <div className={styles.grid}>
            {filteredActivities.map((activity) => (
              <WaterSportCard key={activity.id} activity={activity} />
            ))}
          </div>
        ) : (
          <div className={styles.state}>New water sport experiences will be added soon.</div>
        )}
      </div>
    </Layout>
  );
}


