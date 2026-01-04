import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Leaf, ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';


const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 32 32" fill="currentColor" {...props}>
        <path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2Zm7.5 20.4a2.5 2.5 0 0 1-1.3.8 5.7 5.7 0 0 1-2.9.4 9.4 9.4 0 0 1-5.1-1.7 10.3 10.3 0 0 1-3.6-4.5 9.2 9.2 0 0 1-.9-5.1 6.5 6.5 0 0 1 2.2-4.9 3.1 3.1 0 0 1 2.3-1 2 2 0 0 1 1.6.8l.5.9a1.6 1.6 0 0 1-.1 1.6l-.9 1.4a.5.5 0 0 0 0 .8l2.2 2.6a5.5 5.5 0 0 0 2.8 2.3.5.5 0 0 0 .8-.1l.9-1.2a1.6 1.6 0 0 1 1.7-.3l1.1.5a2.5 2.5 0 0 1 1.5 2.2Z"/>
    </svg>
)

export default function AboutContactPage() {
  const aboutImage = PlaceHolderImages.find((p) => p.id === 'about-team');

  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Our Story
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            A tradition of culinary excellence and heartfelt service.
          </p>
        </div>

        <div className="mt-16 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="relative h-80 lg:h-full">
            {aboutImage && (
              <Image
                className="rounded-lg shadow-xl object-cover"
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
          <div>
            <h2 className="text-3xl font-headline font-extrabold tracking-tight">
              Rooted in Family, Grown with Passion
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Savie Royal Kitchen was founded over two decades ago with a simple mission: to bring people together over unforgettable meals. What started in a small family kitchen has blossomed into one of the region's most trusted catering companies, serving everything from joyous weddings to solemn memorials.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Our founder, guided by generations of family recipes and a passion for hospitality, built this company on the core values of quality, reliability, and respect. Today, we continue that legacy, treating every event as if it were for our own family.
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
            <h2 className="text-3xl font-headline font-extrabold tracking-tight">Our Values</h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
              The principles that guide every dish we create and every event we serve.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground mx-auto">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="mt-5">
                <h3 className="text-lg leading-6 font-medium">Unwavering Reliability</h3>
                <p className="mt-2 text-base text-muted-foreground">
                  We honor our commitments. Our clients trust us to be there, on time and fully prepared, allowing them to be present for their important moments without worry.
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground mx-auto">
                <Leaf className="h-6 w-6" />
              </div>
              <div className="mt-5">
                <h3 className="text-lg leading-6 font-medium">Commitment to Hygiene</h3>
                <p className="mt-2 text-base text-muted-foreground">
                  Our kitchens and on-site operations adhere to the strictest hygiene standards. The health and safety of your guests is our paramount concern.
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground mx-auto">
                <Award className="h-6 w-6" />
              </div>
              <div className="mt-5">
                <h3 className="text-lg leading-6 font-medium">Professionalism & Care</h3>
                <p className="mt-2 text-base text-muted-foreground">
                  Our staff are more than just servers; they are trained professionals who bring a sense of care and respect to every interaction, ensuring a comfortable and welcoming atmosphere.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-16 border-t">
          <div className="text-center">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl text-primary">
              Get in Touch
            </h2>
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
                    <a href="tel:0718469682" className="hover:text-primary">0718469682</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-accent" />
                    <a href="tel:0711665382" className="hover:text-primary">0711665382</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-6 h-6 text-accent" />
                    <a href="mailto:contact@savie.com" className="hover:text-primary">contact@savie.com</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <WhatsAppIcon className="w-6 h-6 text-accent" />
                    <a href="https://wa.me/0718469682" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Chat on WhatsApp (0718-469-682)</a>
                  </li>
                   <li className="flex items-center gap-3">
                    <WhatsAppIcon className="w-6 h-6 text-accent" />
                    <a href="https://wa.me/0711665382" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Chat on WhatsApp (0711-665-382)</a>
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
                  alt="Map to Savie Royal Kitchen"
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover"
                  data-ai-hint="map location"
                />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
