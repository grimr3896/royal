
import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
  isButton?: boolean;
};

export type ServiceCategory = {
  title: string;
  description: string;
  services: Omit<Service, 'id' | 'category'>[];
};

export type Service = {
  id: string; 
  title: string;
  description: string;
  eventTypes: string;
  category: string;
  icon?: LucideIcon | string; 
  imageUrl?: string;
  imageHint?: string;
};

export type Package = {
  id: string;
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
  id: string;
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
  services?: string[];
  specialRequests?: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  createdAt: Date;
};
