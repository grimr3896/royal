'use server';

import { z } from 'zod';
import { Resend } from 'resend';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  eventType: z.string().min(1, 'Please select an event type.'),
  eventDate: z.string().min(1, 'Please select a date.'),
  location: z.string().min(3, 'Location is required.'),
  guestCount: z.coerce.number().min(1, 'Guest count must be at least 1.'),
  services: z.array(z.string()).optional(),
  specialRequests: z.string().optional(),
});

export type FormState = {
  message: string;
  success: boolean;
  errors?: {
    [key: string]: string[] | undefined;
  };
};

// This is a mock action. In a real application, you would save this to a database.
// I'm also adding a Resend integration example, but it's commented out.
// To use it: `npm install resend` and set `RESEND_API_KEY` environment variable.
// const resend = new Resend(process.env.RESEND_API_KEY);

export async function requestQuote(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawFormData = {
    name: formData.get('name'),
    email: formData.get('email'),
    eventType: formData.get('eventType'),
    eventDate: formData.get('eventDate'),
    location: formData.get('location'),
    guestCount: formData.get('guestCount'),
    services: formData.getAll('services'),
    specialRequests: formData.get('specialRequests'),
  };
  
  const parsed = bookingSchema.safeParse(rawFormData);

  if (!parsed.success) {
    return {
      message: 'Failed to create booking. Please check your input.',
      success: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const data = parsed.data;

  console.log('New Booking Request:', data);

  // Example of sending an email notification
  /*
  try {
    await resend.emails.send({
      from: 'Evergreen Events <noreply@yourdomain.com>',
      to: ['your-admin-email@example.com'],
      subject: `New Quote Request: ${data.eventType}`,
      html: `
        <h1>New Quote Request</h1>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Event Type:</strong> ${data.eventType}</p>
        <p><strong>Event Date:</strong> ${data.eventDate}</p>
        <p><strong>Location:</strong> ${data.location}</p>
        <p><strong>Guest Count:</strong> ${data.guestCount}</p>
        <p><strong>Services:</strong> ${data.services?.join(', ')}</p>
        <p><strong>Special Requests:</strong> ${data.specialRequests}</p>
      `,
    });
  } catch (error) {
    console.error('Email sending failed:', error);
    // Don't block the user if email fails
  }
  */

  return {
    message: 'Thank you for your request! We will contact you shortly with a detailed quote.',
    success: true,
  };
}
