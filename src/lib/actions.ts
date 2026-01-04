'use server';

import { z } from 'zod';
import { Resend } from 'resend';
import { format } from 'date-fns';
import { revalidatePath } from 'next/cache';
import { writeFile, readFile } from 'fs/promises';
import path from 'path';
import type { Booking } from './types';


// --- Data paths ---
const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const BOOKINGS_PATH = path.join(DATA_DIR, 'bookings.json');

// --- Helper Functions to Read/Write JSON ---
async function readData(filePath: string) {
    try {
        const fileContent = await readFile(filePath, 'utf-8');
        return JSON.parse(fileContent);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            await require('fs/promises').mkdir(DATA_DIR, { recursive: true });
            await writeData(filePath, []);
            return [];
        }
        console.error(`Error reading data from ${filePath}:`, error);
        throw error;
    }
}

async function writeData(filePath: string, data: any) {
    try {
        await writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        console.error(`Error writing data to ${filePath}:`, error);
        throw error;
    }
}


// Booking schemas and actions
const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  phone: z.string().min(10, 'Please enter a valid phone number.'),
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

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const FROM_EMAIL = process.env.FROM_EMAIL || 'Savie Royal Kitchen <noreply@yourdomain.com>';

export async function requestQuote(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawFormData = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    eventDate: formData.get('eventDate'),
    location: formData.get('location'),
    guestCount: formData.get('guestCount'),
    services: formData.getAll('services'),
    specialRequests: formData.get('specialRequests'),
    n8nWebhookUrl: formData.get('n8nWebhookUrl'),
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

  // Local Saving
  try {
    const bookings = await readData(BOOKINGS_PATH);
    const newBooking: Omit<Booking, 'id'> = {
        ...data,
        eventDate: new Date(data.eventDate),
        status: 'Pending',
        createdAt: new Date(),
    };
    bookings.push({ ...newBooking, id: `${Date.now()}` });
    await writeData(BOOKINGS_PATH, bookings);
  } catch (error) {
    console.error('Local booking write failed:', error);
    // Don't return here, still attempt to send emails/webhook
  }
  
  const n8nWebhookUrl = rawFormData.n8nWebhookUrl as string | undefined;

  if (n8nWebhookUrl && n8nWebhookUrl.startsWith('http')) {
     try {
        await fetch(n8nWebhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
     } catch (error) {
         console.error('n8n webhook failed:', error);
         // Don't block the user flow if webhook fails
     }
  }

  if (process.env.RESEND_API_KEY) {
     try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const formattedDate = format(new Date(data.eventDate), 'PPP');

        await resend.emails.send({
          from: FROM_EMAIL,
          to: [data.email],
          subject: 'Booking Request Received',
          html: `
            <h1>Booking Request Received</h1>
            <p>Thank you for contacting us, ${data.name}.</p>
            <p>We have received your booking request for an event on ${formattedDate} and our team will review it shortly.</p>
            <p>We will contact you to confirm availability and pricing.</p>
            <br/>
            <p>Regards,</p>
            <p>The Savie Royal Kitchen Team</p>
          `,
        });

        await resend.emails.send({
            from: FROM_EMAIL,
            to: [ADMIN_EMAIL],
            subject: `New Quote Request from ${data.name}`,
            html: `
              <h1>New Quote Request</h1>
              <p><strong>Name:</strong> ${data.name}</p>
              <p><strong>Email:</strong> ${data.email}</p>
              <p><strong>Phone:</strong> ${data.phone}</p>
              <hr/>
              <p><strong>Event Date:</strong> ${formattedDate}</p>
              <p><strong>Location:</strong> ${data.location}</p>
              <p><strong>Guest Count:</strong> ${data.guestCount}</p>
              <p><strong>Services:</strong> ${data.services?.join(', ') || 'None'}</p>
              <p><strong>Special Requests:</strong> ${data.specialRequests || 'None'}</p>
            `,
          });

      } catch (error) {
        console.error('Email sending failed:', error);
      }
  } else {
    console.warn('RESEND_API_KEY is not set. Skipping email sending.');
  }

  revalidatePath('/admin/dashboard'); // This might not be needed if admin is all client-side
  return {
    message: 'Thank you for your request! We will contact you shortly with a detailed quote.',
    success: true,
  };
}
