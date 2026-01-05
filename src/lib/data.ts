
import type { ServiceCategory, Package, Testimonial } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase, Cake, GlassWater, Heart, PartyPopper, Tent, UtensilsCrossed, Users, Award, Flower, Lightbulb } from 'lucide-react';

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
        imageUrl: PlaceHolderImages.find(p => p.id === 'service-wedding')?.imageUrl ?? '',
        imageHint: 'wedding reception',
      },
      {
        title: 'Funeral Catering',
        description: 'Providing respectful and discreet catering services to honor your loved ones during times of remembrance.',
        eventTypes: 'Memorial Services, Wakes, Receptions',
        icon: Heart,
        imageUrl: PlaceHolderImages.find(p => p.id === 'service-funeral')?.imageUrl ?? '',
        imageHint: 'quiet gathering',
      },
      {
        title: 'Corporate Catering',
        description: 'Professional catering for business meetings, conferences, and corporate events. Impress your clients and colleagues.',
        eventTypes: 'Conferences, Office Lunches, Holiday Parties',
        icon: Briefcase,
        imageUrl: PlaceHolderImages.find(p => p.id === 'service-corporate')?.imageUrl ?? '',
        imageHint: 'business meeting',
      },
      {
        title: 'Private Events',
        description: 'From birthday parties to family gatherings, we provide delicious food for any celebration.',
        eventTypes: 'Birthdays, Anniversaries, Graduations',
        icon: PartyPopper,
        imageUrl: PlaceHolderImages.find(p => p.id === 'service-private')?.imageUrl ?? '',
        imageHint: 'family celebration',
      },
      {
        title: 'Cocktail Receptions',
        description: 'Elegant canapés, hors d\'oeuvres, and beverage services for sophisticated cocktail parties and social mixers.',
        eventTypes: 'Mixers, Product Launches, Pre-Dinner Events',
        icon: GlassWater,
        imageUrl: PlaceHolderImages.find(p => p.id === 'gallery-cocktail')?.imageUrl ?? '',
        imageHint: 'catered food',
      },
      {
        title: 'Dessert & Cake Service',
        description: 'Beautifully crafted dessert tables, custom cakes, and sweet treats to provide a sweet ending to your event.',
        eventTypes: 'Weddings, Birthdays, Special Celebrations',
        icon: Cake,
        imageUrl: PlaceHolderImages.find(p => p.id === 'gallery-dessert')?.imageUrl ?? '',
        imageHint: 'dessert table',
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
        imageUrl: PlaceHolderImages.find(p => p.id === 'service-staff')?.imageUrl ?? '',
        imageHint: 'professional server',
      },
      {
        title: 'Table Setup & Clearing',
        description: 'We handle the complete setup of dining tables and ensure timely clearing to maintain a pristine environment.',
        eventTypes: 'Seated Dinners, Receptions',
        icon: UtensilsCrossed,
        imageUrl: PlaceHolderImages.find(p => p.id === 'hero-main')?.imageUrl ?? '',
        imageHint: 'event table',
      },
      {
        title: 'Buffet Management',
        description: 'Expert management of buffet stations to ensure food is always fresh, accessible, and beautifully presented.',
        eventTypes: 'Buffet-style Events, Conferences',
        icon: UtensilsCrossed,
        imageUrl: PlaceHolderImages.find(p => p.id === 'gallery-buffet')?.imageUrl ?? '',
        imageHint: 'buffet spread',
      },
      {
        title: 'Event Coordination',
        description: 'On-site coordination to manage vendors, timelines, and logistics, ensuring your event unfolds flawlessly.',
        eventTypes: 'Large-scale events, Weddings, Conferences',
        icon: Award,
        imageUrl: PlaceHolderImages.find(p => p.id === 'about-team')?.imageUrl ?? '',
        imageHint: 'catering team',
      },
    ],
  },
  {
    title: 'Event Decoration',
    description: 'Transform your venue with our elegant and creative decoration services.',
    services: [
      {
        title: 'Tent & Marquee Setup',
        description: 'High-quality tents and marquees for outdoor events, providing shelter and a defined space for your celebration.',
        eventTypes: 'Outdoor Weddings, Garden Parties, Festivals',
        icon: Tent,
        imageUrl: PlaceHolderImages.find(p => p.id === 'gallery-tent')?.imageUrl ?? '',
        imageHint: 'event tent',
      },
      {
        title: 'Table & Chair Décor',
        description: 'Beautiful linens, chair covers, and centerpieces to match your event\'s theme and color scheme.',
        eventTypes: 'All event types',
        icon: Flower,
        imageUrl: PlaceHolderImages.find(p => p.id === 'gallery-table-decor')?.imageUrl ?? '',
        imageHint: 'table decoration',
      },
      {
        title: 'Floral & Theme Decoration',
        description: 'Stunning floral arrangements and complete theme execution to create a captivating atmosphere for your guests.',
        eventTypes: 'Weddings, Themed Parties, Corporate Galas',
        icon: Flower,
        imageUrl: PlaceHolderImages.find(p => p.id === 'gallery-floral')?.imageUrl ?? '',
        imageHint: 'floral centerpiece',
      },
       {
        title: 'Lighting & Ambiance',
        description: 'Creative lighting solutions, from string lights to uplighting, to set the perfect mood for your event.',
        eventTypes: 'Evening Events, Weddings, Parties',
        icon: Lightbulb,
        imageUrl: PlaceHolderImages.find(p => p.id === 'service-decoration')?.imageUrl ?? '',
        imageHint: 'event decor',
      },
    ],
  },
];

