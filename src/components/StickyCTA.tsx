'use client'

export default function StickyCTA() {
  return (
    <>
      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/201008900076?text=مهتم بمشروع mountain view"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: 80,
          left: 20,
          zIndex: 998,
          background: '#25D366',
          color: '#fff',
          width: 56,
          height: 56,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 26,
          boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
          textDecoration: 'none',
        }}
        title="واتساب"
      >
        💬
      </a>

      {/* Sticky bottom bar */}
      <div className="sticky-cta">
        <a href="tel:201008900076" className="btn-gold" style={{ flex: 1, maxWidth: 200, fontSize: 15 }}>
          📞 اتصل الآن
        </a>
        <a href="#contact-section" className="btn-whatsapp" style={{ flex: 1, maxWidth: 200, fontSize: 15 }}>
          طلب تواصل
        </a>
        <a
          href="https://wa.me/201008900076?text=مهتم بمشروع mountain view"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            maxWidth: 200,
            fontSize: 15,
            background: '#128C7E',
            color: '#fff',
            fontWeight: 700,
            borderRadius: 8,
            padding: '14px 28px',
            textAlign: 'center',
            textDecoration: 'none',
            fontFamily: 'Cairo, sans-serif',
          }}
        >
          💬 واتساب
        </a>
      </div>
    </>
  )
}
