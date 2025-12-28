import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { serviceCategories } from '@/lib/data';
import { Check } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Our Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            Comprehensive solutions to ensure your event is seamless, elegant, and unforgettable.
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
                {category.services.map((service) => (
                  <Card key={service.title} className="flex flex-col">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        {service.icon && (
                          <div className="flex-shrink-0">
                            <service.icon className="h-8 w-8 text-accent" />
                          </div>
                        )}
                        <CardTitle>{service.title}</CardTitle>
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
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
