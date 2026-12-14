'use client';

import { useCallback, useEffect, useState } from 'react';
import type { PortfolioImage } from '../../src/portfolio/list';

export default function PortfolioGrid({ images }: { images: PortfolioImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((delta: number) => setOpen((i) => (i === null ? i : (i + delta + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, close, step]);

  const alt = (img: PortfolioImage, i: number) => img.label ? `${img.label} balloon decoration by Balloons & Bliss` : `Balloons & Bliss celebration setup ${i + 1}`;

  return <>
    <section className="portfolio-grid" aria-label="All portfolio photos">
      {images.map((img, i) => <button type="button" className="portfolio-item" key={img.name} onClick={() => setOpen(i)} aria-label={`Open photo: ${alt(img, i)}`}>
        <img src={img.url} alt={alt(img, i)} loading={i < 8 ? 'eager' : 'lazy'} />
        {img.label && <span className="portfolio-label">{img.label}</span>}
      </button>)}
    </section>
    {open !== null && <div className="portfolio-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
      <button type="button" className="lb-close" onClick={close} aria-label="Close">×</button>
      <button type="button" className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">‹</button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={images[open].url} alt={alt(images[open], open)} />
        <figcaption>{images[open].label || 'Balloons & Bliss'} · {open + 1} / {images.length}</figcaption>
      </figure>
      <button type="button" className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">›</button>
    </div>}
  </>;
}
