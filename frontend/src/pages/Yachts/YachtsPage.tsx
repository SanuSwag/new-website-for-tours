import { useEffect, useMemo, useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import { YachtCard } from '../../components/cards/YachtCard';
import { useAsyncData } from '../../hooks/useAsyncData';
import { yachtApi } from '../../services/api';
import styles from './YachtsPage.module.css';

export function YachtsPage() {
  const { data: yachts, loading, error } = useAsyncData(() => yachtApi.list(), []);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [capacityRange, setCapacityRange] = useState<[number, number]>([0, 0]);
  const [hoursRange, setHoursRange] = useState<[number, number]>([0, 0]);

  const bounds = useMemo(() => {
    if (!yachts || yachts.length === 0) {
      return {
        price: [0, 0] as [number, number],
        capacity: [0, 0] as [number, number],
        hours: [0, 0] as [number, number],
      };
    }
    const prices = yachts.map((yacht) => yacht.pricePerHour ?? 0);
    const capacities = yachts.map((yacht) => yacht.capacity ?? 0);
    const hours = yachts.map((yacht) => yacht.minimumHours ?? 2);
    return {
      price: [Math.min(...prices), Math.max(...prices)] as [number, number],
      capacity: [Math.min(...capacities), Math.max(...capacities)] as [number, number],
      hours: [Math.min(...hours), Math.max(...hours)] as [number, number],
    };
  }, [yachts]);

  useEffect(() => {
    if (bounds.price[1] !== 0) {
      setPriceRange(bounds.price);
    }
    if (bounds.capacity[1] !== 0) {
      setCapacityRange(bounds.capacity);
    }
    if (bounds.hours[1] !== 0) {
      setHoursRange(bounds.hours);
    }
  }, [bounds.price, bounds.capacity, bounds.hours]);

  const categoryOptions = useMemo(() => {
    if (!yachts) return [];
    const unique = new Set<string>();
    yachts.forEach((yacht) => {
      if (yacht.category) {
        unique.add(yacht.category);
      }
    });
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [yachts]);

  const filteredYachts = useMemo(() => {
    if (!yachts || yachts.length === 0) return [];
    return yachts
      .filter((yacht) => {
        const category = yacht.category ?? 'All';
        if (selectedCategories.length > 0 && !selectedCategories.includes(category)) {
          return false;
        }
        const price = yacht.pricePerHour ?? 0;
        if (price < priceRange[0] || price > priceRange[1]) {
          return false;
        }
        const capacity = yacht.capacity ?? 0;
        if (capacity < capacityRange[0] || capacity > capacityRange[1]) {
          return false;
        }
        const hours = yacht.minimumHours ?? 2;
        if (hours < hoursRange[0] || hours > hoursRange[1]) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const featuredDiff = Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false);
        if (featuredDiff !== 0) return featuredDiff;
        return a.pricePerHour - b.pricePerHour;
      });
  }, [yachts, selectedCategories, priceRange, capacityRange, hoursRange]);

  const resetFilters = () => {
    setSelectedCategories([]);
    setPriceRange(bounds.price);
    setCapacityRange(bounds.capacity);
    setHoursRange(bounds.hours);
  };

  return (
    <Layout>
      <div className={styles.wrapper}>
        <SectionHeading
          eyebrow="Premium Fleet"
          title="Book a Yacht for Your Next Celebration"
          subtitle="Choose from curated yachts ideal for private parties, corporate events or sunset cruises across Dubai Marina and Palm Jumeirah."
        />

        {yachts && yachts.length > 0 ? (
          <section className={styles.filterCard}>
            <div className={styles.filterHeader}>
              <div>
                <h2 className={styles.filterTitle}>Choose the perfect yacht for you</h2>
                <p className={styles.filterSubtitle}>
                  Adjust filters to discover yachts that match your budget, group size and schedule.
                </p>
              </div>
              <button type="button" className={styles.resetButton} onClick={resetFilters}>
                Reset
              </button>
            </div>

            <div className={styles.filterGrid}>
              <div className={styles.filterGroup}>
                <span className={styles.label}>Category</span>
                <div className={styles.checkboxGroup}>
                  {categoryOptions.length > 0 ? (
                    categoryOptions.map((category) => {
                      const active = selectedCategories.includes(category);
                      return (
                        <label key={category} className={styles.checkbox}>
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() =>
                              setSelectedCategories((prev) =>
                                prev.includes(category)
                                  ? prev.filter((item) => item !== category)
                                  : [...prev, category],
                              )
                            }
                          />
                          {category}
                        </label>
                      );
                    })
                  ) : (
                    <p className={styles.helper}>Categories appear once yachts are added.</p>
                  )}
                </div>
              </div>

              <div className={styles.filterGroup}>
                <span className={styles.label}>Budget (AED/hour)</span>
                <div className={styles.rangeRow}>
                  <input
                    className={styles.rangeInput}
                    type="number"
                    value={priceRange[0]}
                    min={bounds.price[0]}
                    max={priceRange[1]}
                    onChange={(event) =>
                      setPriceRange([Number(event.target.value), priceRange[1]] as [number, number])
                    }
                  />
                  <input
                    className={styles.rangeInput}
                    type="number"
                    value={priceRange[1]}
                    min={priceRange[0]}
                    max={bounds.price[1]}
                    onChange={(event) =>
                      setPriceRange([priceRange[0], Number(event.target.value)] as [number, number])
                    }
                  />
                </div>
                <div className={styles.rangeTrack}>
                  <input
                    className={styles.rangeSlider}
                    type="range"
                    min={bounds.price[0]}
                    max={bounds.price[1]}
                    value={priceRange[0]}
                    onChange={(event) =>
                      setPriceRange([Number(event.target.value), priceRange[1]] as [number, number])
                    }
                  />
                  <input
                    className={styles.rangeSlider}
                    type="range"
                    min={bounds.price[0]}
                    max={bounds.price[1]}
                    value={priceRange[1]}
                    onChange={(event) =>
                      setPriceRange([priceRange[0], Number(event.target.value)] as [number, number])
                    }
                  />
                </div>
              </div>

              <div className={styles.filterGroup}>
                <span className={styles.label}>Number of people</span>
                <div className={styles.rangeRow}>
                  <input
                    className={styles.rangeInput}
                    type="number"
                    value={capacityRange[0]}
                    min={bounds.capacity[0]}
                    max={capacityRange[1]}
                    onChange={(event) =>
                      setCapacityRange([Number(event.target.value), capacityRange[1]] as [number, number])
                    }
                  />
                  <input
                    className={styles.rangeInput}
                    type="number"
                    value={capacityRange[1]}
                    min={capacityRange[0]}
                    max={bounds.capacity[1]}
                    onChange={(event) =>
                      setCapacityRange([capacityRange[0], Number(event.target.value)] as [number, number])
                    }
                  />
                </div>
                <div className={styles.rangeTrack}>
                  <input
                    className={styles.rangeSlider}
                    type="range"
                    min={bounds.capacity[0]}
                    max={bounds.capacity[1]}
                    value={capacityRange[0]}
                    onChange={(event) =>
                      setCapacityRange([Number(event.target.value), capacityRange[1]] as [number, number])
                    }
                  />
                  <input
                    className={styles.rangeSlider}
                    type="range"
                    min={bounds.capacity[0]}
                    max={bounds.capacity[1]}
                    value={capacityRange[1]}
                    onChange={(event) =>
                      setCapacityRange([capacityRange[0], Number(event.target.value)] as [number, number])
                    }
                  />
                </div>
              </div>

              <div className={styles.filterGroup}>
                <span className={styles.label}>Minimum hours</span>
                <div className={styles.rangeRow}>
                  <input
                    className={styles.rangeInput}
                    type="number"
                    value={hoursRange[0]}
                    min={bounds.hours[0]}
                    max={hoursRange[1]}
                    onChange={(event) =>
                      setHoursRange([Number(event.target.value), hoursRange[1]] as [number, number])
                    }
                  />
                  <input
                    className={styles.rangeInput}
                    type="number"
                    value={hoursRange[1]}
                    min={hoursRange[0]}
                    max={bounds.hours[1]}
                    onChange={(event) =>
                      setHoursRange([hoursRange[0], Number(event.target.value)] as [number, number])
                    }
                  />
                </div>
                <div className={styles.rangeTrack}>
                  <input
                    className={styles.rangeSlider}
                    type="range"
                    min={bounds.hours[0]}
                    max={bounds.hours[1]}
                    value={hoursRange[0]}
                    onChange={(event) =>
                      setHoursRange([Number(event.target.value), hoursRange[1]] as [number, number])
                    }
                  />
                  <input
                    className={styles.rangeSlider}
                    type="range"
                    min={bounds.hours[0]}
                    max={bounds.hours[1]}
                    value={hoursRange[1]}
                    onChange={(event) =>
                      setHoursRange([hoursRange[0], Number(event.target.value)] as [number, number])
                    }
                  />
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {loading ? (
          <div className={styles.state}>Loading yachts...</div>
        ) : error ? (
          <div className={styles.state}>Unable to load yachts at the moment.</div>
        ) : filteredYachts && filteredYachts.length > 0 ? (
          <div className={styles.grid}>
            {filteredYachts.map((yacht) => (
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

