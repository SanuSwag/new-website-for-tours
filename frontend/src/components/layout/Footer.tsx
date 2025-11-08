import { Link } from 'react-router-dom';
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from 'react-icons/fa';
import styles from './Footer.module.css';
import { useContent } from '../../hooks/useContent';
import logoWhite from '../../assets/logo-goblue-white.svg';

export function Footer() {
  const { content } = useContent();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <div className={styles.brandRow}>
            <img src={logoWhite} alt={content['brand.name']} className={styles.brandLogo} />
            <div>
              <div className={styles.brandName}>{content['brand.name']}</div>
              <div className={styles.brandTagline}>{content['brand.tagline']}</div>
            </div>
          </div>
          <p className={styles.description}>{content['footer.description']}</p>
        </div>

        <div>
          <div className={styles.columnTitle}>Quick Links</div>
          <Link className={styles.link} to="/services">
            Services
          </Link>
          <Link className={styles.link} to="/yachts">
            Yacht Rental
          </Link>
          <Link className={styles.link} to="/watersports">
            Water Sports
          </Link>
          <Link className={styles.link} to="/cars">
            Rent a Car
          </Link>
          <Link className={styles.link} to="/blog">
            Blog
          </Link>
        </div>

        <div>
          <div className={styles.columnTitle}>Contact</div>
          <div className={styles.contact}>
            <FaPhone />
            <a href={content['contact.phoneLink']} className={styles.link}>
              {content['contact.phone']}
            </a>
          </div>
          <div className={styles.contact}>
            <FaEnvelope />
            <a href={`mailto:${content['contact.email']}`} className={styles.link}>
              {content['contact.email']}
            </a>
          </div>
          <div className={styles.contact}>
            <FaMapMarkerAlt />
            <span>{content['contact.address']}</span>
          </div>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} {content['brand.name']}. All rights reserved.</span>
        <div className={styles.socials}>
          <a
            className={styles.socialLink}
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            className={styles.socialLink}
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            className={styles.socialLink}
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            <FaYoutube />
          </a>
        </div>
      </div>
    </footer>
  );
}

