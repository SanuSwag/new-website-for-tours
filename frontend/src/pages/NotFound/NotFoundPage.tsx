import { Link } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';

export function NotFoundPage() {
  return (
    <Layout>
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Page Not Found</h1>
        <p style={{ marginBottom: '2rem' }}>
          The page you are looking for might have been removed or the link is incorrect.
        </p>
        <Link to="/">Return to Home</Link>
      </div>
    </Layout>
  );
}

