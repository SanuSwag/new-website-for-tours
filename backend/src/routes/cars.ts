import { randomUUID } from 'crypto';
import express from 'express';
import type { Car } from '../types';
import { asyncHandler } from '../utils/asyncHandler';
import { readCollection, writeCollection } from '../utils/fileDb';
import { uniqueSlug } from '../utils/slugify';
import { requireAdmin } from '../middleware/requireAdmin';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const cars = await readCollection<Car>('cars');
    cars.sort((a, b) => a.name.localeCompare(b.name));
    res.json({ data: cars });
  }),
);

router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const cars = await readCollection<Car>('cars');
    const car = cars.find((item) => item.slug === slug);
    if (!car) {
      res.status(404).json({ error: 'Car not found' });
      return;
    }
    res.json({ data: car });
  }),
);

router.post(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const incoming = req.body as Partial<Car>;

    if (!incoming.name || !incoming.currency) {
      res.status(400).json({ error: 'Name and currency are required.' });
      return;
    }

    const cars = await readCollection<Car>('cars');
    const existingSlugs = new Set(cars.map((item) => item.slug));

    const newCar: Car = {
      id: incoming.id ?? `car-${randomUUID()}`,
      slug: incoming.slug ? uniqueSlug(incoming.slug, existingSlugs) : uniqueSlug(incoming.name, existingSlugs),
      name: incoming.name,
      pricePerDay: incoming.pricePerDay ?? 0,
      currency: incoming.currency,
      available: incoming.available ?? true,
      description: incoming.description ?? '',
      featuredImage: incoming.featuredImage ?? '',
      gallery: incoming.gallery ?? [],
      features: incoming.features ?? [],
      bestSeller: incoming.bestSeller ?? false,
    };

    if (incoming.brand !== undefined) {
      newCar.brand = incoming.brand;
    }
    if (incoming.transmission !== undefined) {
      newCar.transmission = incoming.transmission;
    }
    if (incoming.seats !== undefined) {
      newCar.seats = incoming.seats;
    }

    cars.push(newCar);
    await writeCollection('cars', cars);
    res.status(201).json({ data: newCar });
  }),
);

router.put(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const updates = req.body as Partial<Car>;

    const cars = await readCollection<Car>('cars');
    const index = cars.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Car not found' });
      return;
    }

    const existingSlugs = new Set(cars.filter((item) => item.id !== id).map((item) => item.slug));
    const current = cars[index]!;
    const nextSlug =
      updates.slug != null
        ? uniqueSlug(updates.slug, existingSlugs)
        : updates.name
        ? uniqueSlug(updates.name, existingSlugs)
        : current.slug;

    const sanitizedUpdates = Object.entries(updates).reduce<Partial<Car>>((acc, [key, value]) => {
      if (value !== undefined) {
        Object.assign(acc, { [key]: value });
      }
      return acc;
    }, {});

    const updated: Car = {
      ...current,
      ...sanitizedUpdates,
      slug: nextSlug,
      bestSeller:
        updates.bestSeller !== undefined ? updates.bestSeller : current.bestSeller ?? false,
    };

    cars[index] = updated;
    await writeCollection('cars', cars);
    res.json({ data: updated });
  }),
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const cars = await readCollection<Car>('cars');
    const next = cars.filter((item) => item.id !== id);
    if (next.length === cars.length) {
      res.status(404).json({ error: 'Car not found' });
      return;
    }

    await writeCollection('cars', next);
    res.status(204).send();
  }),
);

export default router;

