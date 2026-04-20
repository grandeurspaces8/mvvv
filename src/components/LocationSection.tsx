import Image from 'next/image'

const locationPoints = [
  'دقائق من التجمع الخامس',
  'قريب من الجامعة الأمريكية (AUC)',
  'سهولة الوصول لمحور محمد بن زايد',
  'قرب الطرق الرئيسية والمحاور الحيوية',
  'محاط بأهم الخدمات التعليمية والطبية',
  'قريب من مناطق الأعمال والمولات الكبرى',
]

export default function LocationSection() {
  return (
    <section
      id="location"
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
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          الموقع
        </p>
        <h2 className="section-heading">في قلب القاهرة الجديدة</h2>
        <div className="gold-line" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 48,
            alignItems: 'center',
            marginTop: 40,
          }}
        >
          {/* Text */}
          <div>
            <h3
              style={{
                fontSize: 22,
                fontWeight: 800,
                marginBottom: 24,
                color: '#fff',
              }}
            >
              موقع استراتيجي يسهّل حياتك
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {locationPoints.map((point) => (
                <div
                  key={point}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    fontSize: 15,
                    color: 'rgba(255,255,255,0.85)',
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: 'rgba(184,150,12,0.15)',
                      border: '1px solid rgba(184,150,12,0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 12,
                      color: '#D4AF37',
                      flexShrink: 0,
                    }}
                  >
                    📍
                  </span>
                  {point}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 32 }}>
              <div
                style={{
                  background: 'rgba(184,150,12,0.08)',
                  border: '1px solid rgba(184,150,12,0.3)',
                  borderRadius: 12,
                  padding: '16px 20px',
                  fontSize: 14,
                  color: 'rgba(255,255,255,0.75)',
                  lineHeight: 1.7,
                }}
              >
                📌 موقع المشروع بيجمع بين الهدوء وسهولة الحركة، وده عنصر أساسي لزيادة الطلب على الوحدات.
              </div>
            </div>
            <div style={{ marginTop: 24 }}>
              <a href="#contact-section" className="btn-gold">
                تواصل معنا
              </a>
            </div>
          </div>

          {/* Image */}
          <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(184,150,12,0.2)' }}>
            <img
              src="https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_152148.png"
              alt="موقع ماونتن فيو القاهرة الجديدة"
              style={{ width: '100%', height: 380, objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
