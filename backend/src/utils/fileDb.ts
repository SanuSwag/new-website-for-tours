import { promises as fs } from 'fs';
import path from 'path';

type CollectionName = 'services' | 'yachts' | 'cars' | 'blog' | 'watersports';

const dataDir = path.resolve(__dirname, '..', '..', 'data');

const fileMap: Record<CollectionName, string> = {
  services: 'services.json',
  yachts: 'yachts.json',
  cars: 'cars.json',
  blog: 'blog.json',
  watersports: 'watersports.json',
};

async function ensureFileExists(filePath: string) {
  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, '[]', 'utf-8');
  }
}

export async function readCollection<T>(name: CollectionName): Promise<T[]> {
  const filePath = path.join(dataDir, fileMap[name]);
  await ensureFileExists(filePath);
  const raw = await fs.readFile(filePath, 'utf-8');
  try {
    const parsed = JSON.parse(raw) as T[];
    return parsed;
  } catch (err) {
    throw new Error(`Failed to parse data file ${filePath}: ${(err as Error).message}`);
  }
}

export async function writeCollection<T>(name: CollectionName, items: T[]): Promise<void> {
  const filePath = path.join(dataDir, fileMap[name]);
  await ensureFileExists(filePath);
  const payload = JSON.stringify(items, null, 2);
  await fs.writeFile(filePath, payload, 'utf-8');
}

export async function findBySlug<T extends { slug: string }>(
  name: CollectionName,
  slug: string,
): Promise<T | undefined> {
  const collection = await readCollection<T>(name);
  return collection.find((item) => item.slug === slug);
}

export async function findById<T extends { id: string }>(
  name: CollectionName,
  id: string,
): Promise<T | undefined> {
  const collection = await readCollection<T>(name);
  return collection.find((item) => item.id === id);
}