export const packages: Package[] = [
  {
    id: 'wedding-package',
    title: 'The Wedding Package',
    description: 'An all-inclusive package for a perfect wedding celebration.',
    guestCount: '50-200 guests',
    imageUrl: PlaceHolderImages.find(p => p.id === 'service-wedding')?.imageUrl ?? '',
    features: [
      '3-Course Plated Dinner or Premium Buffet',
      'Full Serving Staff & Buffet Management',
      'Elegant Table & Chair Décor',
      'Custom Floral Centerpieces',
      'Welcome Drinks & Canapés',
    ],
  },
  {
    id: 'funeral-package',
    title: 'The Funeral Package',
    description: 'A respectful and comprehensive service for memorial gatherings.',
    guestCount: '30-150 guests',
    imageUrl: PlaceHolderImages.find(p => p.id === 'service-funeral')?.imageUrl ?? '',
    features: [
      'Hot & Cold Buffet Selection',
      'Discreet and Professional Staff',
      'Tea, Coffee, and Refreshments',
      'Simple, elegant table setup',
      'Seamless setup and clearing',
    ],
  },
  {
    id: 'corporate-package',
    title: 'The Corporate Package',
    description: 'Professional and efficient catering for your business events.',
    guestCount: '20-500 guests',
    imageUrl: PlaceHolderImages.find(p => p.id === 'service-corporate')?.imageUrl ?? '',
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
    name: 'Amina & Juma',
    role: 'Wedding Client',
    quote: 'Savie Royal Kitchen made our wedding day absolutely perfect. The food was divine, and the staff was so attentive. Our guests are still talking about the salmon!',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-1')?.imageUrl ?? '',
  },
  {
    name: 'David Kimani',
    role: 'Corporate Event Planner',
    quote: 'For our annual conference, we needed reliability and class. Savie Royal Kitchen delivered on both. The setup was professional, and the food was a huge hit. We\'ll be booking them again next year.',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-3')?.imageUrl ?? '',
  },
  {
    name: 'The Wanjiku Family',
    role: 'Memorial Service',
    quote: 'During a difficult time, the team at Savie Royal Kitchen was incredibly respectful and compassionate. They handled everything with such care, which allowed us to focus on family. We are so grateful.',
    avatar: PlaceHolderImages.find(p => p.id === 'avatar-2')?.imageUrl ?? '',
  },
];

    
