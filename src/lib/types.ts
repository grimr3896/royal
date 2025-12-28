import type { LucideIcon } from 'lucide-react';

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
  title: string;
  description: string;
  eventTypes: string;
  icon?: LucideIcon;
};

export type Package = {
  title: string;
  description: string;
  features: string[];
  guestCount: string;
  image: string;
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
  eventType: string;
  eventDate: Date;
  location: string;
  guestCount: number;
  services: string[];
  status: 'Pending' | 'Confirmed' | 'Completed';
};
