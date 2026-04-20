const features = [
  { icon: '📍', title: 'خصوصية تامة', desc: 'داخل مجتمع راقٍ وآمن بالكامل' },
  { icon: '🌳', title: 'تصميمات عالمية', desc: 'من Mountain View Design House' },
  { icon: '🏢', title: 'إدارة احترافية', desc: 'صيانة تحافظ على قيمة وحدتك طويل الأمد' },
  { icon: '🔒', title: 'نخبة العائلات', desc: 'مجتمع يضم نخبة من العائلات الراقية' },
  { icon: '⚡', title: 'بنية تحتية متكاملة', desc: 'كل المرافق والخدمات في مكان واحد' },
  { icon: '🏥', title: 'خدمات طبية', desc: 'مرافق صحية وخدمات متنوعة داخل المشروع' },
]

export default function FeaturesSection() {
  return (
    <section
      id="features"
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
          المميزات
        </p>
        <h2 className="section-heading">لماذا ماونتن فيو؟</h2>
        <div className="gold-line" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
            marginTop: 40,
          }}
        >
          {features.map((f) => (
            <div key={f.title} className="feature-box">
              <div style={{ fontSize: 36, marginBottom: 14 }}>{f.icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 8, color: '#fff' }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
