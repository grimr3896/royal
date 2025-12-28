import type { ServiceCategory, Package, Testimonial, GalleryImage, Booking } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase, Heart, Home, PartyPopper, Tent, UtensilsCrossed, Users, Wind, Flower } from 'lucide-react';

export const serviceCategories: ServiceCategory[] = [
  {
    title: 'Catering Services',
    description: 'Exquisite food tailored to your event\'s theme and your guests\' tastes.',
    services: [
      {
        title: 'Wedding Catering',
        description: 'Create a memorable dining experience for your special day with our elegant menus and impeccable service.',
        eventTypes: 'Weddings, Receptions, Rehearsal Dinners',
        icon: Heart,
      },
      {
        title: 'Funeral Catering',
        description: 'Providing respectful and discreet catering services to honor your loved ones during times of remembrance.',
        eventTypes: 'Memorial Services, Wakes, Receptions',
      },
      {
        title: 'Corporate Catering',
        description: 'Professional catering for business meetings, conferences, and corporate events. Impress your clients and colleagues.',
        eventTypes: 'Conferences, Office Lunches, Holiday Parties',
        icon: Briefcase,
      },
      {
        title: 'Private Events',
        description: 'From birthday parties to family gatherings, we provide delicious food for any celebration.',
        eventTypes: 'Birthdays, Anniversaries, Graduations',
        icon: PartyPopper,
      },
    ],
  },
  {
    title: 'Guest Services',
    description: 'Professional staff to ensure your event runs smoothly from start to finish.',
    services: [
      {
        title: 'Professional Waiters & Servers',
        description: 'Our trained and courteous staff will attend to your guests\' needs with professionalism and grace.',
        eventTypes: 'All event types',
        icon: Users,
      },
      {
        title: 'Table Setup & Clearing',
        description: 'We handle the complete setup of dining tables and ensure timely clearing to maintain a pristine environment.',
        eventTypes: 'Seated Dinners, Receptions',
        icon: UtensilsCrossed,
      },
      {
        title: 'Buffet Management',
        description: 'Expert management of buffet stations to ensure food is always fresh, accessible, and beautifully presented.',
        eventTypes: 'Buffet-style Events, Conferences',
        icon: UtensilsCrossed,
      },
    ],
  },
  {
    title: 'Event Decoration',
    description: 'Transform your venue with our elegant and creative decoration services.',
    services: [
      {
        title: 'Tent Setup',
        description: 'High-quality tents for outdoor events, providing shelter and a defined space for your celebration.',
        eventTypes: 'Outdoor Weddings, Garden Parties',
        icon: Tent,
      },
      {
        title: 'Table & Chair Décor',
        description: 'Beautiful linens, chair covers, and centerpieces to match your event\'s theme and color scheme.',
        eventTypes: 'All event types',
        icon: Flower,
      },
      {
        title: 'Floral & Theme Decoration',
        description: 'Stunning floral arrangements and complete theme execution to create a captivating atmosphere for your guests.',
        eventTypes: 'Weddings, Themed Parties, Corporate Galas',
        icon: Flower,
      },
    ],
  },
];

export const packages: Package[] = [
  {
    title: 'The Wedding Package',
    description: 'An all-inclusive package for a perfect wedding celebration.',
    guestCount: '50-200 guests',
    image: PlaceHolderImages.find(p => p.id === 'service-wedding')?.imageUrl ?? '',
    features: [
      '3-Course Plated Dinner or Premium Buffet',
      'Full Serving Staff & Buffet Management',
      'Elegant Table & Chair Décor',
      'Custom Floral Centerpieces',
      'Welcome Drinks & Canapés',
    ],
  },
  {
    title: 'The Funeral Package',
    description: 'A respectful and comprehensive service for memorial gatherings.',
    guestCount: '30-150 guests',
    image: PlaceHolderImages.find(p => p.id === 'service-funeral')?.imageUrl ?? '',
    features: [
      'Hot & Cold Buffet Selection',
      'Discreet and Professional Staff',
      'Tea, Coffee, and Refreshments',
      'Simple, elegant table setup',
      'Seamless setup and clearing',
    ],
  },
  {
    title: 'The Corporate Package',
    description: 'Professional and efficient catering for your business events.',
    guestCount: '20-500 guests',
    image: PlaceHolderImages.find(p => p.id === 'service-corporate')?.imageUrl ?? '',
    features: [
      'Working Lunch Boxes or Buffet',
      'All-day Coffee, Tea & Pastries',
      'Professional On-site Staff',
      'Projector & Screen setup assistance',
      'Branded Napkins & Materials (Optional)',
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah & Tom',
    role: 'Wedding Client',
    quote: 'Evergreen Events made our wedding day absolutely perfect. The food was divine, and the staff was so attentive. Our guests are still talking about the salmon!',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-1')?.imageUrl ?? '',
  },
  {
    name: 'David Chen',
    role: 'Corporate Event Planner',
    quote: 'For our annual conference, we needed reliability and class. Evergreen delivered on both. The setup was professional, and the food was a huge hit. We\'ll be booking them again next year.',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-3')?.imageUrl ?? '',
  },
  {
    name: 'The Miller Family',
    role: 'Memorial Service',
    quote: 'During a difficult time, the team at Evergreen was incredibly respectful and compassionate. They handled everything with such care, which allowed us to focus on family. We are so grateful.',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-2')?.imageUrl ?? '',
  },
];

export const galleryImages: GalleryImage[] = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));

export const bookings: Booking[] = [
  {
    id: 'BK001',
    name: 'John Doe',
    email: 'john.doe@example.com',
    eventType: 'Wedding',
    eventDate: new Date('2024-09-21'),
    location: 'Sunnyvale Gardens',
    guestCount: 150,
    services: ['Catering', 'Decoration'],
    status: 'Confirmed',
  },
  {
    id: 'BK002',
    name: 'Jane Smith',
    email: 'jane.s@workplace.com',
    eventType: 'Corporate Event',
    eventDate: new Date('2024-08-15'),
    location: 'Downtown Conference Hall',
    guestCount: 300,
    services: ['Catering', 'Guest Services'],
    status: 'Completed',
  },
  {
    id: 'BK003',
    name: 'Alice Williams',
    email: 'alice.w@email.com',
    eventType: 'Private Party',
    eventDate: new Date('2024-09-01'),
    location: '123 Private Residence Rd',
    guestCount: 50,
    services: ['Catering'],
    status: 'Pending',
  },
    {
    id: 'BK004',
    name: 'Robert Brown',
    email: 'robert.b@example.com',
    eventType: 'Funeral',
    eventDate: new Date('2024-07-30'),
    location: 'Community Grace Hall',
    guestCount: 80,
    services: ['Catering', 'Guest Services'],
    status: 'Completed',
  },
  {
    id: 'BK005',
    name: 'Emily Johnson',
    email: 'em.j@email.com',
    eventType: 'Wedding',
    eventDate: new Date('2024-10-12'),
    location: 'The Grand Ballroom',
    guestCount: 200,
    services: ['Catering', 'Guest Services', 'Decoration'],
    status: 'Confirmed',
  },
];
