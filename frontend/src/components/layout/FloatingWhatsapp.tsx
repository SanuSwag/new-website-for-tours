import { FaWhatsapp } from 'react-icons/fa';
import styles from './FloatingWhatsapp.module.css';

const WHATSAPP_URL = 'https://wa.me/+971505785164?text=Hello%20Blue%20Horizon%20Travel!';

export function FloatingWhatsapp() {
  return (
    <a
      className={styles.button}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
    >
      <FaWhatsapp className={styles.icon} />
      WhatsApp Us
    </a>
  );
}

