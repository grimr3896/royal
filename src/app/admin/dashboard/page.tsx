import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getServices, getPackages, getGalleryImages } from "@/lib/data-loaders"
import { ServicesCms } from "@/components/admin/ServicesCms";
import { PackagesCms } from "@/components/admin/PackagesCms";
import { GalleryCms } from "@/components/admin/GalleryCms";

export default async function AdminDashboardPage() {
  const rawServices = await getServices();
  const packages = await getPackages();
  const galleryImages = await getGalleryImages();

  // Remove non-serializable 'icon' property before passing to client component
  const services = rawServices.map(({ icon, ...rest }) => rest);

  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Admin Dashboard
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            Manage your website content.
          </p>
        </div>

        <div className="mt-16">
          <Tabs defaultValue="services">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="packages">Packages</TabsTrigger>
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
            </TabsList>
            <TabsContent value="services">
                <ServicesCms services={services} />
            </TabsContent>
            <TabsContent value="packages">
                <PackagesCms packages={packages} />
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
