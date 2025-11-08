import { FaWhatsapp } from 'react-icons/fa';
import styles from './FloatingWhatsapp.module.css';
import { useContent } from '../../hooks/useContent';

export function FloatingWhatsapp() {
  const { content } = useContent();
  const whatsappLink = content['contact.whatsappLink'] ?? 'https://wa.me/+971561052958';
  const label = content['contact.whatsappLabel'] ?? 'WhatsApp Us';

  return (
    <a className={styles.button} href={whatsappLink} target="_blank" rel="noreferrer">
      <FaWhatsapp className={styles.icon} />
      {label}
    </a>
  );
}

