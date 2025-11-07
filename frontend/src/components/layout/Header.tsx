import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import styles from './Header.module.css';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Our Services', path: '/services' },
  { label: 'Book a Yacht', path: '/yachts' },
  { label: 'Car Rental', path: '/cars' },
  { label: 'Contact', path: '/contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand} onClick={closeMenu}>
          <span className={styles.brandMark}>BH</span>
          Blue Horizon Travel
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
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className={`${styles.navLink} ${styles.cta}`}
            onClick={closeMenu}
          >
            Plan Your Trip
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

