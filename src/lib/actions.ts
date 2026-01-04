'use server';

import { z } from 'zod';
import { Resend } from 'resend';
import { format } from 'date-fns';
import { revalidatePath } from 'next/cache';
import { writeFile, readFile } from 'fs/promises';
import path from 'path';
import { serviceCategories as staticServiceCategories } from '@/lib/data';
import type { Service, Package, GalleryImage, Booking } from './types';


// --- Data paths ---
const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const SERVICES_PATH = path.join(DATA_DIR, 'services.json');
const PACKAGES_PATH = path.join(DATA_DIR, 'packages.json');
const GALLERY_PATH = path.join(DATA_DIR, 'gallery.json');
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
    return {
      message: 'There was an error saving your request. Please try again later.',
      success: false,
    };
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

  revalidatePath('/admin/dashboard');
  return {
    message: 'Thank you for your request! We will contact you shortly with a detailed quote.',
    success: true,
  };
}

export async function updateBookingStatus(bookingId: string, status: 'Pending' | 'Confirmed' | 'Completed') {
    try {
        const bookings = await readData(BOOKINGS_PATH);
        const bookingIndex = bookings.findIndex((b: Booking) => b.id === bookingId);

        if (bookingIndex === -1) {
            return { success: false, message: 'Booking not found.' };
        }

        bookings[bookingIndex].status = status;
        await writeData(BOOKINGS_PATH, bookings);

        revalidatePath('/admin/dashboard');
        return { success: true, message: `Booking status updated to ${status}.` };
    } catch (error) {
        console.error('Error updating booking status:', error);
        return { success: false, message: 'Failed to update booking status.' };
    }
}


// CMS Actions

async function getFilePath(collectionName: string) {
    switch (collectionName) {
        case 'services': return SERVICES_PATH;
        case 'packages': return PACKAGES_PATH;
        case 'galleryImages': return GALLERY_PATH;
        default: throw new Error('Invalid collection name');
    }
}

export async function deleteCmsItem(collectionName: string, docId: string) {
    const filePath = await getFilePath(collectionName);
    
    try {
        const items = await readData(filePath);
        const updatedItems = items.filter((item: any) => item.id !== docId);
        await writeData(filePath, updatedItems);
    } catch (error) {
        return { success: false, message: 'Failed to delete item from local file.' };
    }

    revalidatePath('/admin/dashboard');
    revalidatePath('/services');
    revalidatePath('/packages');
    revalidatePath('/gallery');
    return { success: true, message: 'Item deleted successfully.' };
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
    const parsed = serviceSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!parsed.success) {
        return { message: 'Invalid form data.' };
    }

    const newService = {
        ...parsed.data,
        id: `${Date.now()}` // Simple unique ID
    };
    
    try {
        const services = await readData(SERVICES_PATH);
        
        // Find matching static category to get description
        const staticCategory = staticServiceCategories.find(sc => sc.title === newService.category);

        const serviceToSave: Service = {
            ...newService,
            description: newService.description,
        };

        services.push(serviceToSave);
        await writeData(SERVICES_PATH, services);
    } catch (error) {
        return { message: 'Failed to add service to local file.' };
    }

    revalidatePath('/admin/dashboard');
    revalidatePath('/services');
    return { message: 'Service added successfully.' };
}

const packageSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  guestCount: z.string().min(3),
  imageUrl: z.string().url(),
  features: z.string().min(10).transform(val => val.split(',').map(s => s.trim())),
});

export async function addPackage(prevState: any, formData: FormData) {
    const parsed = packageSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!parsed.success) {
        console.log(parsed.error);
        return { message: 'Invalid form data.' };
    }

    const newPackage: Omit<Package, 'id'> = parsed.data;

    const packageToSave = {
        ...newPackage,
        id: `${Date.now()}`
    };

    try {
        const packages = await readData(PACKAGES_PATH);
        packages.push(packageToSave);
        await writeData(PACKAGES_PATH, packages);
    } catch (error) {
        return { message: 'Failed to add package to local file.' };
    }

    revalidatePath('/admin/dashboard');
    revalidatePath('/packages');
    revalidatePath('/services');
    return { message: 'Package added successfully.' };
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
        const publicDir = path.join(process.cwd(), 'public', 'uploads');
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const filename = `${Date.now()}-${imageFile.name.replace(/\s/g, '_')}`;
        const imagePath = path.join(publicDir, filename);

        try {
            await require('fs/promises').mkdir(publicDir, { recursive: true });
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

    const newImage: GalleryImage = {
        imageUrl: finalImageUrl,
        imageHint: parsed.data.imageHint,
        id: `${Date.now()}`
    };

    try {
        const images = await readData(GALLERY_PATH);
        images.push(newImage);
        await writeData(GALLERY_PATH, images);
    } catch (error) {
        return { message: 'Failed to add image to local file.' };
    }
    
    revalidatePath('/admin/dashboard');
    revalidatePath('/gallery');
    return { message: 'Image added successfully.' };
}
