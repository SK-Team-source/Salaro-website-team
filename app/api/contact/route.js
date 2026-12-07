import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, phone, website, message } = await request.json();

    if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim() || typeof message !== 'string' || !message.trim()) {
      return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('Contact form is unavailable: RESEND_API_KEY is not configured.');
      return NextResponse.json({ error: 'Contact form is unavailable.' }, { status: 503 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const escapeHtml = (value) => String(value || '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[character]);
    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safePhone = escapeHtml(phone);
    const safeWebsite = escapeHtml(website);
    const safeMessage = escapeHtml(message.trim()).replace(/\r?\n/g, '<br>');

    const { error: notificationError } = await resend.emails.send({
      from: 'Salaro Contact Form <hello@salaro.com>',
      to: 'hello@salaro.com',
      replyTo: email,
      subject: `New enquiry from ${name.trim()}`,
      html: `
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        ${safePhone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ''}
        ${safeWebsite ? `<p><strong>Current website:</strong> ${safeWebsite}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });
    if (notificationError) {
      console.error('Contact form notification failed:', notificationError);
      return NextResponse.json({ error: 'Failed to send message.' }, { status: 502 });
    }

    const { error: confirmationError } = await resend.emails.send({
      from: 'Salaro <hello@salaro.com>',
      to: email.trim(),
      subject: `We've received your message — Salaro`,
      html: `
        <p>Hi ${safeName},</p>
        <p>Thank you for getting in touch. We've received your message and will reply within one working day.</p>
        <hr style="border:none;border-top:1px solid #ddd;margin:24px 0"/>
        <p style="color:#666;font-size:13px"><strong>Your message:</strong></p>
        ${safePhone ? `<p style="color:#666;font-size:13px"><strong>Phone:</strong> ${safePhone}</p>` : ''}
        ${safeWebsite ? `<p style="color:#666;font-size:13px"><strong>Current website:</strong> ${safeWebsite}</p>` : ''}
        <p style="color:#666;font-size:13px">${safeMessage}</p>
        <hr style="border:none;border-top:1px solid #ddd;margin:24px 0"/>
        <p style="color:#999;font-size:12px">Salaro · Build · Migrate · Advise · <a href="https://www.salaro.com">salaro.com</a></p>
      `,
    });
    if (confirmationError) console.error('Contact form confirmation email failed:', confirmationError);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact form request failed:', error);
    return NextResponse.json({ error: 'Failed to send message.' }, { status: 500 });
  }
}
