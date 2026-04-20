'use client'
import { useState } from 'react'

const images = [
  'https://darkgray-duck-258324.hostingersite.com/wp-content/uploads/2025/08/68ada7dfc5acf_Jirian-Sheikh-Zayed-Mountain-view-4.jpeg',
  'https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_164635-600x450.png',
  'https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_163409-600x450.png',
  'https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_171130-600x450.png',
  'https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_160740-600x450.png',
  'https://mountainview-projects.com/wp-content/uploads/2025/08/exterior-mountain-view-1-new-cairo-mountain-view-dmgjpg-1200x900-1.jpg',
  'https://mountainview-projects.com/wp-content/uploads/2026/01/517.jpg',
  'https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_152148-600x450.png',
]

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [currentIdx, setCurrentIdx] = useState(0)

  const openLightbox = (img: string, idx: number) => {
    setLightbox(img)
    setCurrentIdx(idx)
  }

  const prev = () => {
    const newIdx = (currentIdx - 1 + images.length) % images.length
    setCurrentIdx(newIdx)
    setLightbox(images[newIdx])
  }

  const next = () => {
    const newIdx = (currentIdx + 1) % images.length
    setCurrentIdx(newIdx)
    setLightbox(images[newIdx])
  }

  return (
    <section
      id="gallery"
      style={{
        background: 'var(--dark)',
        padding: '80px 20px',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <p
          style={{
            textAlign: 'center',
            color: '#D4AF37',
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: 2,
            marginBottom: 12,
          }}
        >
          الصور
        </p>
        <h2 className="section-heading">معرض الصور</h2>
        <div className="gold-line" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 12,
            marginTop: 40,
          }}
        >
          {images.map((img, idx) => (
            <div
              key={img}
              style={{ cursor: 'pointer', borderRadius: 10, overflow: 'hidden' }}
              onClick={() => openLightbox(img, idx)}
            >
              <img
                src={img}
                alt={`Gallery ${idx + 1}`}
                className="gallery-img"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            style={{
              position: 'absolute',
              right: 20,
              background: 'rgba(184,150,12,0.3)',
              border: 'none',
              color: '#fff',
              fontSize: 28,
              width: 50,
              height: 50,
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ❯
          </button>
          <img
            src={lightbox}
            alt="Preview"
            style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 8 }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            style={{
              position: 'absolute',
              left: 20,
              background: 'rgba(184,150,12,0.3)',
              border: 'none',
              color: '#fff',
              fontSize: 28,
              width: 50,
              height: 50,
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ❮
          </button>
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: 'absolute',
              top: 20,
              left: 20,
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: '#fff',
              fontSize: 24,
              width: 44,
              height: 44,
              borderRadius: '50%',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
      )}
    </section>
  )
}
