import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import type { BlogPost } from '../../types';
import { formatDate } from '../../utils/format';
import styles from './Card.module.css';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={post.featuredImage} alt={post.title} loading="lazy" />
        <span className={styles.badge}>{formatDate(post.publishedAt)}</span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.description}>{post.excerpt}</p>
        <Link className={styles.cta} to={`/blog/${post.slug}`}>
          Read Article <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}

