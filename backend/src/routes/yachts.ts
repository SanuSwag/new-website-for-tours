import { randomUUID } from 'crypto';
import express from 'express';
import type { Yacht } from '../types';
import { asyncHandler } from '../utils/asyncHandler';
import { readCollection, writeCollection } from '../utils/fileDb';
import { uniqueSlug } from '../utils/slugify';
import { requireAdmin } from '../middleware/requireAdmin';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const yachts = await readCollection<Yacht>('yachts');
    yachts.sort((a, b) => a.name.localeCompare(b.name));
    res.json({ data: yachts });
  }),
);

router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const yachts = await readCollection<Yacht>('yachts');
    const yacht = yachts.find((item) => item.slug === slug);
    if (!yacht) {
      res.status(404).json({ error: 'Yacht not found' });
      return;
    }
    res.json({ data: yacht });
  }),
);

router.post(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const incoming = req.body as Partial<Yacht>;

    if (!incoming.name || typeof incoming.capacity !== 'number' || !incoming.currency) {
      res.status(400).json({ error: 'Name, capacity and currency are required.' });
      return;
    }

    const yachts = await readCollection<Yacht>('yachts');
    const existingSlugs = new Set(yachts.map((item) => item.slug));

    const newYacht: Yacht = {
      id: incoming.id ?? `yacht-${randomUUID()}`,
      slug: incoming.slug ? uniqueSlug(incoming.slug, existingSlugs) : uniqueSlug(incoming.name, existingSlugs),
      name: incoming.name,
      capacity: incoming.capacity,
      pricePerHour: incoming.pricePerHour ?? 0,
      currency: incoming.currency,
      description: incoming.description ?? '',
      featuredImage: incoming.featuredImage ?? '',
      gallery: incoming.gallery ?? [],
      amenities: incoming.amenities ?? [],
      availabilityStatus: incoming.availabilityStatus ?? 'available',
      minimumHours: incoming.minimumHours ?? 2,
      category: incoming.category ?? 'Normal Yacht',
      bestSeller: incoming.bestSeller ?? false,
    };

    if (incoming.length !== undefined) {
      newYacht.length = incoming.length;
    }
    if (incoming.buildYear !== undefined) {
      newYacht.buildYear = incoming.buildYear;
    }
    if (incoming.crew !== undefined) {
      newYacht.crew = incoming.crew;
    }

    yachts.push(newYacht);
    await writeCollection('yachts', yachts);
    res.status(201).json({ data: newYacht });
  }),
);

router.put(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const updates = req.body as Partial<Yacht>;

    const yachts = await readCollection<Yacht>('yachts');
    const index = yachts.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Yacht not found' });
      return;
    }

    const existingSlugs = new Set(yachts.filter((item) => item.id !== id).map((item) => item.slug));
    const current = yachts[index]!;
    const nextSlug =
      updates.slug != null
        ? uniqueSlug(updates.slug, existingSlugs)
        : updates.name
        ? uniqueSlug(updates.name, existingSlugs)
        : current.slug;

    const sanitizedUpdates = Object.entries(updates).reduce<Partial<Yacht>>((acc, [key, value]) => {
      if (value !== undefined) {
        Object.assign(acc, { [key]: value });
      }
      return acc;
    }, {});

    const updated: Yacht = {
      ...current,
      ...sanitizedUpdates,
      slug: nextSlug,
      minimumHours:
        updates.minimumHours !== undefined ? updates.minimumHours : current.minimumHours ?? 2,
      category: updates.category ?? current.category ?? 'Normal Yacht',
      bestSeller:
        updates.bestSeller !== undefined ? updates.bestSeller : current.bestSeller ?? false,
    };

    yachts[index] = updated;
    await writeCollection('yachts', yachts);
    res.json({ data: updated });
  }),
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const yachts = await readCollection<Yacht>('yachts');
    const next = yachts.filter((item) => item.id !== id);
    if (next.length === yachts.length) {
      res.status(404).json({ error: 'Yacht not found' });
      return;
    }

    await writeCollection('yachts', next);
    res.status(204).send();
  }),
);

export default router;

