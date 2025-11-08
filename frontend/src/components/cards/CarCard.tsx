import { Link } from 'react-router-dom';
import { FaArrowRight, FaCarSide } from 'react-icons/fa';
import type { Car } from '../../types';
import { formatCurrency } from '../../utils/format';
import styles from './Card.module.css';

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={car.featuredImage} alt={car.name} loading="lazy" />
        <span className={styles.badge}>
          <FaCarSide /> {car.available ? 'Available' : 'Not Available'}
        </span>
        {car.bestSeller ? <span className={styles.ribbon}>Best Seller</span> : null}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{car.name}</h3>
        <p className={styles.description}>{car.description}</p>

        <div className={styles.price}>
          <span>Per Day</span>
          <strong>{formatCurrency(car.pricePerDay, car.currency)}</strong>
        </div>

        <Link className={styles.cta} to={`/cars/${car.slug}`}>
          View Car <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}

