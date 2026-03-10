import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, email, company, service, budget, timeline } = await request.json();

    // Send email to Klonix (admin)
    await resend.emails.send({
      from: 'Klonix Inquiry <onboarding@resend.dev>',
      to: 'anmolgaur87@gmail.com',
      subject: `New Project Inquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00C6FF;">New Project Inquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Service Type:</strong> ${service.toUpperCase()}</p>
          <p><strong>Budget Range:</strong> ${budget}</p>
          <p><strong>Timeline:</strong> ${timeline}</p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #2a2a34;">
          <p style="color: #8a8a9e; font-size: 12px;">This email was sent from your Klonix website inquiry form.</p>
        </div>
      `
    });

    // Send confirmation email to the user
    await resend.emails.send({
      from: 'Klonix Team <onboarding@resend.dev>',
      to: email,
      subject: 'We Received Your Inquiry - Klonix',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00C6FF;">Thank You for Your Inquiry!</h2>
          <p>Hi ${name},</p>
          <p>We've received your project inquiry and will review the details you provided:</p>
          <ul>
            <li><strong>Company:</strong> ${company}</li>
            <li><strong>Service:</strong> ${service.toUpperCase()}</li>
            <li><strong>Budget:</strong> ${budget}</li>
            <li><strong>Timeline:</strong> ${timeline}</li>
          </ul>
          <p>Our team will be in touch with you shortly to discuss your project in detail.</p>
          <p style="margin-top: 30px;">
            Best regards,<br>
            <strong style="color: #00C6FF;">The Klonix Team</strong>
          </p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #2a2a34;">
          <p style="color: #8a8a9e; font-size: 12px; text-align: center;">
            Klonix | Build · Scale · Evolve<br>
            <a href="https://klonix.io" style="color: #00C6FF; text-decoration: none;">klonix.io</a>
          </p>
        </div>
      `
    });

    return Response.json({ success: true, message: 'Emails sent successfully' });
  } catch (error) {
    console.error('Email error:', error);
    return Response.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
