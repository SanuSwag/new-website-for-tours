import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import layoutStyles from './AdminLayout.module.css';
import { mediaApi, waterSportApi } from '../../services/api';
import type { WaterSport } from '../../types';

interface WaterSportFormState {
  name: string;
  category: string;
  description: string;
  priceFrom: string;
  currency: string;
  duration: string;
  featuredImage: string;
  gallery: string;
  highlights: string;
  bestSeller: boolean;
}

const initialFormState: WaterSportFormState = {
  name: '',
  category: '',
  description: '',
  priceFrom: '',
  currency: 'AED',
  duration: '',
  featuredImage: '',
  gallery: '',
  highlights: '',
  bestSeller: false,
};

function splitList(value: string) {
  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AdminWaterSportsPage() {
  const [activities, setActivities] = useState<WaterSport[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<WaterSportFormState>(initialFormState);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingFeatured, setUploadingFeatured] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const data = await waterSportApi.list();
        setActivities(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load water sports');
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  const resetForm = () => {
    setForm(initialFormState);
    setEditingId(null);
  };

  const populateForm = (activity: WaterSport) => {
    setForm({
      name: activity.name,
      category: activity.category ?? '',
      description: activity.description,
      priceFrom: activity.priceFrom?.toString() ?? '',
      currency: activity.currency,
      duration: activity.duration ?? '',
      featuredImage: activity.featuredImage ?? '',
      gallery: (activity.gallery ?? []).join('\n'),
      highlights: (activity.highlights ?? []).join(', '),
      bestSeller: activity.bestSeller ?? false,
    });
  };

  const handleInputChange = (event: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = event.currentTarget;
    setError(null);

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm((prev) => ({ ...prev, [target.name]: target.checked }));
    } else {
      setForm((prev) => ({ ...prev, [target.name]: target.value }));
    }
  };

  const handleFeaturedUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) return;
    setUploadingFeatured(true);
    setError(null);
    try {
      const [uploaded] = await mediaApi.upload(event.target.files);
      if (uploaded) {
        setForm((prev) => ({ ...prev, featuredImage: uploaded.url }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingFeatured(false);
      event.target.value = '';
    }
  };

  const handleGalleryUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0) return;
    setUploadingGallery(true);
    setError(null);
    try {
      const uploaded = await mediaApi.upload(event.target.files);
      if (uploaded.length > 0) {
        const joined = uploaded.map((file) => file.url).join('\n');
        setForm((prev) => ({
          ...prev,
          gallery: prev.gallery ? `${prev.gallery}\n${joined}` : joined,
        }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gallery upload failed.');
    } finally {
      setUploadingGallery(false);
      event.target.value = '';
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      if (!form.name || !form.description) {
        throw new Error('Please provide a name and description.');
      }

      const payload: Partial<WaterSport> = {
        name: form.name.trim(),
        category: form.category.trim() || undefined,
        description: form.description.trim(),
        priceFrom: Number(form.priceFrom) || 0,
        currency: form.currency.trim() || 'AED',
        duration: form.duration.trim() || undefined,
        featuredImage: form.featuredImage.trim(),
        gallery: splitList(form.gallery),
        highlights: splitList(form.highlights),
        bestSeller: form.bestSeller,
      };

      if (editingId) {
        const updated = await waterSportApi.update(editingId, payload);
        setActivities((prev) => prev.map((item) => (item.id === editingId ? updated : item)));
      } else {
        const created = await waterSportApi.create(payload);
        setActivities((prev) => [created, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save water sport activity');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (activity: WaterSport) => {
    if (!window.confirm(`Remove "${activity.name}" from water sports?`)) {
      return;
    }
    try {
      await waterSportApi.remove(activity.id);
      setActivities((prev) => prev.filter((item) => item.id !== activity.id));
      if (editingId === activity.id) {
        resetForm();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete water sport');
    }
  };

  const handleEdit = (activity: WaterSport) => {
    setEditingId(activity.id);
    populateForm(activity);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={layoutStyles.mainHeader}>
        <div>
          <h1 className={layoutStyles.mainTitle}>Water Sports & Adventures</h1>
          <p className={layoutStyles.mainSubtitle}>Curate jet skis, flyboards and ocean thrills.</p>
        </div>
        {editingId ? (
          <button type="button" className={layoutStyles.ghostButton} onClick={resetForm}>
            Cancel editing
          </button>
        ) : null}
      </header>

      <section className={layoutStyles.content}>
        <div className={layoutStyles.sectionHeader}>
          <h2 className={layoutStyles.sectionTitle}>
            {editingId ? 'Edit water sport experience' : 'Add a water sport experience'}
          </h2>
        </div>

        <form className={layoutStyles.formGrid} onSubmit={handleSubmit}>
          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-name">
              Activity name
            </label>
            <input
              id="watersport-name"
              name="name"
              className={layoutStyles.formInput}
              placeholder="Premium Jet Ski Session"
              value={form.name}
              onInput={handleInputChange}
              required
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-category">
              Category
            </label>
            <input
              id="watersport-category"
              name="category"
              className={layoutStyles.formInput}
              placeholder="Jet Ski, Parasailing, Flyboard..."
              value={form.category}
              onInput={handleInputChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-priceFrom">
              Price from
            </label>
            <input
              id="watersport-priceFrom"
              name="priceFrom"
              className={layoutStyles.formInput}
              type="number"
              min={0}
              value={form.priceFrom}
              onInput={handleInputChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-currency">
              Currency
            </label>
            <input
              id="watersport-currency"
              name="currency"
              className={layoutStyles.formInput}
              placeholder="AED"
              value={form.currency}
              onInput={handleInputChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-duration">
              Duration
            </label>
            <input
              id="watersport-duration"
              name="duration"
              className={layoutStyles.formInput}
              placeholder="30 minutes"
              value={form.duration}
              onInput={handleInputChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-bestSeller">
              Featured
            </label>
            <label className={layoutStyles.helperText} htmlFor="watersport-bestSeller">
              <input
                id="watersport-bestSeller"
                name="bestSeller"
                type="checkbox"
                checked={form.bestSeller}
                onChange={handleInputChange}
              />{' '}
              Mark as best seller
            </label>
          </div>

          <div className={layoutStyles.formGroup} style={{ gridColumn: '1 / -1' }}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-description">
              Description
            </label>
            <textarea
              id="watersport-description"
              name="description"
              className={layoutStyles.formTextarea}
              placeholder="Describe the experience, meeting point and inclusions..."
              value={form.description}
              onInput={handleInputChange}
              required
              rows={4}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-featuredImage">
              Featured image URL
            </label>
            <input
              id="watersport-featuredImage"
              name="featuredImage"
              className={layoutStyles.formInput}
              placeholder="https://..."
              value={form.featuredImage}
              onInput={handleInputChange}
            />
            <label className={layoutStyles.helperText} htmlFor="watersport-featured-upload">
              Or upload a new hero image
            </label>
            <input
              id="watersport-featured-upload"
              type="file"
              accept="image/*"
              onChange={handleFeaturedUpload}
              disabled={uploadingFeatured}
            />
            {form.featuredImage ? (
              <img
                src={form.featuredImage}
                alt="Water sport preview"
                style={{ marginTop: '0.75rem', borderRadius: '0.75rem', maxHeight: '160px', objectFit: 'cover' }}
              />
            ) : null}
          </div>

          <div className={layoutStyles.formGroup} style={{ gridColumn: '1 / -1' }}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-gallery">
              Gallery image URLs
            </label>
            <textarea
              id="watersport-gallery"
              name="gallery"
              className={layoutStyles.formTextarea}
              placeholder="One URL per line"
              value={form.gallery}
              onInput={handleInputChange}
            />
            <div className={layoutStyles.helperText} style={{ marginTop: '0.5rem' }}>
              Upload files to append them automatically.
            </div>
            <input
              id="watersport-gallery-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryUpload}
              disabled={uploadingGallery}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-highlights">
              Highlights (comma or new line)
            </label>
            <textarea
              id="watersport-highlights"
              name="highlights"
              className={layoutStyles.formTextarea}
              placeholder="Expert guide, photo package..."
              value={form.highlights}
              onInput={handleInputChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="watersport-submit">
              &nbsp;
            </label>
            <button id="watersport-submit" type="submit" className={layoutStyles.primaryButton} disabled={saving}>
              {saving ? 'Saving…' : editingId ? 'Update experience' : 'Save experience'}
            </button>
          </div>
        </form>
        {error && (
          <div role="alert" className={layoutStyles.alert} style={{ marginTop: '1rem' }}>
            {error}
          </div>
        )}
      </section>

      <section className={layoutStyles.content}>
        <div className={layoutStyles.sectionHeader}>
          <h2 className={layoutStyles.sectionTitle}>Water sports catalogue</h2>
          <span className={layoutStyles.helperText}>
            {activities.length ? `${activities.length} experiences` : 'No experiences yet'}
          </span>
        </div>

        {loading ? (
          <div className={layoutStyles.emptyState}>Loading water sports…</div>
        ) : activities.length === 0 ? (
          <div className={layoutStyles.emptyState}>Add experiences to build your catalogue.</div>
        ) : (
          <table className={layoutStyles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Pricing</th>
                <th>Featured</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {[...activities]
                .sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false))
                .map((activity) => (
                  <tr key={activity.id}>
                    <td>
                      <strong>{activity.name}</strong>
                    </td>
                    <td>{activity.category ?? '—'}</td>
                    <td>
                      {activity.currency} {activity.priceFrom.toLocaleString()}
                      {activity.duration && <div className={layoutStyles.muted}>{activity.duration}</div>}
                    </td>
                    <td>{activity.bestSeller ? 'Yes' : '—'}</td>
                    <td>
                      <div className={layoutStyles.tableActions}>
                        <button
                          type="button"
                          className={layoutStyles.secondaryButton}
                          onClick={() => handleEdit(activity)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className={layoutStyles.dangerButton}
                          onClick={() => handleDelete(activity)}
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}

