import { Link } from 'react-router-dom';
import { FaArrowRight, FaClock } from 'react-icons/fa';
import type { WaterSport } from '../../types';
import { formatCurrency } from '../../utils/format';
import styles from './Card.module.css';

interface WaterSportCardProps {
  activity: WaterSport;
}

export function WaterSportCard({ activity }: WaterSportCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={activity.featuredImage} alt={activity.name} loading="lazy" />
        {activity.duration ? (
          <span className={styles.badge}>
            <FaClock /> {activity.duration}
          </span>
        ) : null}
        {activity.bestSeller ? <span className={styles.ribbon}>Best Seller</span> : null}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{activity.name}</h3>
        <p className={styles.description}>{activity.description}</p>

        <div className={styles.price}>
          <span>From</span>
          <strong>{formatCurrency(activity.priceFrom, activity.currency)}</strong>
        </div>

        <Link className={styles.cta} to={`/contact?interest=${encodeURIComponent(activity.slug)}`}>
          Book Now <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}


