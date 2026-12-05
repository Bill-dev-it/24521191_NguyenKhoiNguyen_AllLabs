import { useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router';
import { CATEGORIES, PHOTOS } from './galleryData.js';
import { filterPhotos, findPhoto, normalizeCategory, updatedSearchParams } from './galleryState.js';
import './gallery.css';

export default function PhotoGalleryLayout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = normalizeCategory(searchParams.get('category'));
  const photoId = searchParams.get('photoId');
  const selected = findPhoto(PHOTOS, photoId);
  const visiblePhotos = useMemo(() => filterPhotos(PHOTOS, category), [category]);
  const dialogRef = useRef(null);
  const previousTriggerRef = useRef(null);
  const cardButtonRefs = useRef(new Map());

  function setCategory(nextCategory) {
    setSearchParams((prev) => updatedSearchParams(prev, { category: nextCategory, photoId: null }));
  }

  function openPhoto(photo) {
    previousTriggerRef.current = photo.id;
    setSearchParams((prev) => updatedSearchParams(prev, { photoId: photo.id }));
  }

  function clearPhotoId() {
    setSearchParams((prev) => {
      if (!prev.has('photoId')) return prev;
      return updatedSearchParams(prev, { photoId: null });
    }, { replace: true });
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  useEffect(() => {
    if (photoId) return undefined;
    const lastId = previousTriggerRef.current;
    if (!lastId) return undefined;
    // Restore focus after close/Back while respecting route transitions.
    const id = requestAnimationFrame(() => {
      const button = cardButtonRefs.current.get(lastId);
      if (button?.isConnected) button.focus();
      previousTriggerRef.current = null;
    });
    return () => cancelAnimationFrame(id);
  }, [photoId]);

  return (
    <main className="gallery-page">
      <header className="gallery-header">
        <p className="gallery-kicker">LAB04 / HOMEWORK — REACT ROUTER V7</p>
        <h1>Photo & Evidence Gallery</h1>
        <p>URL-driven filtering and native accessible lightbox. Demo imagery only.</p>
        <nav aria-label="Lab04 navigation" className="gallery-nav">
          <Link to="/people">People Directory</Link>
          <Link to="/validation">Validation Engine</Link>
        </nav>
      </header>

      <section aria-labelledby="gallery-title" className="gallery-section">
        <h2 id="gallery-title">Browse photographs</h2>
        <div className="gallery-filters" role="group" aria-label="Filter gallery by category">
          {CATEGORIES.map((tag) => (
            <button key={tag} type="button" aria-pressed={category === tag}
              className="gallery-filter" onClick={() => setCategory(tag)}>
              {tag === 'all' ? 'All' : tag.charAt(0).toUpperCase() + tag.slice(1)}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="gallery-count">
          Showing {visiblePhotos.length} of {PHOTOS.length} sample photos
        </p>
        <div className="gallery-grid">
          {visiblePhotos.map((photo, index) => (
            <article key={photo.id} className="gallery-card">
              <button type="button" className="gallery-photo-button"
                ref={(element) => { if (element) cardButtonRefs.current.set(photo.id, element); else cardButtonRefs.current.delete(photo.id); }}
                aria-label={`Open ${photo.title} in lightbox`}
                onClick={() => openPhoto(photo)}>
                <img
                  src={photo.thumbSrc ?? photo.src}
                  alt={photo.alt}
                  width="640"
                  height="480"
                  loading={index < 2 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                  onError={(event) => {
                    if (!event.currentTarget.src.endsWith('/gallery-fallback.svg')) {
                      event.currentTarget.src = '/gallery-fallback.svg';
                    }
                  }} />
                <span className="gallery-photo-label">Open image</span>
              </button>
              <div className="gallery-card-info">
                <h3>{photo.title}</h3>
                <p>Category: {photo.category}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {photoId && !selected && (
        <p role="alert" className="gallery-invalid">
          Photo ID not found. <button type="button" onClick={clearPhotoId}>Clear invalid ID</button>
        </p>
      )}

      <dialog ref={dialogRef} className="gallery-dialog" aria-labelledby="lightbox-title"
        aria-describedby="lightbox-description" onClose={clearPhotoId}
        onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current.close(); }}>
        {selected && (
          <div className="gallery-dialog-content">
            <div className="gallery-dialog-top">
              <h2 id="lightbox-title">{selected.title}</h2>
              <button type="button" className="gallery-close" autoFocus
                onClick={() => dialogRef.current?.close()}>Close image</button>
            </div>
            <img src={selected.src} alt={selected.alt} width={selected.width} height={selected.height}
              onError={(event) => {
                if (!event.currentTarget.src.endsWith('/gallery-fallback.svg')) {
                  event.currentTarget.src = '/gallery-fallback.svg';
                }
              }} />
            <p id="lightbox-description">Sample image {selected.id}; category {selected.category}. Press Escape to close.</p>
          </div>
        )}
      </dialog>
    </main>
  );
}
