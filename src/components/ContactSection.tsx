'use client'
import { useState } from 'react'

export default function ContactSection() {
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
      id="contact-section"
      style={{
        background: 'var(--dark2)',
        padding: '80px 20px',
      }}
    >
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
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
          تواصل معنا
        </p>
        <h2 className="section-heading">مهتم بمعرفة المزيد؟</h2>
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', marginBottom: 8, fontSize: 15 }}>
          اترك بياناتك وسيتواصل معك مستشارنا في أقرب وقت
        </p>
        <div className="gold-line" />

        <div
          style={{
            background: 'var(--dark)',
            border: '1px solid rgba(184,150,12,0.3)',
            borderRadius: 16,
            padding: '40px 32px',
            marginTop: 32,
          }}
        >
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: '#D4AF37', marginBottom: 12 }}>
                شكراً لك!
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.7 }}>
                تم استلام رسالتك
                <br />
                جاري التواصل معك في أقرب فرصة
              </p>
              <div style={{ marginTop: 28, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="tel:201008900076" className="btn-gold">
                  📞 اتصل الآن
                </a>
                <a
                  href="https://wa.me/201008900076"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  💬 واتساب
                </a>
              </div>
            </div>
          ) : (
            <>
              <p
                style={{
                  fontSize: 14,
                  color: 'rgba(255,255,255,0.55)',
                  textAlign: 'center',
                  marginBottom: 28,
                }}
              >
                مش لاقي وحدات مناسبة؟ ابعتلنا دلوقتي وهنساعدك تلاقيها
              </p>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.7)',
                      marginBottom: 8,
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
                      marginBottom: 8,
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
                  style={{ fontSize: 18, padding: '18px', width: '100%' }}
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
