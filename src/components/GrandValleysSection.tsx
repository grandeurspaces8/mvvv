export default function GrandValleysSection() {
  return (
    <section
      style={{
        background: 'var(--dark2)',
        padding: '80px 20px',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 48,
            alignItems: 'center',
          }}
        >
          {/* Image */}
          <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(184,150,12,0.2)' }}>
            <img
              src="https://mountainview-projects.com/wp-content/uploads/2026/01/e69204c7eaa150c67749a8905047211b.webp"
              alt="Grand Valleys Mountain View"
              style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }}
            />
          </div>

          {/* Text */}
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(184,150,12,0.12)',
                border: '1px solid rgba(184,150,12,0.35)',
                borderRadius: 100,
                padding: '5px 16px',
                fontSize: 13,
                color: '#D4AF37',
                marginBottom: 16,
                fontWeight: 700,
              }}
            >
              ✔ مشروع فيلات من Mountain View
            </div>
            <h2
              style={{
                fontFamily: 'Cairo, sans-serif',
                fontWeight: 900,
                fontSize: 'clamp(26px, 3.5vw, 40px)',
                lineHeight: 1.3,
                marginBottom: 12,
                color: '#fff',
              }}
            >
              Grand Valleys
            </h2>
            <h3
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: '#D4AF37',
                marginBottom: 24,
              }}
            >
              مجتمع فيلات راقٍ بقلب القاهرة الجديدة
            </h3>

            <div
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 12,
                padding: '20px',
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: '#D4AF37',
                  marginBottom: 14,
                }}
              >
                💰 الأسعار وطرق السداد
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  'أسعار تنافسية لفيلات Grand Valleys',
                  'مقدم 3% فقط وتقسيط على 10 سنوات',
                  'فيلا متشطبة بالكامل – 27 مليون جنيه',
                  'استلام خلال سنة واحدة',
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.8)',
                    }}
                  >
                    <span style={{ color: '#D4AF37', fontWeight: 800 }}>✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 24, lineHeight: 1.7 }}>
              📞 احجز وحدتك الآن — سجّل بياناتك لنعرض عليك أفضل الوحدات المتاحة والعروض الخاصة لهذا الشهر.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="https://wa.me/201008900076?text=مهتم بمشروع Grand Valleys Mountain View"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                📲 واتساب الآن
              </a>
              <a href="#contact-section" className="btn-gold">
                تواصل معنا
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
