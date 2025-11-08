import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import type { Service } from '../../types';
import { formatCurrency } from '../../utils/format';
import styles from './Card.module.css';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src={service.featuredImage}
          alt={service.name}
          loading="lazy"
        />
        {service.duration ? <span className={styles.badge}>{service.duration}</span> : null}
        {service.bestSeller ? <span className={styles.ribbon}>Best Seller</span> : null}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{service.name}</h3>
        <p className={styles.description}>{service.shortDescription}</p>

        <div className={styles.price}>
          <span>From</span>
          <strong>{formatCurrency(service.priceFrom, service.currency)}</strong>
        </div>

        <Link className={styles.cta} to={`/services/${service.slug}`}>
          View Details <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}

