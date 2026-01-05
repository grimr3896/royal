
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Service, GalleryImage } from "@/lib/types";
import Image from "next/image";
import { Trash2, UploadCloud, File, Edit, X } from "lucide-react";
import { useForm, SubmitHandler, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useEffect } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { serviceCategories } from "@/lib/data";

const allStaticServices = serviceCategories.flatMap(category => 
    category.services.map(service => ({...service, id: service.title.toLowerCase().replace(/ /g, '-'), category: category.title}))
);

const n8nSchema = z.object({
  webhookUrl: z.string().url({ message: "Please enter a valid n8n webhook URL." }),
});

const serviceSchema = z.object({
  title: z.string().min(3, "Title is required."),
  description: z.string().min(10, "Description is required."),
  icon: z.string().min(1, "Icon name is required."),
  image: z.any().optional(),
  category: z.string().min(3, "Category is required."),
  eventTypes: z.string().min(3, "Event types are required."),
});

const gallerySchema = z.object({
    caption: z.string().min(3, "Caption is required."),
    image: z.any().refine(fileList => fileList.length > 0, "Image is required."),
});

const siteImagesSchema = z.object({
    heroImage: z.any().optional(),
    promiseImage: z.any().optional(),
    servicesImage: z.any().optional(),
});


const aboutPageSchema = z.object({
    story: z.object({
        supertitle: z.string().min(1),
        title: z.string().min(1),
        subtitle: z.string().min(1),
        paragraph1: z.string().min(1),
        paragraph2: z.string().min(1),
        imageUrl: z.string().url().optional(),
        image: z.any().optional(),
    }),
    values: z.object({
        supertitle: z.string().min(1),
        subtitle: z.string().min(1),
        items: z.array(z.object({
            icon: z.string().min(1),
            title: z.string().min(1),
            description: z.string().min(1),
        }))
    }),
    contact: z.object({
        supertitle: z.string().min(1),
        subtitle: z.string().min(1),
        phone1: z.string().min(1),
        phone2: z.string().min(1),
        email: z.string().email(),
        whatsapp1: z.string().min(1),
        whatsapp2: z.string().min(1),
        mapImageUrl: z.string().url().optional(),
        mapImage: z.any().optional(),
        hours: z.array(z.string().min(1))
    })
});

type N8nFormInputs = z.infer<typeof n8nSchema>;
type ServiceFormInputs = z.infer<typeof serviceSchema>;
type GalleryFormInputs = z.infer<typeof gallerySchema>;
type SiteImagesFormInputs = z.infer<typeof siteImagesSchema>;
type AboutPageInputs = z.infer<typeof aboutPageSchema>;


// Helper for image to base64
const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
});

const defaultAboutContent = {
    story: {
        supertitle: "Our Story",
        title: "Rooted in Family, Grown with Passion",
        subtitle: "A tradition of culinary excellence and heartfelt service.",
        paragraph1: "Savie Royal Kitchen was founded over two decades ago with a simple mission: to bring people together over unforgettable meals. What started in a small family kitchen has blossomed into one of the region's most trusted catering companies, serving everything from joyous weddings to solemn memorials.",
        paragraph2: "Our founder, guided by generations of family recipes and a passion for hospitality, built this company on the core values of quality, reliability, and respect. Today, we continue that legacy, treating every event as if it were for our own family.",
        imageUrl: PlaceHolderImages.find(p => p.id === 'about-team')?.imageUrl ?? "https://images.unsplash.com/photo-1621989013282-b3c864a1361b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxhZnJpY2FuJTIwY2hlZnN8ZW58MHx8fHwxNzY4NzQ5OTM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    values: {
        supertitle: "Our Values",
        subtitle: "The principles that guide every dish we create and every event we serve.",
        items: [
            { icon: "ShieldCheck", title: "Unwavering Reliability", description: "We honor our commitments. Our clients trust us to be there, on time and fully prepared, allowing them to be present for their important moments without worry." },
            { icon: "Leaf", title: "Commitment to Hygiene", description: "Our kitchens and on-site operations adhere to the strictest hygiene standards. The health and safety of your guests is our paramount concern." },
            { icon: "Award", title: "Professionalism & Care", description: "Our staff are more than just servers; they are trained professionals who bring a sense of care and respect to every interaction, ensuring a comfortable and welcoming atmosphere." }
        ]
    },
    contact: {
        supertitle: "Get in Touch",
        subtitle: "We'd love to hear from you. Whether you have a question about our services or want to start planning your event, we're here to help.",
        phone1: "0718469682",
        phone2: "0711665382",
        email: "contact@savie.com",
        whatsapp1: "0718469682",
        whatsapp2: "0711665382",
        mapImageUrl: "https://picsum.photos/seed/map/1200/800",
        hours: [
            "Monday - Friday: 9:00 AM - 6:00 PM",
            "Saturday: 10:00 AM - 4:00 PM",
            "Sunday: By Appointment"
        ]
    }
};


