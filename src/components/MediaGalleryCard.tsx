import React, { useEffect, useState } from 'react';
import { Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { MediaItem } from '../types/curriculum';
import { MathText } from './MathText';
import { useI18n } from '../store/i18n';

export const MediaGalleryCard: React.FC<{ items: MediaItem[] }> = ({ items }) => {
  const { lang } = useI18n();
  const isEn = lang === 'en';
  const [lightbox, setLightbox] = useState<MediaItem | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  if (!items || items.length === 0) return null;

  return (
    <>
      <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
          <span className="badge badge-c1" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <ImageIcon size={13} /> {isEn ? 'Visual Gallery' : '圖文精選與歷史影像'}
          </span>
        </div>
        <h2 style={{ margin: '0.2rem 0 0.75rem', fontSize: '1.18rem' }}>
          {isEn ? 'Real-World Visuals, 3D Renders & Historical Portraits' : '歷史人物、經典幾何與 3D 視覺圖解（點擊可放大）'}
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.9rem',
          }}
        >
          {items.map((item, idx) => (
            <figure
              key={idx}
              style={{
                margin: 0,
                borderRadius: 14,
                overflow: 'hidden',
                border: '1px solid var(--border)',
                background: 'var(--surface-alt)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <button
                type="button"
                onClick={() => setLightbox(item)}
                aria-label={`${isEn ? 'Enlarge' : '放大檢視'} ${item.title}`}
                style={{
                  position: 'relative',
                  border: 'none',
                  padding: '0.5rem',
                  background: '#ffffff',
                  cursor: 'zoom-in',
                  height: 190,
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    borderRadius: 6,
                    transition: 'transform 0.25s ease',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    right: 8,
                    bottom: 8,
                    background: 'rgba(15, 23, 42, 0.72)',
                    color: '#fff',
                    borderRadius: 999,
                    padding: '4px 7px',
                    fontSize: '0.72rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Maximize2 size={11} /> {isEn ? 'Zoom' : '放大'}
                </span>
              </button>
              <figcaption style={{ padding: '0.7rem 0.85rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' }}>
                  <MathText text={item.title} />
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  <MathText text={item.caption} />
                </div>
                {item.credit && (
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', opacity: 0.75, marginTop: 'auto', paddingTop: '0.25rem' }}>
                    {item.credit}
                  </div>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(0, 0, 0, 0.78)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--surface-elevated)',
              border: '1px solid var(--border-strong)',
              borderRadius: 18,
              maxWidth: 780,
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              padding: '1rem',
              boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', gap: '0.5rem' }}>
              <strong style={{ fontSize: '1.02rem' }}><MathText text={lightbox.title} /></strong>
              <button type="button" className="btn btn-sm" onClick={() => setLightbox(null)}>
                <X size={15} /> {isEn ? 'Close' : '關閉'}
              </button>
            </div>
            <div
              style={{
                background: '#ffffff',
                borderRadius: 12,
                padding: '0.75rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <img
                src={lightbox.src}
                alt={lightbox.title}
                style={{ maxWidth: '100%', maxHeight: '62vh', objectFit: 'contain' }}
              />
            </div>
            <p style={{ margin: '0.75rem 0 0.2rem', fontSize: '0.9rem' }}>
              <MathText text={lightbox.caption} />
            </p>
            {lightbox.credit && (
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {lightbox.credit}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
