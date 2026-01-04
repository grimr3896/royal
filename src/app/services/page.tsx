import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { packages as staticPackages, serviceCategories as staticServiceCategories } from '@/lib/data';
import { Check, Heart, Briefcase, PartyPopper, GlassWater, Cake, Users, UtensilsCrossed, Award, Tent, Flower, Lightbulb } from 'lucide-react';
import type { Service } from '@/lib/types';
import { getServices, getPackages } from '@/lib/data-loaders';


const iconMap = {
  'Wedding Catering': Heart,
  'Corporate Catering': Briefcase,
  'Private Events': PartyPopper,
  'Cocktail Receptions': GlassWater,
  'Dessert & Cake Service': Cake,
  'Professional Waiters & Servers': Users,
  'Table Setup & Clearing': UtensilsCrossed,
  'Event Coordination': Award,
  'Tent & Marquee Setup': Tent,
  'Table & Chair Décor': Flower,
  'Floral & Theme Decoration': Flower,
  'Lighting & Ambiance': Lightbulb,
  'Funeral Catering': Heart, // Consider a more appropriate icon if available
  'Buffet Management': UtensilsCrossed,
};

function getIcon(serviceTitle: string) {
    return iconMap[serviceTitle as keyof typeof iconMap] || Check;
}


export default async function ServicesPage() {

  const services = await getServices();
  const packages = await getPackages();

  const serviceCategories = services.reduce((acc, service) => {
    let category = acc.find(c => c.title === service.category);
    if (!category) {
      const staticCategory = staticServiceCategories.find(sc => sc.title === service.category);
      category = { 
        title: service.category, 
        description: staticCategory?.description || 'Serving your needs',
        services: [] 
      };
      acc.push(category);
    }
    category.services.push(service);
    return acc;
  }, [] as { title: string; description: string; services: Service[] }[]);


  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Our Services & Packages
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            Comprehensive solutions and curated packages to ensure your event is seamless, elegant, and unforgettable.
          </p>
        </div>

        <div className="mt-16 space-y-16">
          {serviceCategories.map((category) => (
            <div key={category.title}>
              <div className="text-center mb-10">
                <h2 className="text-3xl font-headline font-bold">{category.title}</h2>
                <p className="mt-2 text-lg text-muted-foreground">{category.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.services.map((service) => {
                  const Icon = getIcon(service.title);
                  return (
                    <Card key={service.id} className="flex flex-col">
                      <CardHeader>
                        {service.imageUrl && (
                            <div className="relative w-full h-40 mb-4">
                                <Image 
                                    src={service.imageUrl} 
                                    alt={service.title} 
                                    fill 
                                    className="rounded-t-lg object-cover"
                                    data-ai-hint={service.imageHint}
                                  />
                            </div>
                        )}
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 mt-1">
                            <Icon className="h-6 w-6 text-accent" />
                          </div>
                          <CardTitle className="flex-grow">{service.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-grow space-y-4">
                        <CardDescription>{service.description}</CardDescription>
                        <div>
                          <h4 className="font-semibold text-sm mb-2 flex items-center">
                            <Check className="h-4 w-4 mr-2 text-green-600" />
                            <span>Events Supported</span>
                          </h4>
                          <p className="text-sm text-muted-foreground">{service.eventTypes}</p>
                        </div>
                      </CardContent>
                      <div className="p-6 pt-0">
                        <Button asChild className="w-full">
                          <Link href="/booking">Book This Service</Link>
                        </Button>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 pt-16 border-t">
          <div className="text-center">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight text-primary">
              Our Packages
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
              Curated experiences designed to meet the needs of your special occasion.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <Card key={pkg.id} className="flex flex-col bg-secondary">
                <CardHeader>
                  <div className="relative w-full h-48 mb-4">
                    <Image
                      src={pkg.imageUrl}
                      alt={pkg.title}
                      fill
                      className="rounded-t-lg object-cover"
                    />
                  </div>
                  <CardTitle className="font-headline text-2xl">{pkg.title}</CardTitle>
                  <CardDescription>{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="font-semibold text-sm text-muted-foreground mb-4">{pkg.guestCount}</p>
                  <ul className="space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href="/booking">Request a Quote</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          
          <div className="mt-20 text-center">
              <h3 className="text-2xl font-headline font-bold">Need a Custom Package?</h3>
              <p className="mt-2 text-lg text-muted-foreground">We are happy to create a bespoke package tailored to your exact needs.</p>
              <Button asChild className="mt-6" size="lg">
                  <Link href="/booking">Contact Us</Link>
              </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
