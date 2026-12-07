import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  zones?: string[];
  message?: string;
  website?: string; // Honeypot field
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silently accept bot submissions that fill the hidden honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ success: true, id: 'filtered' }, { status: 200 });
    }

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const phone = (body.phone ?? '').trim();
    const company = (body.company ?? '').trim();
    const service = (body.service ?? '').trim() || 'General Sales Outsourcing Inquiry';
    const zones = Array.isArray(body.zones)
      ? body.zones.map((z) => String(z).trim()).filter(Boolean)
      : [];
    const message = (body.message ?? '').trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: 'Please provide your full name.' },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid work or personal email address.' },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: 'Please include a brief summary of your sales requirements (at least 10 characters).' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL ||
      process.env.CONTACT_EMAIL ||
      process.env.RESEND_TO_EMAIL;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      'Keyline Growth Partners <onboarding@resend.dev>';

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            'Email service is not configured yet (missing RESEND_API_KEY in environment variables).',
        },
        { status: 500 }
      );
    }

    if (!recipientEmail || !isValidEmail(recipientEmail)) {
      return NextResponse.json(
        {
          error:
            'Recipient email is not configured yet (missing valid CONTACT_RECIPIENT_EMAIL in environment variables).',
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const zoneList = zones.length > 0 ? zones.join(', ') : 'Not specified';
    const subject = `Keyline Mandate Inquiry: ${company || name} (${service})`;

    const html = `
      <div style="font-family: 'DM Sans', Arial, sans-serif; background-color: #FAF7F2; padding: 32px 16px; color: #121C32;">
        <div style="max-width: 620px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E8E1D3; border-radius: 12px; overflow: hidden;">
          <div style="background: #001773; padding: 24px 28px; border-bottom: 4px solid #F56900;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #F56900; font-weight: 700;">
              Keyline Growth Partners Limited
            </p>
            <h1 style="margin: 6px 0 0; font-size: 20px; color: #FFFFFF; font-weight: 700;">
              New Commercial Partnership Inquiry
            </h1>
          </div>

          <div style="padding: 28px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #646D7A; width: 150px; vertical-align: top;">Contact Name</td>
                <td style="padding: 8px 0; font-weight: 700; color: #121C32;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #646D7A; vertical-align: top;">Email Address</td>
                <td style="padding: 8px 0; font-weight: 600; color: #001773;">${escapeHtml(email)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #646D7A; vertical-align: top;">Phone Number</td>
                <td style="padding: 8px 0; color: #121C32;">${escapeHtml(phone || 'Not provided')}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #646D7A; vertical-align: top;">Company / Brand</td>
                <td style="padding: 8px 0; color: #121C32;">${escapeHtml(company || 'Not provided')}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #646D7A; vertical-align: top;">Service Focus</td>
                <td style="padding: 8px 0; font-weight: 700; color: #F56900;">${escapeHtml(service)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #646D7A; vertical-align: top;">Target Zones</td>
                <td style="padding: 8px 0; color: #121C32;">${escapeHtml(zoneList)}</td>
              </tr>
            </table>

            <div style="margin-top: 22px; padding: 18px; background: #FAF7F2; border: 1px solid #E8E1D3; border-radius: 8px;">
              <p style="margin: 0 0 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #646D7A; font-weight: 700;">
                Scope &amp; Requirements
              </p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #121C32; white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>
          </div>

          <div style="padding: 16px 28px; background: #F4EFE6; font-size: 12px; color: #646D7A;">
            Submitted via keylinegroup.com.ng. Reply directly to respond to ${escapeHtml(name)}.
          </div>
        </div>
      </div>
    `;

    const text = [
      'Keyline Growth Partners Limited: New Commercial Partnership Inquiry',
      '',
      `Contact Name: ${name}`,
      `Email Address: ${email}`,
      `Phone Number: ${phone || 'Not provided'}`,
      `Company / Brand: ${company || 'Not provided'}`,
      `Service Focus: ${service}`,
      `Target Zones: ${zoneList}`,
      '',
      'Scope & Requirements:',
      message,
    ].join('\n');

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: email,
      subject,
      html,
      text,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || 'Failed to send email via Resend.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, id: data?.id ?? 'sent' },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unexpected server error.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
