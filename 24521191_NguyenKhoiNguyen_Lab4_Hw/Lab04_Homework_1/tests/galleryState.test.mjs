import test from 'node:test';
import assert from 'node:assert/strict';
import { PHOTOS } from '../src/gallery/galleryData.js';
import { normalizeCategory, filterPhotos, findPhoto, updatedSearchParams } from '../src/gallery/galleryState.js';

test('unknown category safely falls back to all', () => {
  assert.equal(normalizeCategory('invalid'), 'all');
  assert.equal(normalizeCategory('nature'), 'nature');
});
test('filter returns only matching category without modifying input', () => {
  const before = [...PHOTOS];
  const photos = filterPhotos(PHOTOS, 'nature');
  assert.equal(photos.length, 2);
  assert.ok(photos.every((p) => p.category === 'nature'));
  assert.deepEqual(PHOTOS, before);
});
test('findPhoto reports missing IDs safely', () => {
  assert.equal(findPhoto(PHOTOS,'p01')?.id,'p01');
  assert.equal(findPhoto(PHOTOS,'missing'),null);
});
test('opening lightbox preserves category query', () => {
  const current = new URLSearchParams('category=travel');
  const next = updatedSearchParams(current,{photoId:'p02'});
  assert.equal(next.get('category'),'travel');
  assert.equal(next.get('photoId'),'p02');
});
test('closing lightbox preserves category and removes only photoId', () => {
  const current = new URLSearchParams('category=technology&photoId=p03');
  const next = updatedSearchParams(current,{photoId:null});
  assert.equal(next.toString(),'category=technology');
});
test('all filter removes unnecessary category from URL', () => {
  const current = new URLSearchParams('category=nature&photoId=p01');
  const next = updatedSearchParams(current,{category:'all', photoId:null});
  assert.equal(next.toString(),'');
});
