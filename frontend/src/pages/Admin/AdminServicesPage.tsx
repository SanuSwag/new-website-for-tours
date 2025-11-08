import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import layoutStyles from './AdminLayout.module.css';
import { mediaApi, serviceApi } from '../../services/api';
import type { Service } from '../../types';

interface ServiceFormState {
  name: string;
  keywords: string;
  description: string;
  priceFrom: string;
  currency: string;
  duration: string;
  location: string;
  featuredImage: string;
  gallery: string;
  bestSeller: boolean;
}

const initialFormState: ServiceFormState = {
  name: '',
  keywords: '',
  description: '',
  priceFrom: '',
  currency: 'AED',
  duration: '',
  location: 'United Arab Emirates',
  featuredImage: '',
  gallery: '',
  bestSeller: false,
};

function splitList(value: string) {
  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceFormState>(initialFormState);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingFeatured, setUploadingFeatured] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await serviceApi.list();
        setServices(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load services');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const resetForm = () => {
    setForm(initialFormState);
    setEditingId(null);
  };

  const populateForm = (service: Service) => {
    setForm({
      name: service.name,
      keywords: (service.highlights ?? []).join(', '),
      description: service.description,
      priceFrom: service.priceFrom?.toString() ?? '',
      currency: service.currency,
      duration: service.duration ?? '',
      location: service.location ?? '',
      featuredImage: service.featuredImage ?? '',
      gallery: (service.gallery ?? []).join('\n'),
      bestSeller: service.bestSeller ?? false,
    });
  };

  const handleInputChange = (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.currentTarget;
    setError(null);
    setForm((prev) => ({ ...prev, [name]: value }));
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
        throw new Error('Please provide at least a service name and description.');
      }

      const payload: Partial<Service> = {
        name: form.name.trim(),
        description: form.description.trim(),
        shortDescription: form.description.trim().slice(0, 160),
        priceFrom: Number(form.priceFrom) || 0,
        currency: form.currency.trim() || 'AED',
        duration: form.duration.trim() || undefined,
        location: form.location.trim() || undefined,
        featuredImage: form.featuredImage.trim(),
        gallery: splitList(form.gallery),
        highlights: splitList(form.keywords),
        bestSeller: form.bestSeller,
      };

      if (editingId) {
        const updated = await serviceApi.update(editingId, payload);
        setServices((prev) => prev.map((item) => (item.id === editingId ? updated : item)));
      } else {
        const created = await serviceApi.create(payload);
        setServices((prev) => [created, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save service');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (service: Service) => {
    if (!window.confirm(`Remove "${service.name}" from services?`)) {
      return;
    }
    try {
      await serviceApi.remove(service.id);
      setServices((prev) => prev.filter((item) => item.id !== service.id));
      if (editingId === service.id) {
        resetForm();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete service');
    }
  };

  const handleEdit = (service: Service) => {
    setEditingId(service.id);
    populateForm(service);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={layoutStyles.mainHeader}>
        <div>
          <h1 className={layoutStyles.mainTitle}>Manage Services</h1>
          <p className={layoutStyles.mainSubtitle}>
            Add, edit, or curate signature experiences for guests.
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
          <h2 className={layoutStyles.sectionTitle}>
            {editingId ? 'Edit service' : 'Add a new service'}
          </h2>
          <span className={layoutStyles.helperText}>
            {editingId
              ? 'Update the details and publish to save changes.'
              : 'Complete the form to publish a new service.'}
          </span>
        </div>
        <form className={layoutStyles.formGrid} onSubmit={handleSubmit}>
          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-name">
              Service name
            </label>
            <input
              id="service-name"
              name="name"
              className={layoutStyles.formInput}
              placeholder="Desert Safari Platinum Experience"
              value={form.name}
              onInput={handleInputChange}
              required
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-keywords">
              Keywords (comma or new line)
            </label>
            <textarea
              id="service-keywords"
              name="keywords"
              className={layoutStyles.formTextarea}
              placeholder="luxury, vip, safari"
              value={form.keywords}
              onInput={handleInputChange}
            />
            <span className={layoutStyles.helperText}>Used as highlights on detail pages.</span>
          </div>

          <div className={layoutStyles.formGroup} style={{ gridColumn: '1 / -1' }}>
            <label className={layoutStyles.formLabel} htmlFor="service-description">
              Description
            </label>
            <textarea
              id="service-description"
              name="description"
              className={layoutStyles.formTextarea}
              placeholder="Describe the experience..."
              value={form.description}
              onInput={handleInputChange}
              required
              rows={5}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-priceFrom">
              Starting price
            </label>
            <input
              id="service-priceFrom"
              name="priceFrom"
              type="number"
              className={layoutStyles.formInput}
              placeholder="399"
              value={form.priceFrom}
              onInput={handleInputChange}
              min={0}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-currency">
              Currency
            </label>
            <input
              id="service-currency"
              name="currency"
              className={layoutStyles.formInput}
              placeholder="AED"
              value={form.currency}
              onInput={handleInputChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-duration">
              Duration
            </label>
            <input
              id="service-duration"
              name="duration"
              className={layoutStyles.formInput}
              placeholder="4 hours"
              value={form.duration}
              onInput={handleInputChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-location">
              Location
            </label>
            <input
              id="service-location"
              name="location"
              className={layoutStyles.formInput}
              placeholder="Dubai, United Arab Emirates"
              value={form.location}
              onInput={handleInputChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-bestSeller">
              Featured
            </label>
            <label className={layoutStyles.helperText} htmlFor="service-bestSeller">
              <input
                id="service-bestSeller"
                type="checkbox"
                checked={form.bestSeller}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, bestSeller: event.target.checked }))
                }
              />{' '}
              Mark as best seller highlight
            </label>
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-featuredImage">
              Featured image URL
            </label>
            <input
              id="service-featuredImage"
              name="featuredImage"
              className={layoutStyles.formInput}
              placeholder="https://..."
              value={form.featuredImage}
              onInput={handleInputChange}
            />
            <label className={layoutStyles.helperText} htmlFor="service-featured-upload">
              Or upload a new image
            </label>
            <input
              id="service-featured-upload"
              type="file"
              accept="image/*"
              onChange={handleFeaturedUpload}
              disabled={uploadingFeatured}
            />
            {form.featuredImage ? (
              <img
                src={form.featuredImage}
                alt="Featured preview"
                style={{ marginTop: '0.75rem', borderRadius: '0.75rem', maxHeight: '160px', objectFit: 'cover' }}
              />
            ) : null}
          </div>

          <div className={layoutStyles.formGroup} style={{ gridColumn: '1 / -1' }}>
            <label className={layoutStyles.formLabel} htmlFor="service-gallery">
              Gallery image URLs
            </label>
            <textarea
              id="service-gallery"
              name="gallery"
              className={layoutStyles.formTextarea}
              placeholder="Enter one image URL per line"
              value={form.gallery}
              onInput={handleInputChange}
              rows={4}
            />
            <div className={layoutStyles.helperText} style={{ marginTop: '0.5rem' }}>
              Upload files to append them automatically.
            </div>
            <input
              id="service-gallery-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryUpload}
              disabled={uploadingGallery}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="service-submit">
              &nbsp;
            </label>
            <button
              id="service-submit"
              type="submit"
              className={layoutStyles.primaryButton}
              disabled={saving}
            >
              {saving ? 'Saving…' : editingId ? 'Update service' : 'Publish service'}
            </button>
          </div>
        </form>
        {error && (
          <div role="alert" className={layoutStyles.alert} style={{ marginTop: '1.25rem' }}>
            {error}
          </div>
        )}
      </section>

      <section className={layoutStyles.content}>
        <div className={layoutStyles.sectionHeader}>
          <h2 className={layoutStyles.sectionTitle}>Current services</h2>
          <span className={layoutStyles.helperText}>
            {services.length ? `${services.length} total` : 'No services yet'}
          </span>
        </div>

        {loading ? (
          <div className={layoutStyles.emptyState}>Loading services…</div>
        ) : services.length === 0 ? (
          <div className={layoutStyles.emptyState}>Start by adding a new service above.</div>
        ) : (
          <table className={layoutStyles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Highlights</th>
                <th>Location</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <td>
                    <strong>{service.name}</strong>
                  </td>
                  <td>
                    {service.currency} {service.priceFrom.toLocaleString()}
                    {service.duration && <div className={layoutStyles.muted}>{service.duration}</div>}
                  </td>
                  <td>
                    <div className={layoutStyles.chipGroup}>
                      {(service.highlights ?? []).map((tag) => (
                        <span key={tag} className={layoutStyles.chip}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>{service.location ?? '—'}</td>
                  <td>
                    <div className={layoutStyles.tableActions}>
                      <button
                        type="button"
                        className={layoutStyles.secondaryButton}
                        onClick={() => handleEdit(service)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={layoutStyles.dangerButton}
                        onClick={() => handleDelete(service)}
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