export default function SiteManagerPage() {
    const [webhookUrl, setWebhookUrl] = useLocalStorage('n8nWebhookUrl', '');
    const [services, setServices] = useLocalStorage<Service[]>('services', allStaticServices);
    const [galleryImages, setGalleryImages] = useLocalStorage<Omit<GalleryImage, 'id'|'imageHint'>&{caption: string}[]>('galleryImages', []);
    
    const [heroImageUrl, setHeroImageUrl] = useLocalStorage<string | null>('heroImageUrl', null);
    const [promiseImageUrl, setPromiseImageUrl] = useLocalStorage<string | null>('promiseImageUrl', null);
    const [servicesImageUrl, setServicesImageUrl] = useLocalStorage<string | null>('servicesImageUrl', null);
    
    const [aboutPageContent, setAboutPageContent] = useLocalStorage('aboutPageContent', defaultAboutContent);

    
    const [selectedGalleryFileName, setSelectedGalleryFileName] = useState<string | null>(null);
    const [editingServiceIndex, setEditingServiceIndex] = useState<number | null>(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const {
        register: registerN8n,
        handleSubmit: handleSubmitN8n,
        formState: { errors: n8nErrors }
    } = useForm<N8nFormInputs>({ resolver: zodResolver(n8nSchema), defaultValues: { webhookUrl } });

    const {
        register: registerService,
        handleSubmit: handleSubmitService,
        reset: resetServiceForm,
        setValue: setServiceValue,
        formState: { errors: serviceErrors }
    } = useForm<ServiceFormInputs>({ resolver: zodResolver(serviceSchema) });
    
    const {
        register: registerGallery,
        handleSubmit: handleSubmitGallery,
        reset: resetGalleryForm,
        watch: watchGallery,
        formState: { errors: galleryErrors }
    } = useForm<GalleryFormInputs>({ resolver: zodResolver(gallerySchema) });

    const {
        register: registerSiteImages,
        handleSubmit: handleSubmitSiteImages,
        reset: resetSiteImagesForm,
    } = useForm<SiteImagesFormInputs>({ resolver: zodResolver(siteImagesSchema) });


    const {
        register: registerAbout,
        control: controlAbout,
        handleSubmit: handleSubmitAbout,
        formState: { errors: aboutErrors }
    } = useForm<AboutPageInputs>({ 
        resolver: zodResolver(aboutPageSchema), 
        defaultValues: aboutPageContent 
    });

    const { fields: valueFields } = useFieldArray({
        control: controlAbout,
        name: "values.items",
    });

    const { fields: hoursFields } = useFieldArray({
        control: controlAbout,
        name: "contact.hours",
    });

    const galleryImageFile = watchGallery('image');

    const onN8nSubmit: SubmitHandler<N8nFormInputs> = data => {
        setWebhookUrl(data.webhookUrl);
        alert('n8n Webhook URL saved!');
    };

    const onServiceSubmit: SubmitHandler<ServiceFormInputs> = async data => {
        let imageBase64 = null;
        if (data.image && data.image.length > 0) {
            imageBase64 = await toBase64(data.image[0]);
        }

        if (editingServiceIndex !== null) {
            const updatedServices = [...services];
            const existingService = updatedServices[editingServiceIndex];
            updatedServices[editingServiceIndex] = {
                ...existingService,
                title: data.title,
                description: data.description,
                icon: data.icon,
                imageUrl: imageBase64 ?? existingService.imageUrl, 
                category: data.category,
                eventTypes: data.eventTypes,
            };
            setServices(updatedServices);
            setEditingServiceIndex(null);
        } else {
            if (!imageBase64) {
                alert("An image is required to add a new service.");
                return;
            }
            const newService: Service = { 
                id: data.title.toLowerCase().replace(/ /g, '-'),
                title: data.title,
                description: data.description,
                icon: data.icon,
                imageUrl: imageBase64,
                eventTypes: data.eventTypes,
                category: data.category,
            };
            setServices([...services, newService]);
        }
        
        resetServiceForm();
    };
    
    const onGallerySubmit: SubmitHandler<GalleryFormInputs> = async data => {
        const imageBase64 = await toBase64(data.image[0]);
        const newImage = { 
            caption: data.caption,
            imageUrl: imageBase64,
         };
        setGalleryImages([...galleryImages, newImage]);
        resetGalleryForm();
        setSelectedGalleryFileName(null);
    };

    const onSiteImagesSubmit: SubmitHandler<SiteImagesFormInputs> = async data => {
        if (data.heroImage && data.heroImage.length > 0) {
            const imageBase64 = await toBase64(data.heroImage[0]);
            setHeroImageUrl(imageBase64);
        }
        if (data.promiseImage && data.promiseImage.length > 0) {
            const imageBase64 = await toBase64(data.promiseImage[0]);
            setPromiseImageUrl(imageBase64);
        }
        if (data.servicesImage && data.servicesImage.length > 0) {
            const imageBase64 = await toBase64(data.servicesImage[0]);
            setServicesImageUrl(imageBase64);
        }
        resetSiteImagesForm();
        alert("Site images updated!");
    };
    
    const onAboutSubmit: SubmitHandler<AboutPageInputs> = async (data) => {
        const newData = { ...data };
        if (data.story.image && data.story.image.length > 0) {
            const imageBase64 = await toBase64(data.story.image[0]);
            newData.story.imageUrl = imageBase64;
        }
        if (data.contact.mapImage && data.contact.mapImage.length > 0) {
            const imageBase64 = await toBase64(data.contact.mapImage[0]);
            newData.contact.mapImageUrl = imageBase64;
        }
        // @ts-ignore
        delete newData.story.image;
        // @ts-ignore
        delete newData.contact.mapImage;
        setAboutPageContent(newData);
        alert("About page content updated!");
    };

    const deleteService = (index: number) => {
        if (confirm('Are you sure you want to remove this service?')) {
            setServices(services.filter((_, i) => i !== index));
        }
    };
    
    const deleteGalleryImage = (index: number) => {
        if (confirm('Are you sure you want to remove this image?')) {
            setGalleryImages(galleryImages.filter((_, i) => i !== index));
        }
    };

    const handleEditService = (index: number) => {
        setEditingServiceIndex(index);
        const service = services[index];
        setServiceValue('title', service.title);
        setServiceValue('description', service.description);
        setServiceValue('icon', service.icon as string);
        setServiceValue('category', service.category);
        setServiceValue('eventTypes', service.eventTypes);
    };
    
    const cancelEdit = () => {
        setEditingServiceIndex(null);
        resetServiceForm();
    };

    const defaultHeroImage = PlaceHolderImages.find(p => p.id === 'hero-main');
    const defaultPromiseImage = PlaceHolderImages.find(p => p.id === 'promise-section');
    const defaultServicesImage = PlaceHolderImages.find(p => p.id === 'services-overview-section');


  return (
    <div className="bg-white text-gray-800">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl" style={{color: '#800020'}}>
            Site Manager Portal
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Control your digital storefront. Changes are saved directly to your browser.
          </p>
        </div>

        {/* --- Main Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Left Column */}
            <div className="space-y-12">
                <Card className="bg-white border-peach-200 shadow-md">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl text-gold-600">Site-Wide Imagery</CardTitle>
                        <CardDescription>Manage key images across the site. Upload an image to change it.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmitSiteImages(onSiteImagesSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <Label>Homepage Hero Image</Label>
                                {isClient && (
                                    <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-peach-200 mb-2">
                                        <Image src={heroImageUrl ?? defaultHeroImage?.imageUrl ?? ''} alt="Current hero image" fill className="object-cover" />
                                    </div>
                                )}
                                <Input type="file" accept="image/*" {...registerSiteImages("heroImage")} />
                            </div>
                            <div className="space-y-2">
                                <Label>Promise Section Image</Label>
                                {isClient && (
                                    <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-peach-200 mb-2">
                                        <Image src={promiseImageUrl ?? defaultPromiseImage?.imageUrl ?? ''} alt="Current promise image" fill className="object-cover" />
                                    </div>
                                )}
                                <Input type="file" accept="image/*" {...registerSiteImages("promiseImage")} />
                            </div>
                            <div className="space-y-2">
                                <Label>Services Section Image</Label>
                                {isClient && (
                                    <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-peach-200 mb-2">
                                        <Image src={servicesImageUrl ?? defaultServicesImage?.imageUrl ?? ''} alt="Current services image" fill className="object-cover" />
                                    </div>
                                )}
                                <Input type="file" accept="image/*" {...registerSiteImages("servicesImage")} />
                            </div>
                            <Button type="submit" className="bg-gold-500 hover:bg-gold-600 text-white w-full">Update Site Images</Button>
                        </form>
                    </CardContent>
                </Card>

                {/* n8n Automation Bridge */}
                <Card className="bg-white border-peach-200 shadow-md">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl text-gold-600">n8n Automation Bridge</CardTitle>
                        <CardDescription>Connect to your AI automation backend.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmitN8n(onN8nSubmit)} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="webhookUrl" className="text-gray-700">Webhook URL</Label>
                                <Input id="webhookUrl" {...registerN8n("webhookUrl")} placeholder="https://your.n8n.instance/webhook/..." className="border-gray-300 focus:ring-gold-500" />
                                {n8nErrors.webhookUrl && <p className="text-sm text-red-600">{n8nErrors.webhookUrl.message}</p>}
                            </div>
                            <Button type="submit" className="bg-gold-500 hover:bg-gold-600 text-white">Save Settings</Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Service Catalog Management */}
                <Card className="bg-white border-peach-200 shadow-md">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl text-gold-600">
                            {editingServiceIndex !== null ? 'Edit Service' : 'Add a New Service'}
                        </CardTitle>
                        <CardDescription>
                            {editingServiceIndex !== null ? 'Update the details for this service.' : 'Add a new offering to your catalog.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmitService(onServiceSubmit)} className="space-y-4 mb-8">
                           <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="service-title">Service Title</Label>
                                    <Input id="service-title" {...registerService("title")} placeholder="e.g., Wedding Catering" />
                                    {serviceErrors.title && <p className="text-sm text-red-600">{serviceErrors.title.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="service-icon">Lucide Icon Name</Label>
                                    <Input id="service-icon" {...registerService("icon")} placeholder="e.g., Heart" />
                                    {serviceErrors.icon && <p className="text-sm text-red-600">{serviceErrors.icon.message}</p>}
                                </div>
                           </div>
                            <div className="space-y-2">
                                <Label htmlFor="service-description">Description</Label>
                                <Textarea id="service-description" {...registerService("description")} placeholder="Describe the service..." />
                                {serviceErrors.description && <p className="text-sm text-red-600">{serviceErrors.description.message}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="service-category">Category</Label>
                                    <Input id="service-category" {...registerService("category")} placeholder="e.g., Catering Services" />
                                    {serviceErrors.category && <p className="text-sm text-red-600">{serviceErrors.category.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="service-event-types">Event Types</Label>
                                    <Input id="service-event-types" {...registerService("eventTypes")} placeholder="e.g., Weddings, Receptions" />
                                    {serviceErrors.eventTypes && <p className="text-sm text-red-600">{serviceErrors.eventTypes.message}</p>}
                                </div>
                           </div>
                            <div className="space-y-2">
                                <Label htmlFor="service-image">Service Image {editingServiceIndex !== null && '(Optional: to replace existing)'}</Label>
                                <Input id="service-image" type="file" accept="image/*" {...registerService("image")} />
                                {serviceErrors.image && <p className="text-sm text-red-600">{(serviceErrors.image as any).message}</p>}
                            </div>
                            <div className="flex gap-2">
                                <Button type="submit" className="bg-gold-500 hover:bg-gold-600 text-white">
                                    {editingServiceIndex !== null ? 'Update Service' : 'Add Service'}
                                </Button>
                                {editingServiceIndex !== null && (
                                    <Button type="button" variant="outline" onClick={cancelEdit}>
                                        <X className="h-4 w-4 mr-2" />
                                        Cancel
                                    </Button>
                                )}
                            </div>
                        </form>
                    </CardContent>
                </Card>

                 {/* About Page Content Manager */}
                <Card className="bg-white border-peach-200 shadow-md col-span-1 md:col-span-2">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl text-gold-600">About &amp; Contact Page</CardTitle>
                        <CardDescription>Manage all content on the About &amp; Contact page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmitAbout(onAboutSubmit)} className="space-y-8">
                            {/* Story Section */}
                            <div className="space-y-4 p-4 border rounded-lg">
                                <h3 className="font-headline text-lg text-gold-600">Our Story Section</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Supertitle</Label>
                                        <Input {...registerAbout("story.supertitle")} />
                                    </div>
                                     <div className="space-y-2">
                                        <Label>Subtitle</Label>
                                        <Input {...registerAbout("story.subtitle")} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Title</Label>
                                    <Input {...registerAbout("story.title")} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Paragraph 1</Label>
                                    <Textarea {...registerAbout("story.paragraph1")} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Paragraph 2</Label>
                                    <Textarea {...registerAbout("story.paragraph2")} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Image (optional: to replace existing)</Label>
                                    <Input type="file" accept="image/*" {...registerAbout("story.image")} />
                                </div>
                            </div>
                            
                            {/* Values Section */}
                            <div className="space-y-4 p-4 border rounded-lg">
                                <h3 className="font-headline text-lg text-gold-600">Our Values Section</h3>
                                <div className="space-y-2">
                                    <Label>Supertitle</Label>
                                    <Input {...registerAbout("values.supertitle")} />
                                </div>
                                 <div className="space-y-2">
                                    <Label>Subtitle</Label>
                                    <Input {...registerAbout("values.subtitle")} />
                                </div>
                                <div className="space-y-4">
                                {valueFields.map((field, index) => (
                                    <div key={field.id} className="grid grid-cols-3 gap-4 border-t pt-4">
                                        <div className="space-y-2">
                                            <Label>Value {index+1} Icon</Label>
                                            <Input {...registerAbout(`values.items.${index}.icon`)} placeholder="Lucide Icon" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Value {index+1} Title</Label>
                                            <Input {...registerAbout(`values.items.${index}.title`)} />
                                        </div>
                                        <div className="space-y-2 col-span-3">
                                            <Label>Value {index+1} Description</Label>
                                            <Textarea {...registerAbout(`values.items.${index}.description`)} />
                                        </div>
                                    </div>
                                ))}
                                </div>
                            </div>

                             {/* Contact Section */}
                            <div className="space-y-4 p-4 border rounded-lg">
                                <h3 className="font-headline text-lg text-gold-600">Contact &amp; Hours Section</h3>
                                 <div className="space-y-2">
                                    <Label>Supertitle</Label>
                                    <Input {...registerAbout("contact.supertitle")} />
                                </div>
                                 <div className="space-y-2">
                                    <Label>Subtitle</Label>
                                    <Input {...registerAbout("contact.subtitle")} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <Input placeholder="Phone 1" {...registerAbout("contact.phone1")} />
                                    <Input placeholder="Phone 2" {...registerAbout("contact.phone2")} />
                                    <Input placeholder="Email" {...registerAbout("contact.email")} />
                                    <Input placeholder="WhatsApp 1" {...registerAbout("contact.whatsapp1")} />
                                    <Input placeholder="WhatsApp 2" {...registerAbout("contact.whatsapp2")} />
                                </div>
                                <div className="space-y-2">
                                     <Label>Map Image (optional: to replace existing)</Label>
                                     <Input type="file" accept="image/*" {...registerAbout("contact.mapImage")} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Business Hours</Label>
                                    {hoursFields.map((field, index) => (
                                        <Input key={field.id} {...registerAbout(`contact.hours.${index}` as const)} />
                                    ))}
                                </div>
                            </div>
                            
                            <Button type="submit" className="bg-gold-500 hover:bg-gold-600 text-white w-full">Save About Page Content</Button>
                        </form>
                    </CardContent>
                </Card>

            </div>

            {/* Right Column */}
            <div className="space-y-12">
                 {/* Visual Archive (Gallery) Manager */}
                <Card className="bg-white border-peach-200 shadow-md">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl text-gold-600">Visual Archive</CardTitle>
                        <CardDescription>Manage your event portfolio.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmitGallery(onGallerySubmit)} className="space-y-4 mb-8">
                             <div className="space-y-2">
                                <Label htmlFor="gallery-caption">Image Caption</Label>
                                <Input id="gallery-caption" {...registerGallery("caption")} placeholder="e.g., 'A beautiful summer wedding setup'" />
                                {galleryErrors.caption && <p className="text-sm text-red-600">{galleryErrors.caption.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="gallery-image-upload">Upload Image</Label>
                                <div className="flex items-center justify-center w-full">
                                    <label htmlFor="gallery-image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-peach-300 border-dashed rounded-lg cursor-pointer bg-peach-50 hover:bg-peach-100 relative">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <UploadCloud className="w-8 h-8 mb-2 text-gold-500"/>
                                            <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span></p>
                                        </div>
                                        <Input 
                                            id="gallery-image-upload" 
                                            type="file" 
                                            className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                                            accept="image/*" 
                                            {...registerGallery("image", {
                                                onChange: (e) => {
                                                    const file = e.target.files?.[0];
                                                    if(file) setSelectedGalleryFileName(file.name);
                                                }
                                            })}
                                         />
                                    </label>
                                </div>
                                {selectedGalleryFileName && (
                                    <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                                        <File className="h-4 w-4" />
                                        <span>{selectedGalleryFileName}</span>
                                    </div>
                                )}
                                {galleryErrors.image && <p className="text-sm text-red-600">{(galleryErrors.image as any).message}</p>}
                            </div>
                            <Button type="submit" className="bg-gold-500 hover:bg-gold-600 text-white">Add to Archive</Button>
                        </form>
                        <h4 className="font-headline text-lg mb-4 border-t border-peach-200 pt-6">Current Portfolio</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-h-96 overflow-y-auto pr-2">
                             {isClient && galleryImages.map((image, index) => (
                                <div key={index} className="relative group aspect-square">
                                   <Image src={image.imageUrl} alt={image.caption} fill className="object-cover rounded-lg"/>
                                   <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2">
                                        <p className="text-white text-xs text-center mb-2">{image.caption}</p>
                                        <Button variant="destructive" size="icon" onClick={() => deleteGalleryImage(index)}>
                                            <Trash2 className="h-4 w-4"/>
                                        </Button>
                                   </div>
                                </div>
                           ))}
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-white border-peach-200 shadow-md">
                    <CardHeader>
                         <CardTitle className="font-headline text-2xl text-gold-600">
                            Live Service Registry
                        </CardTitle>
                        <CardDescription>
                            This section shows all listed services
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                           {isClient && services.map((service, index) => (
                               <div key={index} className="flex items-center justify-between p-3 bg-peach-50 rounded-lg">
                                   <div className="flex items-center gap-3">
                                       <Image src={service.imageUrl as string} alt={service.title} width={40} height={40} className="rounded-md object-cover" />
                                       <div className="flex flex-col">
                                            <span className="font-medium">{service.title}</span>
                                            <span className="text-sm text-muted-foreground">{service.category}</span>
                                       </div>
                                   </div>
                                   <div className="flex gap-2">
                                       <Button variant="ghost" size="icon" onClick={() => handleEditService(index)}>
                                           <Edit className="h-4 w-4 text-blue-500"/>
                                       </Button>
                                       <Button variant="ghost" size="icon" onClick={() => deleteService(index)}>
                                           <Trash2 className="h-4 w-4 text-red-500"/>
                                       </Button>
                                   </div>
                               </div>
                           ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </div>
  );
}
