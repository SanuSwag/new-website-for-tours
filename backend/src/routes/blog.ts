import { randomUUID } from 'crypto';
import express from 'express';
import type { BlogPost } from '../types';
import { asyncHandler } from '../utils/asyncHandler';
import { readCollection, writeCollection } from '../utils/fileDb';
import { uniqueSlug } from '../utils/slugify';
import { requireAdmin } from '../middleware/requireAdmin';

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const posts = await readCollection<BlogPost>('blog');
    posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    res.json({ data: posts });
  }),
);

router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const posts = await readCollection<BlogPost>('blog');
    const post = posts.find((item) => item.slug === slug);
    if (!post) {
      res.status(404).json({ error: 'Blog post not found' });
      return;
    }
    res.json({ data: post });
  }),
);

router.post(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const incoming = req.body as Partial<BlogPost>;

    if (!incoming.title || !incoming.content) {
      res.status(400).json({ error: 'Title and content are required.' });
      return;
    }

    const posts = await readCollection<BlogPost>('blog');
    const existingSlugs = new Set(posts.map((item) => item.slug));

    const newPost: BlogPost = {
      id: incoming.id ?? `blog-${randomUUID()}`,
      slug: incoming.slug ? uniqueSlug(incoming.slug, existingSlugs) : uniqueSlug(incoming.title, existingSlugs),
      title: incoming.title,
      excerpt: incoming.excerpt ?? incoming.content.slice(0, 160),
      content: incoming.content,
      author: incoming.author ?? 'Blue Horizon Concierge',
      publishedAt: incoming.publishedAt ?? new Date().toISOString(),
      featuredImage: incoming.featuredImage ?? '',
      tags: incoming.tags ?? [],
    };

    posts.push(newPost);
    await writeCollection('blog', posts);
    res.status(201).json({ data: newPost });
  }),
);

router.put(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const updates = req.body as Partial<BlogPost>;

    const posts = await readCollection<BlogPost>('blog');
    const index = posts.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Blog post not found' });
      return;
    }

    const existingSlugs = new Set(posts.filter((item) => item.id !== id).map((item) => item.slug));
    const current = posts[index]!;
    const nextSlug =
      updates.slug != null
        ? uniqueSlug(updates.slug, existingSlugs)
        : updates.title
        ? uniqueSlug(updates.title, existingSlugs)
        : current.slug;

    const sanitizedUpdates = Object.entries(updates).reduce<Partial<BlogPost>>((acc, [key, value]) => {
      if (value !== undefined) {
        Object.assign(acc, { [key]: value });
      }
      return acc;
    }, {});

    const updated: BlogPost = {
      ...current,
      ...sanitizedUpdates,
      slug: nextSlug,
    };

    posts[index] = updated;
    await writeCollection('blog', posts);
    res.json({ data: updated });
  }),
);

router.delete(
  '/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const posts = await readCollection<BlogPost>('blog');
    const next = posts.filter((item) => item.id !== id);
    if (next.length === posts.length) {
      res.status(404).json({ error: 'Blog post not found' });
      return;
    }

    await writeCollection('blog', next);
    res.status(204).send();
  }),
);

export default router;

