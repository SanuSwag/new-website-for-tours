import { useParams } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';
import { useAsyncData } from '../../hooks/useAsyncData';
import { blogApi } from '../../services/api';
import { formatDate } from '../../utils/format';
import styles from './BlogDetailPage.module.css';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, loading, error } = useAsyncData(
    () => (slug ? blogApi.getBySlug(slug) : Promise.reject(new Error('Missing slug'))),
    [slug],
  );

  if (!slug) {
    return (
      <Layout>
        <div className={styles.state}>Missing article reference.</div>
      </Layout>
    );
  }

  if (loading) {
    return (
      <Layout>
        <div className={styles.state}>Loading article...</div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className={styles.state}>We could not find this article.</div>
      </Layout>
    );
  }

  const paragraphs = post.content.split('\n').filter(Boolean);

  return (
    <Layout>
      <div className={styles.wrapper}>
        <div className={styles.hero}>
          <img src={post.featuredImage} alt={post.title} />
          <div className={styles.heroOverlay}>
            <span className={styles.postEyebrow}>Travel Insights</span>
            <h1 className={styles.postTitle}>{post.title}</h1>
            <div className={styles.meta}>
              <span>{formatDate(post.publishedAt)}</span>
              {post.author ? <span>By {post.author}</span> : null}
            </div>
          </div>
        </div>

        <div className={styles.content}>
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {post.tags && post.tags.length > 0 ? (
            <div className={styles.tags}>
              {post.tags.map((tag) => (
                <span className={styles.tag} key={tag}>
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </Layout>
  );
}

