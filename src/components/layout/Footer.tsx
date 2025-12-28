import { Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 32 32" fill="currentColor" {...props}>
        <path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2Zm7.5 20.4a2.5 2.5 0 0 1-1.3.8 5.7 5.7 0 0 1-2.9.4 9.4 9.4 0 0 1-5.1-1.7 10.3 10.3 0 0 1-3.6-4.5 9.2 9.2 0 0 1-.9-5.1 6.5 6.5 0 0 1 2.2-4.9 3.1 3.1 0 0 1 2.3-1 2 2 0 0 1 1.6.8l.5.9a1.6 1.6 0 0 1-.1 1.6l-.9 1.4a.5.5 0 0 0 0 .8l2.2 2.6a5.5 5.5 0 0 0 2.8 2.3.5.5 0 0 0 .8-.1l.9-1.2a1.6 1.6 0 0 1 1.7-.3l1.1.5a2.5 2.5 0 0 1 1.5 2.2Z"/>
    </svg>
)

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-headline font-bold">Evergreen Events</h3>
            <p className="text-muted-foreground">
              Exceptional catering and event services for life’s most important moments.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-headline font-semibold">Contact Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:+1234567890" className="hover:text-primary">(123) 456-7890</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent" />
                <a href="mailto:contact@evergreenevents.com" className="hover:text-primary">contact@evergreenevents.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" />
                <span>123 Catering Lane, Foodville, ST 12345</span>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-headline font-semibold">Business Hours</h3>
            <ul className="space-y-2 text-muted-foreground">
                <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
                <li>Saturday: 10:00 AM - 4:00 PM</li>
                <li>Sunday: By Appointment</li>
            </ul>
             <div className="flex items-center space-x-3">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <WhatsAppIcon className="w-6 h-6" />
                <span className="sr-only">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-muted-foreground">&copy; {new Date().getFullYear()} Evergreen Events. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
