'use client'
import Image from 'next/image'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(184,150,12,0.2)',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Logo fallback text if no image */}
        <span
          style={{
            fontFamily: 'Cairo, sans-serif',
            fontWeight: 800,
            fontSize: 20,
            color: '#D4AF37',
            letterSpacing: '-0.5px',
          }}
        >
          Mountain View
        </span>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <a
          href="#contact-section"
          className="btn-gold"
          style={{ padding: '8px 20px', fontSize: 14 }}
        >
          تواصل معنا
        </a>
        <a
          href="tel:201008900076"
          style={{
            background: 'transparent',
            border: '1px solid rgba(184,150,12,0.5)',
            color: '#D4AF37',
            borderRadius: 8,
            padding: '8px 20px',
            fontSize: 14,
            fontFamily: 'Cairo, sans-serif',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          📞 اتصل
        </a>
      </div>
    </nav>
  )
}
