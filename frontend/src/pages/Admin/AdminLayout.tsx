import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import styles from './AdminLayout.module.css';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const navLinks = [
  { to: '/admin/content', label: 'Site Content' },
  { to: '/admin/blog', label: 'Blog' },
  { to: '/admin/services', label: 'Services' },
  { to: '/admin/yachts', label: 'Yacht Rental' },
  { to: '/admin/watersports', label: 'Water Sports' },
  { to: '/admin/cars', label: 'Rent a Car' },
];

export function AdminLayout() {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);
  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  useEffect(() => {
    closeSidebar();
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
    closeSidebar();
  };

  return (
    <div className={styles.container}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.brand}>GoBlue Admin</div>
        <nav className={styles.navList}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  styles.navLink,
                  (isActive || location.pathname.startsWith(link.to)) && styles.navLinkActive,
                ]
                  .filter(Boolean)
                  .join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className={styles.logoutButton} onClick={handleLogout}>
          Log out
        </button>
      </aside>
      <main className={styles.main}>
        <div className={styles.mobileBar}>
          <button
            type="button"
            className={styles.mobileToggle}
            onClick={toggleSidebar}
            aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
          >
            Menu
          </button>
          <span className={styles.mobileBrand}>GoBlue Admin</span>
          <button type="button" className={styles.mobileLogout} onClick={handleLogout}>
            Log out
          </button>
        </div>
        <Outlet />
      </main>
      {sidebarOpen ? (
        <button
          type="button"
          className={styles.sidebarOverlay}
          aria-label="Close navigation overlay"
          onClick={closeSidebar}
        />
      ) : null}
    </div>
  );
}


