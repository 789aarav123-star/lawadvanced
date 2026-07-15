import { NextResponse } from 'next/server';

/**
 * Supabase Database Webhook Receiver
 *
 * Triggered when a new row is inserted into the contact_submissions table.
 * Sends email notification to the firm using Gmail SMTP (nodemailer).
 *
 * Configure in Supabase Dashboard:
 *   Database → Webhooks → Create a new webhook
 *   Table: contact_submissions
 *   Events: INSERT only
 *   Webhook URL: https://YOUR_DOMAIN/api/webhooks/send-email
 *   HTTP Method: POST
 *   HTTP Headers → Add Header Key: x-webhook-secret
 *   Header Value: (the WEBHOOK_SECRET value from .env.local,
 *                  e.g. "ala-webhook-secret-2026")
 */

export async function POST(request) {
  try {
    // ---- Verify webhook secret (required) ----
    const expectedSecret = process.env.WEBHOOK_SECRET;
    if (!expectedSecret) {
      console.error('Webhook: WEBHOOK_SECRET is not set in .env.local');
      return NextResponse.json({ error: 'Webhook not configured' }, { status: 401 });
    }

    const headerSecret = request.headers.get('x-webhook-secret');
    if (!headerSecret || headerSecret !== expectedSecret) {
      console.warn('Webhook: invalid or missing secret header');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // ---- Parse payload ----
    const payload = await request.json();

    // Only process INSERT events — ignore others (DELETE, UPDATE, etc.)
    if (payload.type !== 'INSERT') {
      return NextResponse.json({ success: true, note: 'Ignored non-INSERT event' });
    }

    const record = payload.record;
    if (!record || !record.full_name || !record.email) {
      console.warn('Webhook: invalid payload – missing required fields', payload);
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const { full_name, email, phone, case_type, message } = record;

    // ---- Send email via Gmail SMTP ----
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;

    if (!user || !pass) {
      console.log('Webhook: email skipped – GMAIL creds not set.');
      return NextResponse.json({ success: true, note: 'Email skipped' });
    }

    const nodemailer = (await import('nodemailer')).default;
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });

    const timestamp = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Kathmandu',
      dateStyle: 'long',
      timeStyle: 'short',
    });

    await transporter.sendMail({
      from: user,
      to: ['om87251@gmail.com', 'omprakash2035@yahoo.com'],
      subject: `New Website Inquiry — ${case_type} — ${full_name}`,
      text: [
        `New inquiry received from the website.`,
        ``,
        `Name:        ${full_name}`,
        `Email:       ${email}`,
        `Phone:       ${phone || 'N/A'}`,
        `Case Type:   ${case_type}`,
        ``,
        `Message:`,
        `${message}`,
        ``,
        `Submitted:   ${timestamp}`,
      ].join('\n'),
    });

    console.log(`Webhook: email sent for ${full_name}`);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Webhook error:', err.message, err.stack);
    return NextResponse.json(
      { error: 'Internal error', detail: err.message },
      { status: 500 }
    );
  }
}
