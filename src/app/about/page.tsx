import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Award, Leaf, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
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
      </div>
    </div>
  );
}
