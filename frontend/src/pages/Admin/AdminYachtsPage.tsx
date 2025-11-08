import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import layoutStyles from './AdminLayout.module.css';
import { mediaApi, yachtApi } from '../../services/api';
import type { Yacht } from '../../types';

interface YachtFormState {
  name: string;
  capacity: string;
  pricePerHour: string;
  currency: string;
  length: string;
  buildYear: string;
  crew: string;
  description: string;
  featuredImage: string;
  gallery: string;
  amenities: string;
  availabilityStatus: Yacht['availabilityStatus'];
  category: string;
  minimumHours: string;
  bestSeller: boolean;
}

const initialFormState: YachtFormState = {
  name: '',
  capacity: '',
  pricePerHour: '',
  currency: 'AED',
  length: '',
  buildYear: '',
  crew: '',
  description: '',
  featuredImage: '',
  gallery: '',
  amenities: '',
  availabilityStatus: 'available',
  category: 'Normal Yacht',
  minimumHours: '2',
  bestSeller: false,
};

function splitList(value: string) {
  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AdminYachtsPage() {
  const [yachts, setYachts] = useState<Yacht[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<YachtFormState>(initialFormState);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingFeatured, setUploadingFeatured] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  const categoryOptions = [
    'Boat',
    'Mini Yacht',
    'Normal Yacht',
    'Standard Yacht',
    'VIP Yachts',
    'Luxury Mega Yachts',
  ];

  useEffect(() => {
    const fetchYachts = async () => {
      try {
        const data = await yachtApi.list();
        setYachts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load yachts');
      } finally {
        setLoading(false);
      }
    };

    fetchYachts();
  }, []);

  const resetForm = () => {
    setForm(initialFormState);
    setEditingId(null);
  };

  const populateForm = (yacht: Yacht) => {
    setForm({
      name: yacht.name,
      capacity: yacht.capacity.toString(),
      pricePerHour: yacht.pricePerHour?.toString() ?? '',
      currency: yacht.currency,
      length: yacht.length ?? '',
      buildYear: yacht.buildYear?.toString() ?? '',
      crew: yacht.crew ?? '',
      description: yacht.description,
      featuredImage: yacht.featuredImage ?? '',
      gallery: (yacht.gallery ?? []).join('\n'),
      amenities: (yacht.amenities ?? []).join(', '),
      availabilityStatus: yacht.availabilityStatus,
      category: yacht.category ?? 'Normal Yacht',
      minimumHours: yacht.minimumHours?.toString() ?? '2',
      bestSeller: yacht.bestSeller ?? false,
    });
  };

  const handleChange = (event: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = event.currentTarget;
    setError(null);

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm((prev) => ({ ...prev, [target.name]: target.checked }));
    } else {
      setForm((prev) => ({ ...prev, [target.name]: target.value }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      if (!form.name || !form.description) {
        throw new Error('Please provide a yacht name and description.');
      }
      const capacity = Number(form.capacity);
      if (!Number.isFinite(capacity) || capacity <= 0) {
        throw new Error('Capacity must be a positive number.');
      }

      const payload: Partial<Yacht> = {
        name: form.name.trim(),
        description: form.description.trim(),
        capacity,
        pricePerHour: Number(form.pricePerHour) || 0,
        currency: form.currency.trim() || 'AED',
        length: form.length.trim() || undefined,
        buildYear: form.buildYear ? Number(form.buildYear) : undefined,
        crew: form.crew.trim() || undefined,
        featuredImage: form.featuredImage.trim(),
        gallery: splitList(form.gallery),
        amenities: splitList(form.amenities),
        availabilityStatus: form.availabilityStatus,
        category: form.category,
        minimumHours: form.minimumHours ? Number(form.minimumHours) : undefined,
        bestSeller: form.bestSeller,
      };

      if (editingId) {
        const updated = await yachtApi.update(editingId, payload);
        setYachts((prev) => prev.map((item) => (item.id === editingId ? updated : item)));
      } else {
        const created = await yachtApi.create(payload);
        setYachts((prev) => [created, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add yacht');
    } finally {
      setSaving(false);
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

  const handleDelete = async (yacht: Yacht) => {
    if (!window.confirm(`Remove "${yacht.name}" from the fleet?`)) {
      return;
    }
    try {
      await yachtApi.remove(yacht.id);
      setYachts((prev) => prev.filter((item) => item.id !== yacht.id));
      if (editingId === yacht.id) {
        resetForm();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete yacht');
    }
  };

  const handleEdit = (yacht: Yacht) => {
    setEditingId(yacht.id);
    populateForm(yacht);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={layoutStyles.mainHeader}>
        <div>
          <h1 className={layoutStyles.mainTitle}>Yacht Collection</h1>
          <p className={layoutStyles.mainSubtitle}>
            Manage luxury yachts, pricing, and availability for charter experiences.
          </p>
        </div>
        {editingId ? (
          <button type="button" className={layoutStyles.ghostButton} onClick={resetForm}>
            Cancel editing
          </button>
        ) : null}
      </header>

      <section className={layoutStyles.content}>
        <div className={layoutStyles.sectionHeader}>
          <h2 className={layoutStyles.sectionTitle}>{editingId ? 'Edit yacht' : 'Add a yacht'}</h2>
        </div>

        <form className={layoutStyles.formGrid} onSubmit={handleSubmit}>
          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-name">
              Yacht name
            </label>
            <input
              id="yacht-name"
              name="name"
              className={layoutStyles.formInput}
              placeholder="Monte Carlo 60"
              value={form.name}
              onInput={handleChange}
              required
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-capacity">
              Capacity (guests)
            </label>
            <input
              id="yacht-capacity"
              name="capacity"
              className={layoutStyles.formInput}
              type="number"
              min={1}
              value={form.capacity}
              onInput={handleChange}
              required
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-price">
              Price per hour
            </label>
            <input
              id="yacht-price"
              name="pricePerHour"
              className={layoutStyles.formInput}
              type="number"
              min={0}
              value={form.pricePerHour}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-minimumHours">
              Minimum hours
            </label>
            <input
              id="yacht-minimumHours"
              name="minimumHours"
              className={layoutStyles.formInput}
              type="number"
              min={1}
              value={form.minimumHours}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-currency">
              Currency
            </label>
            <input
              id="yacht-currency"
              name="currency"
              className={layoutStyles.formInput}
              placeholder="AED"
              value={form.currency}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-category">
              Category
            </label>
            <select
              id="yacht-category"
              name="category"
              className={layoutStyles.formInput}
              value={form.category}
              onChange={handleChange}
            >
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-length">
              Length
            </label>
            <input
              id="yacht-length"
              name="length"
              className={layoutStyles.formInput}
              placeholder="60 ft / 19 m"
              value={form.length}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-buildYear">
              Build year
            </label>
            <input
              id="yacht-buildYear"
              name="buildYear"
              className={layoutStyles.formInput}
              type="number"
              placeholder="2022"
              value={form.buildYear}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-crew">
              Crew details
            </label>
            <input
              id="yacht-crew"
              name="crew"
              className={layoutStyles.formInput}
              placeholder="Captain + 2 crew"
              value={form.crew}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-availabilityStatus">
              Availability
            </label>
            <select
              id="yacht-availabilityStatus"
              name="availabilityStatus"
              className={layoutStyles.formInput}
              value={form.availabilityStatus}
              onChange={handleChange}
            >
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>

          <div className={layoutStyles.formGroup} style={{ gridColumn: '1 / -1' }}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-description">
              Description
            </label>
            <textarea
              id="yacht-description"
              name="description"
              className={layoutStyles.formTextarea}
              placeholder="Describe the yacht and onboard experience..."
              rows={5}
              value={form.description}
              onInput={handleChange}
              required
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-featuredImage">
              Featured image URL
            </label>
            <input
              id="yacht-featuredImage"
              name="featuredImage"
              className={layoutStyles.formInput}
              placeholder="https://..."
              value={form.featuredImage}
              onInput={handleChange}
            />
            <label className={layoutStyles.helperText} htmlFor="yacht-featured-upload">
              Or upload a new hero image
            </label>
            <input
              id="yacht-featured-upload"
              type="file"
              accept="image/*"
              onChange={handleFeaturedUpload}
              disabled={uploadingFeatured}
            />
            {form.featuredImage ? (
              <img
                src={form.featuredImage}
                alt="Yacht preview"
                style={{ marginTop: '0.75rem', borderRadius: '0.75rem', maxHeight: '160px', objectFit: 'cover' }}
              />
            ) : null}
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-gallery">
              Gallery image URLs
            </label>
            <textarea
              id="yacht-gallery"
              name="gallery"
              className={layoutStyles.formTextarea}
              placeholder="One URL per line"
              value={form.gallery}
              onInput={handleChange}
              rows={4}
            />
            <div className={layoutStyles.helperText} style={{ marginTop: '0.5rem' }}>
              Upload files to append them automatically.
            </div>
            <input
              id="yacht-gallery-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryUpload}
              disabled={uploadingGallery}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-amenities">
              Amenities (comma or new line)
            </label>
            <textarea
              id="yacht-amenities"
              name="amenities"
              className={layoutStyles.formTextarea}
              placeholder="Jacuzzi, Flybridge lounge, Sunbeds"
              value={form.amenities}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-bestSeller">
              Featured
            </label>
            <label className={layoutStyles.helperText} htmlFor="yacht-bestSeller">
              <input
                id="yacht-bestSeller"
                name="bestSeller"
                type="checkbox"
                checked={form.bestSeller}
                onChange={handleChange}
              />{' '}
              Mark as best seller yacht
            </label>
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="yacht-submit">
              &nbsp;
            </label>
            <button id="yacht-submit" type="submit" className={layoutStyles.primaryButton} disabled={saving}>
              {saving ? 'Saving…' : editingId ? 'Update yacht' : 'Save yacht'}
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
          <h2 className={layoutStyles.sectionTitle}>Fleet overview</h2>
          <span className={layoutStyles.helperText}>
            {yachts.length ? `${yachts.length} yachts` : 'No yachts added yet'}
          </span>
        </div>

        {loading ? (
          <div className={layoutStyles.emptyState}>Loading yachts…</div>
        ) : yachts.length === 0 ? (
          <div className={layoutStyles.emptyState}>Add yachts to showcase your fleet.</div>
        ) : (
          <table className={layoutStyles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Capacity</th>
                <th>Pricing</th>
                <th>Category</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {yachts.map((yacht) => (
                <tr key={yacht.id}>
                  <td>
                    <strong>{yacht.name}</strong>
                    {yacht.length && <div className={layoutStyles.muted}>{yacht.length}</div>}
                    {yacht.bestSeller ? <div className={layoutStyles.muted}>⭐ Best seller</div> : null}
                  </td>
                  <td>
                    {yacht.capacity} guests
                    {yacht.crew && <div className={layoutStyles.muted}>Crew: {yacht.crew}</div>}
                  </td>
                  <td>
                    {yacht.currency} {yacht.pricePerHour.toLocaleString()} / hour
                    {yacht.buildYear && <div className={layoutStyles.muted}>Built {yacht.buildYear}</div>}
                    {yacht.minimumHours && (
                      <div className={layoutStyles.muted}>Min. {yacht.minimumHours} hours</div>
                    )}
                  </td>
                  <td>{yacht.category ?? '—'}</td>
                  <td>
                    <span className={layoutStyles.badge}>{yacht.availabilityStatus}</span>
                  </td>
                  <td>
                    <div className={layoutStyles.tableActions}>
                      <button
                        type="button"
                        className={layoutStyles.secondaryButton}
                        onClick={() => handleEdit(yacht)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={layoutStyles.dangerButton}
                        onClick={() => handleDelete(yacht)}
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


