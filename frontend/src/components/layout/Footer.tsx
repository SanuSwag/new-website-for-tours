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

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <div className={styles.brand}>Blue Horizon Travel</div>
          <p className={styles.description}>
            Premium tours, curated yacht experiences, and luxury car rentals
            across the UAE. Tailored journeys with impeccable service, every
            time.
          </p>
        </div>

        <div>
          <div className={styles.columnTitle}>Quick Links</div>
          <Link className={styles.link} to="/services">
            Our Services
          </Link>
          <Link className={styles.link} to="/yachts">
            Book a Yacht
          </Link>
          <Link className={styles.link} to="/cars">
            Luxury Car Fleet
          </Link>
          <Link className={styles.link} to="/blog">
            Travel Blog
          </Link>
        </div>

        <div>
          <div className={styles.columnTitle}>Contact</div>
          <div className={styles.contact}>
            <FaPhone />
            <a href="tel:+971505785164" className={styles.link}>
              +971 50 578 5164
            </a>
          </div>
          <div className={styles.contact}>
            <FaEnvelope />
            <a href="mailto:hello@bluehorizontravel.com" className={styles.link}>
              hello@bluehorizontravel.com
            </a>
          </div>
          <div className={styles.contact}>
            <FaMapMarkerAlt />
            <span>Dubai Marina, Dubai, UAE</span>
          </div>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Blue Horizon Travel. All rights reserved.</span>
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

