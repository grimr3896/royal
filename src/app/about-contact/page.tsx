

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import * as LucideIcons from 'lucide-react';
import { Award, Leaf, ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useState, useEffect } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const iconMap: { [key: string]: React.ComponentType<any> } = {
    ShieldCheck,
    Leaf,
    Award,
    Mail,
    MapPin,
    Phone,
    ...LucideIcons
};

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 32 32" fill="currentColor" {...props}>
        <path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2Zm7.5 20.4a2.5 2.5 0 0 1-1.3.8 5.7 5.7 0 0 1-2.9.4 9.4 9.4 0 0 1-5.1-1.7 10.3 10.3 0 0 1-3.6-4.5 9.2 9.2 0 0 1-.9-5.1 6.5 6.5 0 0 1 2.2-4.9 3.1 3.1 0 0 1 2.3-1 2 2 0 0 1 1.6.8l.5.9a1.6 1.6 0 0 1-.1 1.6l-.9 1.4a.5.5 0 0 0 0 .8l2.2 2.6a5.5 5.5 0 0 0 2.8 2.3.5.5 0 0 0 .8-.1l.9-1.2a1.6 1.6 0 0 1 1.7-.3l1.1.5a2.5 2.5 0 0 1 1.5 2.2Z"/>
    </svg>
);

const defaultAboutContent = {
    story: {
        supertitle: "Our Story",
        title: "Rooted in Family, Grown with Passion",
        subtitle: "A tradition of culinary excellence and heartfelt service.",
        paragraph1: "Savie Royal Kitchen was founded over two decades ago with a simple mission: to bring people together over unforgettable meals. What started in a small family kitchen has blossomed into one of the region's most trusted catering companies, serving everything from joyous weddings to solemn memorials.",
        paragraph2: "Our founder, guided by generations of family recipes and a passion for hospitality, built this company on the core values of quality, reliability, and respect. Today, we continue that legacy, treating every event as if it were for our own family.",
        imageUrl: PlaceHolderImages.find(p => p.id === 'about-team')?.imageUrl,
    },
    values: {
        supertitle: "Our Values",
        subtitle: "The principles that guide every dish we create and every event we serve.",
        items: [
            { icon: "ShieldCheck", title: "Unwavering Reliability", description: "We honor our commitments. Our clients trust us to be there, on time and fully prepared, allowing them to be present for their important moments without worry." },
            { icon: "Leaf", title: "Commitment to Hygiene", description: "Our kitchens and on-site operations adhere to the strictest hygiene standards. The health and safety of your guests is our paramount concern." },
            { icon: "Award", title: "Professionalism & Care", description: "Our staff are more than just servers; they are trained professionals who bring a sense of care and respect to every interaction, ensuring a comfortable and welcoming atmosphere." }
        ]
    },
    contact: {
        supertitle: "Get in Touch",
        subtitle: "We'd love to hear from you. Whether you have a question about our services or want to start planning your event, we're here to help.",
        phone1: "0718469682",
        phone2: "0711665382",
        email: "contact@savie.com",
        whatsapp1: "0718469682",
        whatsapp2: "0711665382",
        mapImageUrl: PlaceHolderImages.find(p => p.id === 'contact-map')?.imageUrl,
        hours: [
            "Monday - Friday: 9:00 AM - 6:00 PM",
            "Saturday: 10:00 AM - 4:00 PM",
            "Sunday: By Appointment"
        ]
    }
};


export default function AboutContactPage() {
    const [content, setContent] = useLocalStorage('aboutPageContent', defaultAboutContent);
    const [isClient, setIsClient] = useState(false);
    useEffect(() => setIsClient(true), []);

    
    const displayContent = isClient ? content : defaultAboutContent;
    const { story, values, contact } = displayContent;
    
    if (!isClient) {
        // Render a placeholder or null on the server to avoid hydration mismatch
        return (
            <div className="bg-background">
                <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
                     <div className="text-center">
                        <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
                            {defaultAboutContent.story.supertitle}
                        </h1>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                            {defaultAboutContent.story.subtitle}
                        </p>
                    </div>
                </div>
            </div>
        );
    }
  
    return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            {story.supertitle}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            {story.subtitle}
          </p>
        </div>

        <div className="mt-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="relative h-80 lg:h-full">
            {story.imageUrl && (
              <Image
                className="rounded-lg shadow-xl object-cover"
                src={story.imageUrl}
                alt="Our Story Image"
                fill
                data-ai-hint="chefs cooking"
              />
            )}
          </div>
          <div>
            <h2 className="text-3xl font-headline font-extrabold tracking-tight">
              {story.title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {story.paragraph1}
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              {story.paragraph2}
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/booking">Plan Your Event With Us</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <div className="text-center">
            <h2 className="text-3xl font-headline font-extrabold tracking-tight">{values.supertitle}</h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
              {values.subtitle}
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
             {values.items.map((item, index) => {
                const Icon = iconMap[item.icon] || ShieldCheck;
                return (
                    <div key={index} className="text-center">
                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground mx-auto">
                            <Icon className="h-6 w-6" />
                        </div>
                        <div className="mt-5">
                            <h3 className="text-lg leading-6 font-medium">{item.title}</h3>
                            <p className="mt-2 text-base text-muted-foreground">
                            {item.description}
                            </p>
                        </div>
                    </div>
                );
             })}
          </div>
        </div>

        <div className="mt-24 pt-16 border-t">
          <div className="text-center">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl text-primary">
              {contact.supertitle}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
              {contact.subtitle}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-headline font-bold mb-4">Contact Information</h2>
                <ul className="space-y-4 text-lg">
                  <li className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-accent" />
                    <a href={`tel:${contact.phone1}`} className="hover:text-primary">{contact.phone1}</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-accent" />
                    <a href={`tel:${contact.phone2}`} className="hover:text-primary">{contact.phone2}</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-6 h-6 text-accent" />
                    <a href={`mailto:${contact.email}`} className="hover:text-primary">{contact.email}</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <WhatsAppIcon className="w-6 h-6 text-accent" />
                    <a href={`https://wa.me/${contact.whatsapp1}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Chat on WhatsApp ({contact.whatsapp1})</a>
                  </li>
                   <li className="flex items-center gap-3">
                    <WhatsAppIcon className="w-6 h-6 text-accent" />
                    <a href={`https://wa.me/${contact.whatsapp2}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Chat on WhatsApp ({contact.whatsapp2})</a>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-headline font-bold mb-4">Business Hours</h2>
                <ul className="space-y-2 text-lg text-muted-foreground">
                    {contact.hours.map((hour, index) => (
                        <li key={index}>{hour}</li>
                    ))}
                </ul>
              </div>
            </div>
            <div className="h-96 w-full rounded-lg overflow-hidden shadow-xl">
               {contact.mapImageUrl && (<Image
                  src={contact.mapImageUrl}
                  alt="Map to Savie Royal Kitchen"
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover"
                  data-ai-hint="map location"
                />)}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
