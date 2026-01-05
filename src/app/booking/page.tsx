import { BookingForm } from '@/components/booking/BookingForm';

export default function BookingPage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  return (
    <div className="bg-secondary">
      <div className="container mx-auto max-w-4xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Book Our Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            Tell us about your event, and we'll provide you with a personalized quote.
          </p>
        </div>

        <div className="mt-16 bg-background p-8 rounded-lg shadow-lg">
          <BookingForm selectedService={searchParams.service} />
        </div>
      </div>
    </div>
  );
}
