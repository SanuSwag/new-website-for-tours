import { randomUUID } from 'crypto';
import express from 'express';
import type { WaterSport } from '../types';
import { asyncHandler } from '../utils/asyncHandler';
import { readCollection, writeCollection } from '../utils/fileDb';
import { uniqueSlug } from '../utils/slugify';
import { requireAdmin } from '../middleware/requireAdmin';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const activities = await readCollection<WaterSport>('watersports');
    activities.sort((a, b) => a.name.localeCompare(b.name));
    res.json({ data: activities });
  }),
);

router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const activities = await readCollection<WaterSport>('watersports');
    const activity = activities.find((item) => item.slug === slug);
    if (!activity) {
      res.status(404).json({ error: 'Activity not found' });
      return;
    }
    res.json({ data: activity });
  }),
);

router.post(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const incoming = req.body as Partial<WaterSport>;

    if (!incoming.name || !incoming.description || !incoming.currency) {
      res.status(400).json({ error: 'Name, description and currency are required.' });
      return;
    }

    const activities = await readCollection<WaterSport>('watersports');
    const existingSlugs = new Set(activities.map((item) => item.slug));

    const newActivity: WaterSport = {
      id: incoming.id ?? `ws-${randomUUID()}`,
      slug: incoming.slug
        ? uniqueSlug(incoming.slug, existingSlugs)
        : uniqueSlug(incoming.name, existingSlugs),
      name: incoming.name,
      description: incoming.description,
      priceFrom: incoming.priceFrom ?? 0,
      currency: incoming.currency,
      featuredImage: incoming.featuredImage ?? '',
      gallery: incoming.gallery ?? [],
      highlights: incoming.highlights ?? [],
      bestSeller: incoming.bestSeller ?? false,
    };

    if (incoming.duration) {
      newActivity.duration = incoming.duration;
    }
    if (incoming.category) {
      newActivity.category = incoming.category;
    }

    activities.push(newActivity);
    await writeCollection('watersports', activities);
    res.status(201).json({ data: newActivity });
  }),
);

router.put(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const updates = req.body as Partial<WaterSport>;

    const activities = await readCollection<WaterSport>('watersports');
    const index = activities.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Activity not found' });
      return;
    }

    const existingSlugs = new Set(activities.filter((item) => item.id !== id).map((item) => item.slug));
    const current = activities[index]!;
    const nextSlug =
      updates.slug != null
        ? uniqueSlug(updates.slug, existingSlugs)
        : updates.name
        ? uniqueSlug(updates.name, existingSlugs)
        : current.slug;

    const sanitizedUpdates = Object.entries(updates).reduce<Partial<WaterSport>>((acc, [key, value]) => {
      if (value !== undefined) {
        Object.assign(acc, { [key]: value });
      }
      return acc;
    }, {});

    const updated: WaterSport = {
      ...current,
      ...sanitizedUpdates,
      slug: nextSlug,
      bestSeller:
        updates.bestSeller !== undefined ? updates.bestSeller : current.bestSeller ?? false,
    };

    activities[index] = updated;
    await writeCollection('watersports', activities);
    res.json({ data: updated });
  }),
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const activities = await readCollection<WaterSport>('watersports');
    const next = activities.filter((item) => item.id !== id);
    if (next.length === activities.length) {
      res.status(404).json({ error: 'Activity not found' });
      return;
    }

    await writeCollection('watersports', next);
    res.status(204).send();
  }),
);

export default router;


