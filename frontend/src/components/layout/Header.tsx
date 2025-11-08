import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import styles from './Header.module.css';
import { useContent } from '../../hooks/useContent';
import logoColor from '../../assets/logo-goblue-color.svg';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Services', path: '/services' },
  { label: 'Yacht Rental', path: '/yachts' },
  { label: 'Water Sports', path: '/watersports' },
  { label: 'Rent a Car', path: '/cars' },
  { label: 'Contact', path: '/contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { content } = useContent();

  const closeMenu = () => setMenuOpen(false);

  const primaryCtaLabel = content['home.hero.primaryLabel'];
  const primaryCtaLink = content['home.hero.primaryLink'];

  return (
    <header className={styles.header}>
      <div className={styles.overlay} />
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand} onClick={closeMenu}>
          <img src={logoColor} alt={content['brand.name']} className={styles.brandLogo} />
          <span className={styles.brandCopy}>
            <span className={styles.brandName}>{content['brand.name']}</span>
            <span className={styles.brandTagline}>{content['brand.tagline']}</span>
          </span>
        </NavLink>

        <button
          className={styles.toggle}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to={primaryCtaLink ?? '/contact'}
            className={`${styles.navLink} ${styles.cta}`}
            onClick={closeMenu}
          >
            {primaryCtaLabel ?? 'Plan Your Trip'}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

