'use server';

import { z } from 'zod';
import { Resend } from 'resend';
import { format } from 'date-fns';
import { addDoc, collection, doc, serverTimestamp, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/firebase/server';
import { revalidatePath } from 'next/cache';
import { writeFile } from 'fs/promises';
import path from 'path';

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
    console.warn('Database not configured. Skipping Firestore write.');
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

  return {
    message: 'Thank you for your request! We will contact you shortly with a detailed quote.',
    success: true,
  };
}

export async function updateBookingStatus(bookingId: string, status: 'Pending' | 'Confirmed' | 'Completed') {
    if (!db) {
        console.error('Database not configured. Cannot update booking status.');
        return { success: false, message: 'Database not configured.' };
    }

    const bookingRef = doc(db, 'bookings', bookingId);
    try {
        await updateDoc(bookingRef, { status: status });
        revalidatePath('/admin/dashboard');
        return { success: true, message: `Booking status updated to ${status}.` };
    } catch (error) {
        console.error('Error updating booking status:', error);
        return { success: false, message: 'Failed to update booking status.' };
    }
}


// CMS Actions

export async function deleteCmsItem(collectionName: string, docId: string) {
    if (!db) {
        return { success: false, message: 'Database not configured.' };
    }
    try {
        await deleteDoc(doc(db, collectionName, docId));
        revalidatePath('/admin/dashboard');
        revalidatePath('/services');
        revalidatePath('/packages');
        revalidatePath('/gallery');
        return { success: true, message: 'Item deleted successfully.' };
    } catch (error) {
        console.error(`Error deleting item from ${collectionName}:`, error);
        return { success: false, message: 'Failed to delete item.' };
    }
}

const serviceSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  eventTypes: z.string().min(3),
  category: z.string().min(3),
  imageUrl: z.string().url(),
  imageHint: z.string(),
});

export async function addService(prevState: any, formData: FormData) {
    if (!db) return { message: 'Database not configured.' };
    
    const parsed = serviceSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!parsed.success) {
        return { message: 'Invalid form data.' };
    }

    try {
        await addDoc(collection(db, 'services'), parsed.data);
        revalidatePath('/admin/dashboard');
        revalidatePath('/services');
        return { message: 'Service added successfully.' };
    } catch (e) {
        return { message: 'Failed to add service.' };
    }
}

const packageSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  guestCount: z.string().min(3),
  imageUrl: z.string().url(),
  features: z.string().min(10).transform(val => val.split(',').map(s => s.trim())),
});

export async function addPackage(prevState: any, formData: FormData) {
    if (!db) return { message: 'Database not configured.' };
    
    const parsed = packageSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!parsed.success) {
        console.log(parsed.error);
        return { message: 'Invalid form data.' };
    }

    try {
        await addDoc(collection(db, 'packages'), parsed.data);
        revalidatePath('/admin/dashboard');
        revalidatePath('/packages');
        revalidatePath('/services');
        return { message: 'Package added successfully.' };
    } catch (e) {
        return { message: 'Failed to add package.' };
    }
}

const galleryImageSchema = z.object({
  imageUrl: z.string().url().optional().or(z.literal('')),
  imageFile: z.instanceof(File).optional(),
  imageHint: z.string().min(2),
}).refine(data => data.imageUrl || data.imageFile, {
    message: "Either an image URL or an image file must be provided.",
    path: ["imageUrl"],
});

export async function addGalleryImage(prevState: any, formData: FormData): Promise<{ message: string }> {
    if (!db) return { message: 'Database not configured.' };

    const rawData = {
        imageUrl: formData.get('imageUrl'),
        imageFile: formData.get('imageFile'),
        imageHint: formData.get('imageHint')
    };

    const parsed = galleryImageSchema.safeParse(rawData);

    if (!parsed.success) {
        return { message: parsed.error.flatten().fieldErrors.imageUrl?.[0] || 'Invalid form data.' };
    }

    let finalImageUrl = parsed.data.imageUrl;
    const imageFile = parsed.data.imageFile;

    if (imageFile && imageFile.size > 0) {
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const filename = `${Date.now()}-${imageFile.name}`;
        const imagePath = path.join(process.cwd(), 'public', 'uploads', filename);

        try {
            await writeFile(imagePath, buffer);
            finalImageUrl = `/uploads/${filename}`;
        } catch (e) {
            console.error('Failed to write file:', e);
            return { message: 'Failed to upload image.' };
        }
    }
    
    if (!finalImageUrl) {
        return { message: 'Image URL is missing.' };
    }

    try {
        await addDoc(collection(db, 'galleryImages'), {
            imageUrl: finalImageUrl,
            imageHint: parsed.data.imageHint
        });
        revalidatePath('/admin/dashboard');
        revalidatePath('/gallery');
        return { message: 'Image added successfully.' };
    } catch (e) {
        console.error('Failed to add image to Firestore:', e);
        return { message: 'Failed to add image.' };
    }
}