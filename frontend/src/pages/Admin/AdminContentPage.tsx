import { useEffect, useMemo, useState, type FormEvent } from 'react';
import layoutStyles from './AdminLayout.module.css';
import { useAsyncData } from '../../hooks/useAsyncData';
import { contentApi } from '../../services/api';
import defaultContent from '../../content/defaultContent';

type FieldType = 'text' | 'textarea';

interface FieldConfig {
  key: string;
  label: string;
  type?: FieldType;
  description?: string;
  rows?: number;
}

interface ContentGroup {
  id: string;
  title: string;
  description?: string;
  fields: FieldConfig[];
}

const contentGroups: ContentGroup[] = [
  {
    id: 'brand',
    title: 'Brand & Contact Details',
    description: 'Update the site-wide branding, contact information, and quick actions.',
    fields: [
      { key: 'brand.name', label: 'Brand Name' },
      { key: 'brand.tagline', label: 'Brand Tagline' },
      { key: 'contact.phone', label: 'Phone Number' },
      { key: 'contact.phoneLink', label: 'Phone Link (tel:)' },
      { key: 'contact.email', label: 'Email Address' },
      { key: 'contact.address', label: 'Primary Address', type: 'textarea', rows: 2 },
      {
        key: 'contact.whatsappLink',
        label: 'WhatsApp Link',
        description: 'Include the pre-filled message, e.g., https://wa.me/<number>?text=Hello',
      },
      { key: 'contact.whatsappLabel', label: 'WhatsApp Button Text' },
    ],
  },
  {
    id: 'homeHero',
    title: 'Homepage Hero',
    description: 'Control the headline copy and primary calls-to-action that visitors see first.',
    fields: [
      { key: 'home.hero.eyebrow', label: 'Hero Eyebrow' },
      { key: 'home.hero.title', label: 'Hero Title' },
      {
        key: 'home.hero.subtitle',
        label: 'Hero Subtitle',
        type: 'textarea',
        rows: 4,
        description: 'Appears beneath the title. Use sentences to highlight your value proposition.',
      },
      { key: 'home.hero.primaryLabel', label: 'Primary CTA Label' },
      { key: 'home.hero.primaryLink', label: 'Primary CTA Link' },
      { key: 'home.hero.secondaryLabel', label: 'Secondary CTA Label' },
      { key: 'home.hero.secondaryLink', label: 'Secondary CTA Link' },
    ],
  },
  {
    id: 'homeIntro',
    title: 'Homepage Intro Cards',
    description: 'Three cards displayed below the hero section with floating animations.',
    fields: [
      { key: 'home.intro.subtitle', label: 'Intro Subtitle', type: 'textarea', rows: 3 },
      { key: 'home.intro.card1.title', label: 'Card 1 Title' },
      { key: 'home.intro.card1.body', label: 'Card 1 Body', type: 'textarea', rows: 3 },
      { key: 'home.intro.card2.title', label: 'Card 2 Title' },
      { key: 'home.intro.card2.body', label: 'Card 2 Body', type: 'textarea', rows: 3 },
      { key: 'home.intro.card3.title', label: 'Card 3 Title' },
      { key: 'home.intro.card3.body', label: 'Card 3 Body', type: 'textarea', rows: 3 },
    ],
  },
  {
    id: 'homeSections',
    title: 'Homepage Sections',
    description: 'Update the highlights for services, yachts, cars, water sports, blog, and CTA banner.',
    fields: [
      { key: 'home.services.title', label: 'Services Section Title' },
      {
        key: 'home.services.subtitle',
        label: 'Services Section Subtitle',
        type: 'textarea',
        rows: 3,
      },
      { key: 'home.yachts.title', label: 'Yachts Section Title' },
      {
        key: 'home.yachts.subtitle',
        label: 'Yachts Section Subtitle',
        type: 'textarea',
        rows: 3,
      },
      { key: 'home.cars.title', label: 'Cars Section Title' },
      {
        key: 'home.cars.subtitle',
        label: 'Cars Section Subtitle',
        type: 'textarea',
        rows: 3,
      },
      {
        key: 'watersports.heading.title',
        label: 'Water Sports Heading Title',
      },
      {
        key: 'watersports.heading.subtitle',
        label: 'Water Sports Heading Subtitle',
        type: 'textarea',
        rows: 3,
      },
      { key: 'home.blog.title', label: 'Blog Section Title' },
      {
        key: 'home.blog.subtitle',
        label: 'Blog Section Subtitle',
        type: 'textarea',
        rows: 3,
      },
      { key: 'home.cta.title', label: 'CTA Banner Title' },
      {
        key: 'home.cta.subtitle',
        label: 'CTA Banner Subtitle',
        type: 'textarea',
        rows: 3,
      },
      { key: 'home.cta.primaryLabel', label: 'CTA Primary Label' },
      { key: 'home.cta.primaryLink', label: 'CTA Primary Link' },
      { key: 'home.cta.secondaryLabel', label: 'CTA Secondary Label' },
      { key: 'home.cta.secondaryLink', label: 'CTA Secondary Link' },
    ],
  },
  {
    id: 'about',
    title: 'About Page Content',
    description: 'Edit the detailed story, service areas, and reasons to choose GoBlue.',
    fields: [
      { key: 'about.heading.title', label: 'About Page Title' },
      {
        key: 'about.heading.subtitle',
        label: 'About Page Subtitle',
        type: 'textarea',
        rows: 3,
      },
      {
        key: 'about.body.overview',
        label: 'Overview',
        type: 'textarea',
        rows: 6,
        description: 'Use paragraphs separated by blank lines.',
      },
      {
        key: 'about.body.yachts',
        label: 'Yacht Focus Paragraph',
        type: 'textarea',
        rows: 4,
      },
      {
        key: 'about.body.tours',
        label: 'Tours & Sightseeing Paragraph',
        type: 'textarea',
        rows: 4,
      },
      {
        key: 'about.body.holidays',
        label: 'Travel & Holidays Paragraph',
        type: 'textarea',
        rows: 4,
      },
      {
        key: 'about.why.list',
        label: 'Why Choose List',
        type: 'textarea',
        rows: 4,
        description: 'Enter one bullet per line.',
      },
      {
        key: 'about.serviceAreas',
        label: 'Service Locations',
        type: 'textarea',
        rows: 4,
        description: 'Enter one location per line.',
      },
    ],
  },
  {
    id: 'keywords',
    title: 'SEO Keyword Blocks',
    description: 'Maintain keyword clusters for yachts, tours, and travel SEO optimisation.',
    fields: [
      {
        key: 'about.keywords.yachts.title',
        label: 'Yacht Keywords Heading',
      },
      {
        key: 'about.keywords.yachts.list',
        label: 'Yacht Keywords List',
        type: 'textarea',
        rows: 6,
        description: 'Enter one keyword per line.',
      },
      {
        key: 'about.keywords.tours.title',
        label: 'Tours Keywords Heading',
      },
      {
        key: 'about.keywords.tours.list',
        label: 'Tours Keywords List',
        type: 'textarea',
        rows: 6,
        description: 'Enter one keyword per line.',
      },
      {
        key: 'about.keywords.travel.title',
        label: 'Travel Keywords Heading',
      },
      {
        key: 'about.keywords.travel.list',
        label: 'Travel Keywords List',
        type: 'textarea',
        rows: 6,
        description: 'Enter one keyword per line.',
      },
      {
        key: 'about.keywords.summary.title',
        label: 'Summary Keywords Heading',
      },
      {
        key: 'about.keywords.summary.list',
        label: 'Summary Keywords List',
        type: 'textarea',
        rows: 6,
        description: 'Enter one keyword per line.',
      },
    ],
  },
  {
    id: 'footerSeo',
    title: 'Footer & SEO',
    description: 'Tweak the footer blurb and global meta keywords used for SEO.',
    fields: [
      {
        key: 'footer.description',
        label: 'Footer Description',
        type: 'textarea',
        rows: 3,
      },
      {
        key: 'seo.keywords',
        label: 'SEO Keywords (comma separated)',
        type: 'textarea',
        rows: 4,
      },
    ],
  },
];

