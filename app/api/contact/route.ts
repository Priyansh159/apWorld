import { NextRequest, NextResponse } from 'next/server';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  destination: string;
  message: string;
}

// Simple in-memory storage for demo (replace with database in production)
const contactMessages: ContactFormData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();

    // Validate required fields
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

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Store the message
    contactMessages.push(body);

    console.log('[v0] New contact form submission:', {
      name: `${body.firstName} ${body.lastName}`,
      email: body.email,
      destination: body.destination,
      timestamp: new Date().toISOString(),
    });

    // In a real application, you would:
    // 1. Save to database
    // 2. Send confirmation email to user
    // 3. Send notification email to admin
    // 4. Integrate with CRM or email marketing service

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your inquiry. We will contact you soon!',
        totalMessages: contactMessages.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to retrieve all messages (for admin panel)
export async function GET() {
  return NextResponse.json(
    {
      messages: contactMessages,
      total: contactMessages.length,
    },
    { status: 200 }
  );
}
