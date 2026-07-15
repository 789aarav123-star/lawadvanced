import { NextResponse } from 'next/server';

// In-memory rate limiting
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW = 60_000;
const RATE_LIMIT_MAX = 5;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { windowStart: now, count: 1 });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}

const VALID_CASE_TYPES = [
  'Civil Rights Litigation',
  'Consumer Advocacy Litigation',
  'Corporate Litigation',
  'Criminal Defence Litigation',
  "Landlord & Tenant Litigation",
  'Legal Consulting',
  'Power of Attorney',
  'Property Damage Litigation',
  'Property Dispute Litigation',
  'Small Business Litigation',
  'Other',
];

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
               request.headers.get('x-real-ip') ||
               'unknown';

    if (!checkRateLimit(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again in a minute.' }, { status: 429 });
    }

    const body = await request.json();
    const { full_name, email, phone, case_type, message, honeypot } = body;

    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    const errors = [];
    if (!full_name || typeof full_name !== 'string' || !full_name.trim()) errors.push('Full name is required');
    if (!email || typeof email !== 'string' || !email.trim()) errors.push('Email is required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email format');
    if (!case_type || !VALID_CASE_TYPES.includes(case_type)) errors.push('Please select a valid case type');
    if (!message || typeof message !== 'string' || !message.trim()) errors.push('Message is required');

    if (errors.length > 0) {
      return NextResponse.json({ error: errors.join('. ') }, { status: 400 });
    }

    if (full_name.length > 200) return NextResponse.json({ error: 'Name is too long' }, { status: 400 });
    if (email.length > 1500) return NextResponse.json({ error: 'Email is too long' }, { status: 400 });
    if (phone && phone.length > 30) return NextResponse.json({ error: 'Phone number is too long' }, { status: 400 });
    if (message.length > 5000) return NextResponse.json({ error: 'Message is too long (max 5000 characters)' }, { status: 400 });

    const sanitizedName = full_name.trim();
    const sanitizedEmail = email.trim().toLowerCase();
    // Store phone as text (keep digits and + for international format)
    const sanitizedPhone = phone ? phone.replace(/[^\d+\-() ]/g, '').trim() || null : null;
    const sanitizedMessage = message.trim();

    // Save to Supabase
    const inquiry = {
      full_name: sanitizedName,
      email: sanitizedEmail,
      phone: sanitizedPhone,
      case_type,
      message: sanitizedMessage,
    };

    // Check that Supabase env vars are present
    if ((!process.env.SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL) || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      console.error('Missing Supabase environment variables. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel dashboard.');
      return NextResponse.json({ error: 'Server configuration error. Please contact us by phone.' }, { status: 500 });
    }

    try {
      const { supabase } = await import('@/lib/supabase');
      const { data, error } = await supabase.from('contact_submissions').insert([inquiry]);

      if (error) {
        console.error('Supabase insert error:', JSON.stringify(error));
        return NextResponse.json({ error: 'Failed to save your inquiry. Please try again.' }, { status: 500 });
      }
    } catch (writeError) {
      console.error('Failed to save inquiry:', writeError?.message || writeError);
      return NextResponse.json({ error: 'Failed to save your inquiry. Please try again.' }, { status: 500 });
    }

    console.log(`=== NEW INQUIRY: ${sanitizedName} (${sanitizedEmail}) - ${case_type} ===`);

    return NextResponse.json({
      success: true,
      message: "Thank you for your inquiry. We'll be in touch shortly.",
    });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'An unexpected error occurred. Please try again.' }, { status: 500 });
  }
}
