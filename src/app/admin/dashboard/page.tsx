import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getServices, getPackages, getGalleryImages, getBookings } from "@/lib/data-loaders"
import { ServicesCms } from "@/components/admin/ServicesCms";
import { PackagesCms } from "@/components/admin/PackagesCms";
import { GalleryCms } from "@/components/admin/GalleryCms";
import { BookingsCms } from "@/components/admin/BookingsCms";

export default async function AdminDashboardPage() {
  const services = await getServices();
  const packages = await getPackages();
  const galleryImages = await getGalleryImages();
  const bookings = await getBookings();
  
  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Admin Dashboard
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            Manage your website content and bookings.
          </p>
        </div>

        <div className="mt-16">
          <Tabs defaultValue="bookings">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="packages">Packages</TabsTrigger>
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
            </TabsList>
             <TabsContent value="bookings">
                <BookingsCms bookings={bookings} />
            </TabsContent>
            <TabsContent value="services">
                <ServicesCms services={services} galleryImages={galleryImages} />
            </TabsContent>
            <TabsContent value="packages">
                <PackagesCms packages={packages} galleryImages={galleryImages} />
            </TabsContent>
            <TabsContent value="gallery">
                <GalleryCms images={galleryImages} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
