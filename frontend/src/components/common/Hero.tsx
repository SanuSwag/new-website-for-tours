import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

interface HeroAction {
  label: string;
  to: string;
  external?: boolean;
}

interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: HeroAction;
  secondaryCta?: HeroAction;
}

const renderAction = (action: HeroAction | undefined, variant: 'primary' | 'secondary') => {
  if (!action) return null;

  const className = variant === 'primary' ? styles.primaryCta : styles.secondaryCta;

  if (action.external) {
    return (
      <a className={className} href={action.to} target="_blank" rel="noreferrer">
        {action.label}
      </a>
    );
  }

  return (
    <Link className={className} to={action.to}>
      {action.label}
    </Link>
  );
};

export function Hero({ eyebrow, title, subtitle, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.background} />
      <div className={styles.overlay} />
      <div className={styles.content}>
        {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
        <h1 className={styles.title}>{title}</h1>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        {(primaryCta ?? secondaryCta) && (
          <div className={styles.ctaGroup}>
            {renderAction(primaryCta, 'primary')}
            {renderAction(secondaryCta, 'secondary')}
          </div>
        )}
      </div>
    </section>
  );
}

