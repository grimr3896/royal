import type { LucideIcon } from 'lucide-react';
import type { Timestamp } from 'firebase/firestore';

export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
};

export type ServiceCategory = {
  title: string;
  description: string;
  services: Service[];
};

export type Service = {
  id: string; // Document ID from Firestore
  title: string;
  description: string;
  eventTypes: string;
  category: string; // e.g., "Catering Services"
  icon?: LucideIcon; // Icon will be mapped client-side based on title/category
  imageUrl?: string;
  imageHint?: string;
};

export type Package = {
  id: string; // Document ID from Firestore
  title: string;
  description: string;
  features: string[];
  guestCount: string;
  imageUrl: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export type GalleryImage = {
  id: string; // Firestore document ID
  imageUrl: string;
  imageHint: string;
};

export type Booking = {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventDate: Date;
  location: string;
  guestCount: number;
  services: string[];
  status: 'Pending' | 'Confirmed' | 'Completed';
  createdAt: Timestamp;
};
