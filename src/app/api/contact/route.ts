import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey || apiKey === 're_your_actual_key_here') {
      return NextResponse.json(
        { error: "RESEND_API_KEY is missing. Please add it to your .env.local file to enable email sending." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const { name, email, phone, subject, message } = await req.json();

    const { data, error } = await resend.emails.send({
      from: 'AB Teck Inquiry <onboarding@resend.dev>',
      to: ['sales@abteck.in'],
      subject: `New Website Inquiry: ${subject || 'General'}`,
      replyTo: email,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #003366; border-bottom: 2px solid #f97316; padding-bottom: 10px;">New Inquiry from ${name}</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="margin-top: 20px; padding: 15px; background: #f8fafc; border-radius: 8px;">
            <p><strong>Message:</strong></p>
            <p>${message}</p>
          </div>
          <p style="font-size: 12px; color: #64748b; margin-top: 30px;">This email was sent from the AB Teck Automation website contact form.</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return NextResponse.json({ error: error.message || "Failed to send email via Resend Service." }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error("Server Error:", err);
    return NextResponse.json({ error: err.message || "An unexpected server error occurred." }, { status: 500 });
  }
}
