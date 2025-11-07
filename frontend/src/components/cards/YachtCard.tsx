import { Link } from 'react-router-dom';
import { FaArrowRight, FaUsers } from 'react-icons/fa';
import type { Yacht } from '../../types';
import { formatCurrency } from '../../utils/format';
import styles from './Card.module.css';

interface YachtCardProps {
  yacht: Yacht;
}

export function YachtCard({ yacht }: YachtCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src={yacht.featuredImage}
          alt={yacht.name}
          loading="lazy"
        />
        <span className={styles.badge}>
          <FaUsers /> {yacht.capacity} Guests
        </span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{yacht.name}</h3>
        <p className={styles.description}>{yacht.description}</p>

        <div className={styles.price}>
          <span>Per Hour</span>
          <strong>{formatCurrency(yacht.pricePerHour, yacht.currency)}</strong>
        </div>

        <Link className={styles.cta} to={`/yachts/${yacht.slug}`}>
          View Yacht <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}

