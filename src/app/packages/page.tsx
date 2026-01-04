
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Package } from '@/lib/types';
import { packages as staticPackages } from '@/lib/data';

export default function PackagesPage() {
  const [packages] = useLocalStorage<Package[]>('packages', staticPackages);

  return (
    <div className="bg-secondary">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Our Packages
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            Curated experiences designed to meet the needs of your special occasion.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card key={index} className="flex flex-col bg-background">
              <CardHeader>
                {pkg.imageUrl && (
                  <div className="relative w-full h-48 mb-4">
                    <Image
                      src={pkg.imageUrl}
                      alt={pkg.title}
                      fill
                      className="rounded-t-lg object-cover"
                    />
                  </div>
                )}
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
                <Link href="/contact">Contact Us</Link>
            </Button>
        </div>

      </div>
    </div>
  );
}
