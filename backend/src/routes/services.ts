import { randomUUID } from 'crypto';
import express from 'express';
import type { Service } from '../types';
import { asyncHandler } from '../utils/asyncHandler';
import { readCollection, writeCollection } from '../utils/fileDb';
import { uniqueSlug } from '../utils/slugify';
import { requireAdmin } from '../middleware/requireAdmin';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const services = await readCollection<Service>('services');
    services.sort((a, b) => a.name.localeCompare(b.name));
    res.json({ data: services });
  }),
);

router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const services = await readCollection<Service>('services');
    const service = services.find((item) => item.slug === slug);
    if (!service) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }
    res.json({ data: service });
  }),
);

router.post(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const incoming = req.body as Partial<Service>;

    if (!incoming.name || !incoming.description || !incoming.currency) {
      res.status(400).json({ error: 'Name, description and currency are required.' });
      return;
    }

    const services = await readCollection<Service>('services');
    const existingSlugs = new Set(services.map((item) => item.slug));

    const newService: Service = {
      id: incoming.id ?? `svc-${randomUUID()}`,
      slug: incoming.slug
        ? uniqueSlug(incoming.slug, existingSlugs)
        : uniqueSlug(incoming.name, existingSlugs),
      name: incoming.name,
      location: incoming.location ?? 'United Arab Emirates',
      shortDescription: incoming.shortDescription ?? incoming.description.slice(0, 140),
      description: incoming.description,
      priceFrom: incoming.priceFrom ?? 0,
      currency: incoming.currency,
      featuredImage: incoming.featuredImage ?? '',
      gallery: incoming.gallery ?? [],
      highlights: incoming.highlights ?? [],
      bestSeller: incoming.bestSeller ?? false,
    };

    if (incoming.duration !== undefined) {
      newService.duration = incoming.duration;
    }
    if (incoming.category !== undefined) {
      newService.category = incoming.category;
    }

    services.push(newService);
    await writeCollection('services', services);
    res.status(201).json({ data: newService });
  }),
);

router.put(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const updates = req.body as Partial<Service>;

    const services = await readCollection<Service>('services');
    const index = services.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }

    const existingSlugs = new Set(services.filter((item) => item.id !== id).map((item) => item.slug));
    const current = services[index]!;
    const nextSlug =
      updates.slug != null
        ? uniqueSlug(updates.slug, existingSlugs)
        : updates.name
        ? uniqueSlug(updates.name, existingSlugs)
        : current.slug;

    const sanitizedUpdates = Object.entries(updates).reduce<Partial<Service>>((acc, [key, value]) => {
      if (value !== undefined) {
        Object.assign(acc, { [key]: value });
      }
      return acc;
    }, {});

    const updated: Service = {
      ...current,
      ...sanitizedUpdates,
      slug: nextSlug,
      bestSeller:
        updates.bestSeller !== undefined
          ? updates.bestSeller
          : current.bestSeller ?? false,
    };

    services[index] = updated;
    await writeCollection('services', services);
    res.json({ data: updated });
  }),
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const services = await readCollection<Service>('services');
    const next = services.filter((item) => item.id !== id);
    if (next.length === services.length) {
      res.status(404).json({ error: 'Service not found' });
      return;
    }

    await writeCollection('services', next);
    res.status(204).send();
  }),
);

export default router;