export function AdminContentPage() {
  const [formState, setFormState] = useState<Record<string, string>>(defaultContent);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const contentState = useAsyncData(() => contentApi.get(), []);

  const mergedContent = useMemo(
    () => ({
      ...defaultContent,
      ...(contentState.data ?? {}),
    }),
    [contentState.data],
  );

  useEffect(() => {
    setFormState(mergedContent);
  }, [mergedContent]);

  const handleChange = (key: string, value: string) => {
    setLocalError(null);
    setFormState((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleResetField = (key: string) => {
    setFormState((prev) => ({
      ...prev,
      [key]: defaultContent[key] ?? '',
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setSaveMessage(null);
    setLocalError(null);
    try {
      await contentApi.update(formState);
      setSaveMessage('Content updated successfully.');
      await contentState.refetch();
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : 'Failed to save content.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <header className={layoutStyles.mainHeader}>
        <div>
          <h1 className={layoutStyles.mainTitle}>Site Content</h1>
          <p className={layoutStyles.mainSubtitle}>
            Manage the copy, CTAs, and SEO keywords displayed across the GoBlue Travels website.
          </p>
        </div>
        <button
          type="submit"
          form="admin-content-form"
          className={layoutStyles.primaryButton}
          disabled={saving}
        >
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </header>

      <form id="admin-content-form" onSubmit={handleSubmit} className={layoutStyles.content}>
        {contentState.loading ? (
          <div className={layoutStyles.emptyState}>Loading content…</div>
        ) : contentState.error ? (
          <div role="alert" className={layoutStyles.alert}>
            {contentState.error}
          </div>
        ) : (
          <>
            {localError ? (
              <div role="alert" className={layoutStyles.alert} style={{ marginBottom: '1.5rem' }}>
                {localError}
              </div>
            ) : null}
            {saveMessage ? (
              <div
                className={layoutStyles.alert}
                style={{
                  marginBottom: '1.5rem',
                  background: 'rgba(121, 211, 166, 0.18)',
                  borderColor: 'rgba(121, 211, 166, 0.45)',
                  color: '#9cf0c9',
                }}
              >
                {saveMessage}
              </div>
            ) : null}

            {contentGroups.map((group) => (
              <section key={group.id} style={{ marginBottom: '2.5rem' }}>
                <div className={layoutStyles.sectionHeader}>
                  <div>
                    <h2 className={layoutStyles.sectionTitle}>{group.title}</h2>
                    {group.description ? (
                      <p className={layoutStyles.helperText}>{group.description}</p>
                    ) : null}
                  </div>
                </div>
                <div className={layoutStyles.formGrid}>
                  {group.fields.map((field) => {
                    const value = formState[field.key] ?? '';
                    const isTextarea = field.type === 'textarea';
                    return (
                      <div
                        key={field.key}
                        className={layoutStyles.formGroup}
                        style={isTextarea ? { gridColumn: '1 / -1' } : undefined}
                      >
                        <label className={layoutStyles.formLabel} htmlFor={`${group.id}-${field.key}`}>
                          {field.label}
                        </label>
                        {isTextarea ? (
                          <textarea
                            id={`${group.id}-${field.key}`}
                            className={layoutStyles.formTextarea}
                            value={value}
                            onChange={(event) => handleChange(field.key, event.target.value)}
                            rows={field.rows ?? 4}
                          />
                        ) : (
                          <input
                            id={`${group.id}-${field.key}`}
                            className={layoutStyles.formInput}
                            value={value}
                            onChange={(event) => handleChange(field.key, event.target.value)}
                          />
                        )}
                        <div className={layoutStyles.fieldFooter}>
                          {field.description ? (
                            <span className={layoutStyles.helperText}>{field.description}</span>
                          ) : (
                            <span />
                          )}
                          <button
                            type="button"
                            className={layoutStyles.secondaryButton}
                            onClick={() => handleResetField(field.key)}
                          >
                            Use default
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </>
        )}
      </form>
    </>
  );
}
