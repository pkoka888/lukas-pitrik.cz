import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Všechna pole jsou povinná' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Neplatný email' },
        { status: 400 }
      );
    }

    // Here you would typically send the email using a service like:
    // - SendGrid
    // - Mailgun
    // - Resend
    // - Or any other email service

    // For now, we'll just log it and return success
    console.log('New contact form submission:', {
      name,
      email,
      message,
      timestamp: new Date().toISOString()
    });

    // In production, replace this with actual email sending
    // Example with a service:
    /*
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [{
          to: [{ email: 'pitrik.lukas90@gmail.com' }],
          subject: 'Nová zpráva z webu lukas-pitrik.cz'
        }],
        from: { email: 'noreply@lukas-pitrik.cz' },
        content: [{
          type: 'text/plain',
          value: `Jméno: ${name}\nEmail: ${email}\n\nZpráva:\n${message}`
        }]
      })
    });
    */

    return NextResponse.json({
      success: true,
      message: 'Zpráva byla úspěšně odeslána'
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Nastala chyba při odesílání zprávy' },
      { status: 500 }
    );
  }
}
