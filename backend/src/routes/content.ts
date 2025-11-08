import fs from 'fs/promises';
import path from 'path';
import express from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { requireAdmin } from '../middleware/requireAdmin';

const router = express.Router();

const CONTENT_PATH = path.resolve(__dirname, '..', '..', 'data', 'content.json');

async function readContent(): Promise<Record<string, string>> {
  try {
    const raw = await fs.readFile(CONTENT_PATH, 'utf-8');
    return JSON.parse(raw) as Record<string, string>;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return {};
    }
    throw error;
  }
}

async function writeContent(content: Record<string, string>): Promise<void> {
  await fs.mkdir(path.dirname(CONTENT_PATH), { recursive: true });
  await fs.writeFile(CONTENT_PATH, JSON.stringify(content, null, 2), 'utf-8');
}

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const content = await readContent();
    res.json({ data: content });
  }),
);

router.put(
  '/',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const incoming = req.body as Record<string, string>;
    await writeContent(incoming);
    res.json({ data: incoming });
  }),
);

export default router;


