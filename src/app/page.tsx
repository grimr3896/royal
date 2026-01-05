'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { serviceCategories as staticServiceCategories, testimonials } from '@/lib/data';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Service, ServiceCategory } from '@/lib/types';
import { useEffect, useState } from 'react';


export default function Home() {
  const defaultHeroImage = PlaceHolderImages.find(p => p.id === 'hero-main');
  const [heroImageUrl] = useLocalStorage<string | null>('heroImageUrl', defaultHeroImage?.imageUrl ?? null);
  const [services] = useLocalStorage<Service[]>('services', []);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const serviceCategoriesToDisplay = services.reduce((acc, service) => {
    let category = acc.find(c => c.title === service.category);
    if (!category) {
        const staticCategory = staticServiceCategories.find(sc => sc.title === service.category);
        category = {
            title: service.category,
            description: staticCategory?.description || 'A category of our services.',
            services: [],
        };
        acc.push(category);
    }
    if (category.services.length < 3) { // Limit services displayed per category on homepage
        category.services.push(service);
    }
    return acc;
  }, [] as ServiceCategory[]);

  
  const heroImage = isClient && heroImageUrl ? {imageUrl: heroImageUrl, description: 'Custom hero image', imageHint: 'event table'} : defaultHeroImage;


  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
          {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
             />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight">
              Exceptional Catering & Event Services for Life’s Most Important Moments
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto">
              From intimate gatherings to grand celebrations, we provide exquisite food and professional service with a personal touch.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/booking">Book Our Services</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/packages">View Our Packages</Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* Our Promise Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Promise to You</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                At Savie Royal Kitchen, we understand the importance of your special occasions. We are committed to delivering an experience marked by reliability, hygiene, and unparalleled professionalism.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-headline font-semibold">Reliability</h3>
                <p className="mt-2 text-muted-foreground">Punctual, dependable service you can count on, every time.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-headline font-semibold">Hygiene & Professionalism</h3>
                <p className="mt-2 text-muted-foreground">Impeccable standards of cleanliness with a highly-trained, courteous staff.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary mb-4">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-headline font-semibold">Attention to Detail</h3>
                <p className="mt-2 text-muted-foreground">From menu planning to venue decoration, we perfect every detail.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Services</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We offer a comprehensive range of services to make your event unforgettable.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {isClient && serviceCategoriesToDisplay.slice(0,3).map((category, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader>
                    <CardTitle>{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{category.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="link" asChild className="p-0 h-auto">
                      <Link href="/services">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">What Our Clients Say</h2>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="flex flex-col justify-between">
                  <CardContent className="pt-6">
                    <p className="italic text-muted-foreground">"{testimonial.quote}"</p>
                  </CardContent>
                  <CardFooter className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-accent text-accent-foreground">
            <div className="container max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-headline font-bold">Ready to Plan Your Perfect Event?</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg">
                    Contact us today for a personalized quote and let us bring your vision to life.
                </p>
                <Button variant="secondary" size="lg" className="mt-8" asChild>
                    <Link href="/booking">Request a Quote</Link>
                </Button>
            </div>
        </section>

      </main>
    </div>
  );
}

    