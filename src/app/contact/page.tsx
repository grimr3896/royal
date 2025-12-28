
import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Get in Touch
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            We'd love to hear from you. Whether you have a question about our services or want to start planning your event, we're here to help.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-headline font-bold mb-4">Contact Information</h2>
              <ul className="space-y-4 text-lg">
                <li className="flex items-center gap-3">
                  <Phone className="w-6 h-6 text-accent" />
                  <a href="tel:+1234567890" className="hover:text-primary">(123) 456-7890</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-accent" />
                  <a href="mailto:contact@evergreenevents.com" className="hover:text-primary">contact@evergreenevents.com</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-accent mt-1" />
                  <span>123 Catering Lane, Foodville, ST 12345</span>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-headline font-bold mb-4">Business Hours</h2>
              <ul className="space-y-2 text-lg text-muted-foreground">
                  <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
                  <li>Saturday: 10:00 AM - 4:00 PM</li>
                  <li>Sunday: By Appointment</li>
              </ul>
            </div>
          </div>
          <div className="h-96 w-full rounded-lg overflow-hidden shadow-xl">
             <Image
                src="https://picsum.photos/seed/map/1200/800"
                alt="Map to Evergreen Events"
                width={1200}
                height={800}
                className="w-full h-full object-cover"
                data-ai-hint="map location"
              />
          </div>
        </div>
      </div>
    </div>
  );
}
