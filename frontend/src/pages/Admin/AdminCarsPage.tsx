import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import layoutStyles from './AdminLayout.module.css';
import { carApi, mediaApi } from '../../services/api';
import type { Car } from '../../types';

interface CarFormState {
  name: string;
  brand: string;
  pricePerDay: string;
  currency: string;
  available: boolean;
  transmission: string;
  seats: string;
  description: string;
  featuredImage: string;
  gallery: string;
  features: string;
  bestSeller: boolean;
}

const initialFormState: CarFormState = {
  name: '',
  brand: '',
  pricePerDay: '',
  currency: 'AED',
  available: true,
  transmission: '',
  seats: '',
  description: '',
  featuredImage: '',
  gallery: '',
  features: '',
  bestSeller: false,
};

function splitList(value: string) {
  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function AdminCarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<CarFormState>(initialFormState);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingFeatured, setUploadingFeatured] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await carApi.list();
        setCars(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load cars');
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const handleChange = (
    event: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const target = event.currentTarget;
    const { name } = target;
    setError(null);

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setForm((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: target.value }));
    }
  };

  const resetForm = () => {
    setForm(initialFormState);
    setEditingId(null);
  };

  const populateForm = (car: Car) => {
    setForm({
      name: car.name,
      brand: car.brand ?? '',
      pricePerDay: car.pricePerDay?.toString() ?? '',
      currency: car.currency,
      available: car.available,
      transmission: car.transmission ?? '',
      seats: car.seats?.toString() ?? '',
      description: car.description,
      featuredImage: car.featuredImage ?? '',
      gallery: (car.gallery ?? []).join('\n'),
      features: (car.features ?? []).join(', '),
      bestSeller: car.bestSeller ?? false,
    });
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
        throw new Error('Please provide a car name and description.');
      }

      const payload: Partial<Car> = {
        name: form.name.trim(),
        brand: form.brand.trim() || undefined,
        pricePerDay: Number(form.pricePerDay) || 0,
        currency: form.currency.trim() || 'AED',
        available: form.available,
        transmission: form.transmission.trim() || undefined,
        seats: form.seats ? Number(form.seats) : undefined,
        description: form.description.trim(),
        featuredImage: form.featuredImage.trim(),
        gallery: splitList(form.gallery),
        features: splitList(form.features),
        bestSeller: form.bestSeller,
      };

      if (editingId) {
        const updated = await carApi.update(editingId, payload);
        setCars((prev) => prev.map((item) => (item.id === editingId ? updated : item)));
      } else {
        const created = await carApi.create(payload);
        setCars((prev) => [created, ...prev]);
      }

      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add car');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (car: Car) => {
    if (!window.confirm(`Remove "${car.name}" from the fleet?`)) {
      return;
    }
    try {
      await carApi.remove(car.id);
      setCars((prev) => prev.filter((item) => item.id !== car.id));
      if (editingId === car.id) {
        resetForm();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete car');
    }
  };

  const handleEdit = (car: Car) => {
    setEditingId(car.id);
    populateForm(car);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={layoutStyles.mainHeader}>
        <div>
          <h1 className={layoutStyles.mainTitle}>Luxury Car Fleet</h1>
          <p className={layoutStyles.mainSubtitle}>
            Control the cars available for rental, their pricing, and specs.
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
          <h2 className={layoutStyles.sectionTitle}>{editingId ? 'Edit car' : 'Add a car'}</h2>
        </div>

        <form className={layoutStyles.formGrid} onSubmit={handleSubmit}>
          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-name">
              Car name / model
            </label>
            <input
              id="car-name"
              name="name"
              className={layoutStyles.formInput}
              placeholder="Lamborghini Huracán EVO"
              value={form.name}
              onInput={handleChange}
              required
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-brand">
              Brand
            </label>
            <input
              id="car-brand"
              name="brand"
              className={layoutStyles.formInput}
              placeholder="Lamborghini"
              value={form.brand}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-price">
              Price per day
            </label>
            <input
              id="car-price"
              name="pricePerDay"
              className={layoutStyles.formInput}
              type="number"
              min={0}
              value={form.pricePerDay}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-currency">
              Currency
            </label>
            <input
              id="car-currency"
              name="currency"
              className={layoutStyles.formInput}
              placeholder="AED"
              value={form.currency}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-available">
              Availability
            </label>
            <label className={layoutStyles.helperText} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                id="car-available"
                name="available"
                type="checkbox"
                checked={form.available}
                onChange={handleChange}
              />
              Available for booking
            </label>
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-bestSeller">
              Featured
            </label>
            <label className={layoutStyles.helperText} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                id="car-bestSeller"
                name="bestSeller"
                type="checkbox"
                checked={form.bestSeller}
                onChange={handleChange}
              />
              Mark as best seller
            </label>
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-transmission">
              Transmission
            </label>
            <input
              id="car-transmission"
              name="transmission"
              className={layoutStyles.formInput}
              placeholder="Automatic"
              value={form.transmission}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-seats">
              Seats
            </label>
            <input
              id="car-seats"
              name="seats"
              className={layoutStyles.formInput}
              type="number"
              min={1}
              value={form.seats}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup} style={{ gridColumn: '1 / -1' }}>
            <label className={layoutStyles.formLabel} htmlFor="car-description">
              Description
            </label>
            <textarea
              id="car-description"
              name="description"
              className={layoutStyles.formTextarea}
              placeholder="Describe the driving experience, highlights, and inclusions..."
              rows={5}
              value={form.description}
              onInput={handleChange}
              required
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-featuredImage">
              Featured image URL
            </label>
            <input
              id="car-featuredImage"
              name="featuredImage"
              className={layoutStyles.formInput}
              placeholder="https://..."
              value={form.featuredImage}
              onInput={handleChange}
            />
            <label className={layoutStyles.helperText} htmlFor="car-featured-upload">
              Or upload a new hero image
            </label>
            <input
              id="car-featured-upload"
              type="file"
              accept="image/*"
              onChange={handleFeaturedUpload}
              disabled={uploadingFeatured}
            />
            {form.featuredImage ? (
              <img
                src={form.featuredImage}
                alt="Car preview"
                style={{ marginTop: '0.75rem', borderRadius: '0.75rem', maxHeight: '160px', objectFit: 'cover' }}
              />
            ) : null}
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-gallery">
              Gallery image URLs
            </label>
            <textarea
              id="car-gallery"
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
              id="car-gallery-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryUpload}
              disabled={uploadingGallery}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-features">
              Features (comma or new line)
            </label>
            <textarea
              id="car-features"
              name="features"
              className={layoutStyles.formTextarea}
              placeholder="Soft-close doors, Apple CarPlay, Carbon fibre interior"
              value={form.features}
              onInput={handleChange}
            />
          </div>

          <div className={layoutStyles.formGroup}>
            <label className={layoutStyles.formLabel} htmlFor="car-submit">
              &nbsp;
            </label>
            <button id="car-submit" type="submit" className={layoutStyles.primaryButton} disabled={saving}>
              {saving ? 'Saving…' : editingId ? 'Update car' : 'Save car'}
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
          <h2 className={layoutStyles.sectionTitle}>Cars in fleet</h2>
          <span className={layoutStyles.helperText}>
            {cars.length ? `${cars.length} vehicles` : 'No cars listed yet'}
          </span>
        </div>

        {loading ? (
          <div className={layoutStyles.emptyState}>Loading cars…</div>
        ) : cars.length === 0 ? (
          <div className={layoutStyles.emptyState}>Add cars to make them available for rental.</div>
        ) : (
          <table className={layoutStyles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Pricing</th>
                <th>Transmission</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {cars.map((car) => (
                <tr key={car.id}>
                  <td>
                    <strong>{car.name}</strong>
                    {car.brand && <div className={layoutStyles.muted}>{car.brand}</div>}
                  </td>
                  <td>
                    {car.currency} {car.pricePerDay.toLocaleString()} / day
                    {car.seats && <div className={layoutStyles.muted}>{car.seats} seats</div>}
                  </td>
                  <td>{car.transmission ?? '—'}</td>
                  <td>
                    <span className={layoutStyles.badge}>{car.available ? 'Available' : 'Unavailable'}</span>
                  </td>
                  <td>
                    <div className={layoutStyles.tableActions}>
                      <button
                        type="button"
                        className={layoutStyles.secondaryButton}
                        onClick={() => handleEdit(car)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={layoutStyles.dangerButton}
                        onClick={() => handleDelete(car)}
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


