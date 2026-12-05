import { CATEGORIES } from './galleryData.js';

export function normalizeCategory(raw) {
  return CATEGORIES.includes(raw) ? raw : 'all';
}

export function filterPhotos(photos, category) {
  return normalizeCategory(category) === 'all'
    ? photos
    : photos.filter((photo) => photo.category === category);
}

export function findPhoto(photos, id) {
  return photos.find((photo) => photo.id === id) ?? null;
}

export function updatedSearchParams(previous, changes) {
  const next = new URLSearchParams(previous);
  Object.entries(changes).forEach(([key, value]) => {
    if (value === '' || value === null || value === undefined || (key === 'category' && value === 'all')) {
      next.delete(key);
    } else {
      next.set(key, String(value));
    }
  });
  return next;
}
