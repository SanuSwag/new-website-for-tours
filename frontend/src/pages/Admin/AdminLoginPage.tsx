import { useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation, useNavigate, type Location } from 'react-router-dom';
import styles from './AdminLoginPage.module.css';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

export function AdminLoginPage() {
  const { login, loading, error, clearError } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearError();
    setLocalError(null);

    if (!username || !password) {
      setLocalError('Please enter both username and password');
      return;
    }

    try {
      await login(username, password);
      const redirectTo = (location.state as { from?: Location })?.from?.pathname ?? '/admin/services';
      navigate(redirectTo, { replace: true });
    } catch {
      setLocalError('Invalid username or password');
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.logo}>
          <span>Blue Horizon</span>
          <span>Admin Control Center</span>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              className={styles.input}
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className={styles.input}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {(localError || error) && <div className={styles.error}>{localError ?? error}</div>}

          <button type="submit" className={styles.submit} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className={styles.helper}>
          Use the credentials provided by your operations team to manage services, yachts, cars, and blogs.
        </p>

        <p className={styles.hint}>
          <span>Default login:</span>
          <span>admin / admin</span>
        </p>
      </div>
    </div>
  );
}


