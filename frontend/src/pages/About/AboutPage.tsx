import { Layout } from '../../components/layout/Layout';
import { SectionHeading } from '../../components/common/SectionHeading';
import styles from './AboutPage.module.css';
import { useContent } from '../../hooks/useContent';

export function AboutPage() {
  const { content } = useContent();

  const overviewParagraphs = (content['about.body.overview'] ?? '')
    .split('\n')
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const whyItems = (content['about.why.list'] ?? '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);

  const serviceAreas = (content['about.serviceAreas'] ?? '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);

  const yachtKeywords = (content['about.keywords.yachts.list'] ?? '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
  const tourKeywords = (content['about.keywords.tours.list'] ?? '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
  const travelKeywords = (content['about.keywords.travel.list'] ?? '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
  const summaryKeywords = (content['about.keywords.summary.list'] ?? '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <Layout>
      <SectionHeading
        eyebrow="About GoBlue Travels"
        title={content['about.heading.title']}
        subtitle={content['about.heading.subtitle']}
      />

      <div className={styles.layout}>
        <div className={styles.content}>
          {overviewParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 30)}>{paragraph}</p>
          ))}

          <div className={styles.highlight}>{content['about.body.yachts']}</div>

          <p>{content['about.body.tours']}</p>
          <p>{content['about.body.holidays']}</p>

          <div className={styles.serviceAreas}>
            <div className={styles.sectionTitle}>Service Locations</div>
            <ul>
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.card}>
            <div className={styles.sectionTitle}>{content['about.why.title']}</div>
            <ul className={styles.list}>
              {whyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={styles.card}>
            <div className={styles.sectionTitle}>{content['about.keywords.yachts.title']}</div>
            <div className={styles.tagGrid}>
              {yachtKeywords.map((keyword) => (
                <span key={keyword} className={styles.tag}>
                  {keyword}
                </span>
              ))}
            </div>

            <div className={styles.divider} />

            <div className={styles.sectionTitle}>{content['about.keywords.tours.title']}</div>
            <div className={styles.tagGrid}>
              {tourKeywords.map((keyword) => (
                <span key={keyword} className={styles.tag}>
                  {keyword}
                </span>
              ))}
            </div>

            <div className={styles.divider} />

            <div className={styles.sectionTitle}>{content['about.keywords.travel.title']}</div>
            <div className={styles.tagGrid}>
              {travelKeywords.map((keyword) => (
                <span key={keyword} className={styles.tag}>
                  {keyword}
                </span>
              ))}
            </div>

            <div className={styles.divider} />

            <div className={styles.sectionTitle}>{content['about.keywords.summary.title']}</div>
            <div className={styles.tagGrid}>
              {summaryKeywords.map((keyword) => (
                <span key={keyword} className={styles.tag}>
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.sectionTitle}>Speak to Our Concierge</div>
            <p>
              Call or WhatsApp us anytime for tailored itineraries, yacht availability, and same-day
              reservations.
            </p>
            <a className={styles.primaryButton} href={content['contact.whatsappLink']} target="_blank" rel="noreferrer">
              WhatsApp GoBlue
            </a>
            <a className={styles.secondaryButton} href={content['contact.phoneLink']}>
              Call {content['contact.phone']}
            </a>
            <a className={styles.linkButton} href={`mailto:${content['contact.email']}`}>
              {content['contact.email']}
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}

