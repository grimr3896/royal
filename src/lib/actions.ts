'use server';

import { z } from 'zod';
import { Resend } from 'resend';
import { format } from 'date-fns';
import { addDoc, collection, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase/server';
import { revalidatePath } from 'next/cache';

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

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'grimr3896@gmail.com';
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

  // Save to Firestore if db is initialized
  if (db) {
    try {
      await addDoc(collection(db, 'bookings'), {
        ...data,
        eventDate: new Date(data.eventDate),
        status: 'Pending',
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Firestore write failed:', error);
      return {
        message: 'There was an error saving your request. Please try again later.',
        success: false,
      };
    }
  } else {
    console.log('Database not configured. Skipping Firestore write.');
  }
  
  if (process.env.RESEND_API_KEY) {
     try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const formattedDate = format(new Date(data.eventDate), 'PPP');

        // 1. Send confirmation email to the client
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

        // 2. Send notification email to the admin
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
        // Don't block the user, as the data is already saved.
        // Log the error for the developer to investigate.
      }
  } else {
    console.warn('RESEND_API_KEY is not set. Skipping email sending.');
  }

  return {
    message: 'Thank you for your request! We will contact you shortly with a detailed quote.',
    success: true,
  };
}

export async function updateBookingStatus(bookingId: string, status: 'Pending' | 'Confirmed' | 'Completed') {
    if (!db) {
        console.error('Database not configured. Cannot update booking status.');
        throw new Error('Database not configured.');
    }

    const bookingRef = doc(db, 'bookings', bookingId);
    try {
        await updateDoc(bookingRef, { status: status });
        revalidatePath('/admin/dashboard'); // This will trigger a data re-fetch on the client
        return { success: true, message: `Booking status updated to ${status}.` };
    } catch (error) {
        console.error('Error updating booking status:', error);
        return { success: false, message: 'Failed to update booking status.' };
    }
}
