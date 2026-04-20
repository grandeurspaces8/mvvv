export default function PricingSection() {
  return (
    <section
      id="pricing"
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
          الأسعار والتمويل
        </p>
        <h2 className="section-heading">ماونتن فيو التجمع الخامس</h2>
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', marginBottom: 8, fontSize: 15 }}>
          تجربة سكنية بمعايير فاخرة
        </p>
        <div className="gold-line" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
            marginTop: 40,
          }}
        >
          {/* Payment Plan */}
          <div
            style={{
              background: 'var(--dark2)',
              border: '1px solid rgba(184,150,12,0.3)',
              borderRadius: 16,
              padding: '32px 28px',
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 16 }}>💰</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, color: '#D4AF37' }}>
              أنظمة السداد
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['مقدم 10% فقط', 'للشقق'],
                ['مقدم 3% فقط', 'للفيلات (جراند فالى)'],
                ['تقسيط حتى 9 سنوات', 'للشقق'],
                ['تقسيط على 10 سنوات', 'للفيلات'],
              ].map(([v, l]) => (
                <div
                  key={v}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <span style={{ fontWeight: 700, color: '#D4AF37', fontSize: 15 }}>{v}</span>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prices */}
          <div
            style={{
              background: 'var(--dark2)',
              border: '1px solid rgba(184,150,12,0.3)',
              borderRadius: 16,
              padding: '32px 28px',
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 16 }}>🏠</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, color: '#D4AF37' }}>
              الأسعار وأنواع الوحدات
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['شقة 2 غرفة', '170م²', 'من 11,000,000 ج'],
                ['شقة 3 غرف', '155م²', 'من 13,000,000 ج'],
                ['فيلا ستاند الون', '205م²', '27,000,000 ج'],
              ].map(([type, size, price]) => (
                <div
                  key={type}
                  style={{
                    padding: '12px 14px',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 8,
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>{type}</span>
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>{size}</span>
                  </div>
                  <div style={{ color: '#D4AF37', fontWeight: 800, fontSize: 16 }}>{price}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>متشطبه بالكامل</div>
                </div>
              ))}
            </div>
          </div>

          {/* ROI */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(184,150,12,0.12), rgba(212,175,55,0.06))',
              border: '1px solid rgba(184,150,12,0.4)',
              borderRadius: 16,
              padding: '32px 28px',
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 16 }}>📈</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8, color: '#D4AF37' }}>
              ROI متوقع قوي
            </h3>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 20 }}>
              مناسب للمستثمرين ✔
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                ['📊', 'نمو سعر الوحدة سنويًا مع تطور المنطقة'],
                ['💵', 'عائد إيجاري ثابت بسبب الطلب العالي'],
                ['🛡️', 'حماية رأس المال من التضخم العقاري'],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <a href="#contact-section" className="btn-gold" style={{ width: '100%', display: 'block', textAlign: 'center' }}>
                احجز وحدتك الآن
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
