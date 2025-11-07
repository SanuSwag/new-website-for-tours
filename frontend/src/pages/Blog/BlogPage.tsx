import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import { BlogCard } from '../../components/cards/BlogCard';
import { useAsyncData } from '../../hooks/useAsyncData';
import { blogApi } from '../../services/api';
import styles from './BlogPage.module.css';

export function BlogPage() {
  const { data: posts, loading, error } = useAsyncData(() => blogApi.list(), []);

  return (
    <Layout>
      <div className={styles.wrapper}>
        <SectionHeading
          eyebrow="Travel Stories"
          title="Inspiration & Insider Tips From Our Concierge Team"
          subtitle="Plan ahead with curated guides on the best attractions, seasonal highlights and luxury escapes in the UAE."
        />

        {loading ? (
          <div className={styles.state}>Loading articles...</div>
        ) : error ? (
          <div className={styles.state}>Unable to load blog posts at the moment.</div>
        ) : posts && posts.length > 0 ? (
          <div className={styles.grid}>
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className={styles.state}>New stories coming soon.</div>
        )}
      </div>
    </Layout>
  );
}

