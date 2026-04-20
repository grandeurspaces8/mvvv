import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const { name, phone } = await req.json()

    if (!name || !phone) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    // Gmail SMTP transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,   // Gmail address used to send
        pass: process.env.SMTP_PASS,   // Gmail App Password (16-char)
      },
    })

    const now = new Date().toLocaleString('ar-EG', {
      timeZone: 'Africa/Cairo',
      dateStyle: 'full',
      timeStyle: 'short',
    })

    await transporter.sendMail({
      from: `"ماونتن فيو – ليدز" <${process.env.SMTP_USER}>`,
      to: 'nadaabdelrahman777@gmail.com',
      subject: `🏠 ليد جديد – ماونتن فيو القاهرة الجديدة`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; background: #f9f9f9; border-radius: 12px; overflow: hidden;">
          <div style="background: #0a0a0a; padding: 24px; text-align: center;">
            <h2 style="color: #D4AF37; margin: 0; font-size: 22px;">🏠 ليد جديد</h2>
            <p style="color: rgba(255,255,255,0.6); margin: 8px 0 0; font-size: 14px;">ماونتن فيو – القاهرة الجديدة</p>
          </div>
          <div style="padding: 28px 24px; background: #fff;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666; font-size: 14px; width: 120px;">الاسم</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: bold; font-size: 16px; color: #111;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666; font-size: 14px;">رقم الهاتف</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #eee; font-weight: bold; font-size: 16px; color: #111;">
                  <a href="tel:${phone}" style="color: #B8960C; text-decoration: none;">${phone}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #666; font-size: 14px;">التاريخ والوقت</td>
                <td style="padding: 12px 0; font-size: 14px; color: #555;">${now}</td>
              </tr>
            </table>
            <div style="margin-top: 24px; display: flex; gap: 12px;">
              <a href="tel:${phone}"
                style="display: inline-block; background: #B8960C; color: #000; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px;">
                📞 اتصل الآن
              </a>
              <a href="https://wa.me/2${phone.replace(/^0/, '')}?text=أهلاً ${encodeURIComponent(name)}، بخصوص استفسارك عن ماونتن فيو"
                style="display: inline-block; background: #25D366; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px;">
                💬 واتساب
              </a>
            </div>
          </div>
          <div style="background: #f0f0f0; padding: 14px 24px; text-align: center;">
            <p style="margin: 0; font-size: 12px; color: #999;">Grandeur Spaces – Mountain View Campaign</p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Email error:', error)
    // Still return success to user — don't block UX on email failure
    return NextResponse.json({ success: true })
  }
}
