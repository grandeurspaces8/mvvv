'use client'
import { useState } from 'react'

export default function HeroSection() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !phone) return
    setLoading(true)
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone }),
      })
    } catch {}
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: 70,
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'url(https://mountainview-projects.com/wp-content/uploads/2025/10/Copilot_20251022_152148.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.9) 100%)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1100,
          margin: '0 auto',
          padding: '60px 20px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 48,
          alignItems: 'center',
          width: '100%',
        }}
      >
        {/* Left text */}
        <div>
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(184,150,12,0.15)',
              border: '1px solid rgba(184,150,12,0.4)',
              borderRadius: 100,
              padding: '6px 18px',
              fontSize: 13,
              color: '#D4AF37',
              marginBottom: 20,
              fontWeight: 600,
            }}
          >
            🏆 ماونتن فيو – القاهرة الجديدة
          </div>
          <h1
            style={{
              fontFamily: 'Cairo, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(28px, 4.5vw, 52px)',
              lineHeight: 1.3,
              marginBottom: 20,
              color: '#fff',
            }}
          >
            عيش رفاهية الحياة
            <br />
            <span style={{ color: '#D4AF37' }}>في قلب القاهرة الجديدة</span>
          </h1>
          <p
            style={{
              fontSize: 17,
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.8,
              marginBottom: 28,
            }}
          >
            تسليم فوري لوحدات محددة وتشطيب كامل بأعلى جودة
            <br />
            <strong style={{ color: '#D4AF37' }}>فيلا 27 مليون بمقدم 3%</strong> – مشروع جراند فالى
          </p>

          {/* Key points */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
            {[
              '✔ مقدم 3% فقط وتقسيط حتى 10 سنوات',
              '✔ تشطيب كامل – استلام خلال سنة',
              '✔ دقائق من الجامعة الأمريكية AUC',
              '✔ فيلات وشقق بمعايير عالمية',
            ].map((p) => (
              <div
                key={p}
                style={{
                  fontSize: 15,
                  color: 'rgba(255,255,255,0.85)',
                  fontWeight: 600,
                }}
              >
                {p}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/201008900076?text=مهتم بمشروع mountain view"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              💬 واتساب
            </a>
            <a href="tel:201008900076" className="btn-gold">
              📞 اتصل الآن
            </a>
          </div>
        </div>

        {/* Lead Form */}
        <div
          style={{
            background: 'rgba(10,10,10,0.85)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(184,150,12,0.35)',
            borderRadius: 16,
            padding: '36px 28px',
          }}
        >
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
              <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 10, color: '#D4AF37' }}>
                شكراً لك!
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15 }}>
                تم استلام بياناتك بنجاح
                <br />
                سيتواصل معك مستشارنا في أقرب وقت
              </p>
            </div>
          ) : (
            <>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  textAlign: 'center',
                  marginBottom: 8,
                  color: '#fff',
                }}
              >
                احصل على أفضل عرض الآن
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: 'rgba(255,255,255,0.6)',
                  textAlign: 'center',
                  marginBottom: 24,
                }}
              >
                مش لاقي وحدات مناسبة؟ ابعتلنا دلوقتي وهنساعدك تلاقيها
              </p>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.7)',
                      marginBottom: 6,
                      fontWeight: 600,
                    }}
                  >
                    الاسم *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="اسمك الكامل"
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.7)',
                      marginBottom: 6,
                      fontWeight: 600,
                    }}
                  >
                    رقم الهاتف *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01xxxxxxxxx"
                    className="form-input"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn-gold"
                  style={{ width: '100%', fontSize: 17, padding: '16px' }}
                  disabled={loading}
                >
                  {loading ? 'جاري الإرسال...' : 'إرسل الآن 🚀'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
