export default function Footer() {
  return (
    <footer
      style={{
        background: '#050505',
        borderTop: '1px solid rgba(184,150,12,0.15)',
        padding: '32px 20px 96px', // extra bottom padding for sticky CTA
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <div
          style={{
            fontSize: 20,
            fontWeight: 900,
            color: '#D4AF37',
            marginBottom: 8,
            fontFamily: 'Cairo, sans-serif',
          }}
        >
          Mountain View
        </div>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', marginBottom: 16 }}>
          القاهرة الجديدة – التجمع الخامس
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap', marginBottom: 20 }}>
          <a
            href="tel:201008900076"
            style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textDecoration: 'none' }}
          >
            📞 01008900076
          </a>
          <a
            href="mailto:nadaabdelrahman777@gmail.com"
            style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textDecoration: 'none' }}
          >
            ✉️ nadaabdelrahman777@gmail.com
          </a>
          <a
            href="https://wa.me/201008900076"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, textDecoration: 'none' }}
          >
            💬 واتساب
          </a>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)', margin: 0 }}>
          جميع الحقوق محفوظة @ ماونتن فيو
        </p>
      </div>
    </footer>
  )
}
