const units = [
  {
    title: 'شقة ماونتن غرفتين',
    img: 'https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_153816.png',
    size: '170م²',
    rooms: '2 غرفة',
    price: '11 مليون',
    badge: 'متشطبه بالكامل',
  },
  {
    title: 'شقة ماونتن 3 غرف',
    img: 'https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_160009.png',
    size: '155م²',
    rooms: '3 غرف',
    price: '13 مليون',
    badge: 'متشطبه بالكامل',
  },
  {
    title: 'فيلا ستاند الون',
    img: 'https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_160740.png',
    size: '205م²',
    rooms: 'فيلا',
    price: '27 مليون',
    badge: 'متشطبه – استلام سنة',
  },
]

export default function UnitsSection() {
  return (
    <section
      id="units"
      style={{
        background: 'var(--dark2)',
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
          الوحدات المتاحة
        </p>
        <h2 className="section-heading">ماونتن فيو القاهرة الجديدة</h2>
        <div className="gold-line" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24,
            marginTop: 40,
          }}
        >
          {units.map((unit) => (
            <div key={unit.title} className="unit-card">
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={unit.img}
                  alt={unit.title}
                  style={{ width: '100%', height: 240, objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    background: 'rgba(184,150,12,0.9)',
                    color: '#000',
                    fontSize: 12,
                    fontWeight: 800,
                    borderRadius: 100,
                    padding: '4px 12px',
                  }}
                >
                  {unit.badge}
                </div>
              </div>
              <div style={{ padding: '24px 20px' }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12, color: '#fff' }}>
                  {unit.title}
                </h3>
                <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 6,
                      padding: '4px 12px',
                      fontSize: 13,
                      color: 'rgba(255,255,255,0.7)',
                    }}
                  >
                    📐 {unit.size}
                  </span>
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 6,
                      padding: '4px 12px',
                      fontSize: 13,
                      color: 'rgba(255,255,255,0.7)',
                    }}
                  >
                    🛏️ {unit.rooms}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: '#D4AF37',
                    marginBottom: 16,
                  }}
                >
                  {unit.price}
                </div>
                <a
                  href="#contact-section"
                  className="btn-gold"
                  style={{ width: '100%', display: 'block', textAlign: 'center', fontSize: 15 }}
                >
                  اعرف أكثر
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
