export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[&]/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function uniqueSlug(base: string, existing: Set<string>) {
  let candidate = slugify(base);
  let counter = 1;
  while (existing.has(candidate)) {
    candidate = `${slugify(base)}-${counter}`;
    counter += 1;
  }
  return candidate;
}

