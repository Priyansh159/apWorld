import { NextRequest, NextResponse } from 'next/server';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  destination: string;
  message: string;
}

// Replace with your WhatsApp number (no +, no spaces)
const WHATSAPP_NUMBER = "917830351035";

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    // ✅ Validate required fields
    if (
      !body.firstName ||
      !body.lastName ||
      !body.email ||
      !body.phone ||
      !body.destination ||
      !body.message
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // ✅ Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // ✅ Create WhatsApp message
    const whatsappMessage = `
New Contact Form Submission:

Name: ${body.firstName} ${body.lastName}
Email: ${body.email}
Phone: ${body.phone}
Destination: ${body.destination}

Message:
${body.message}
    `;

    // ✅ Generate WhatsApp URL
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    console.log('[WhatsApp URL Generated]:', whatsappUrl);

    // ✅ Return URL to frontend
    return NextResponse.json(
      {
        success: true,
        whatsappUrl,
        message: 'Redirect user to WhatsApp to send message',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}