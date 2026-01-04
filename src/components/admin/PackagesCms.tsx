'use client';

import type { Package, GalleryImage } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { deleteCmsItem, addPackage } from "@/lib/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Image from "next/image";
import { cn } from "@/lib/utils";

function SubmitButton() {
    const { pending } = useFormStatus();
    return <Button type="submit" disabled={pending}>{pending ? 'Adding...' : 'Add Package'}</Button>;
}

export function PackagesCms({ packages, galleryImages }: { packages: Package[], galleryImages: GalleryImage[] }) {
    const { toast } = useToast();
    const [imageSource, setImageSource] = useState<'url' | 'gallery'>('url');
    const [selectedImageUrl, setSelectedImageUrl] = useState('');

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this package?')) {
            const result = await deleteCmsItem('packages', id);
            toast({ title: result.success ? 'Success' : 'Error', description: result.message });
        }
    };
    
    const [formState, formAction] = useActionState(addPackage, { message: '' });
    const formRef = useRef<HTMLFormElement>(null);
    
    useEffect(() => {
        if (formState.message) {
            toast({ title: 'Package Form', description: formState.message });
            if (formState.message.includes('success')) {
                formRef.current?.reset();
                setSelectedImageUrl('');
                setImageSource('url');
            }
        }
    }, [formState, toast]);

    useEffect(() => {
        const imageUrlInput = formRef.current?.querySelector('input[name="imageUrl"]') as HTMLInputElement;
        if (imageUrlInput) {
            imageUrlInput.value = selectedImageUrl;
        }
    }, [selectedImageUrl]);


    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Existing Packages</CardTitle>
                        <CardDescription>View and delete your current packages.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Guests</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {packages.map(pkg => (
                                    <TableRow key={pkg.id}>
                                        <TableCell>{pkg.title}</TableCell>
                                        <TableCell>{pkg.guestCount}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" onClick={() => handleDelete(pkg.id)}>
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Package</CardTitle>
                        <CardDescription>Create a new package to offer to clients.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form ref={formRef} action={formAction} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" name="title" placeholder="e.g., The Wedding Package" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea id="description" name="description" placeholder="A short description of the package." required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="guestCount">Guest Count</Label>
                                <Input id="guestCount" name="guestCount" placeholder="e.g., 50-200 guests" required />
                            </div>

                            <div className="space-y-2">
                                <Label>Image</Label>
                                <RadioGroup value={imageSource} onValueChange={(value: 'url' | 'gallery') => setImageSource(value)}>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="url" id="pkgImageUrlChoice" />
                                        <Label htmlFor="pkgImageUrlChoice">From URL</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="gallery" id="pkgGalleryChoice" />
                                        <Label htmlFor="pkgGalleryChoice">From Gallery</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <Input id="imageUrl" name="imageUrl" type="hidden" value={selectedImageUrl} />

                            {imageSource === 'url' ? (
                                <div className="space-y-2">
                                    <Label htmlFor="imageUrlTyped">Image URL</Label>
                                    <Input 
                                        id="imageUrlTyped" 
                                        placeholder="https://picsum.photos/..."
                                        onChange={(e) => setSelectedImageUrl(e.target.value)}
                                        required 
                                    />
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <Label>Select from Gallery</Label>
                                    <div className="grid grid-cols-3 gap-2 max-h-60 overflow-y-auto border p-2 rounded-md">
                                        {galleryImages.map(image => (
                                            <div 
                                                key={image.id}
                                                className={cn(
                                                    "relative aspect-square rounded-md overflow-hidden cursor-pointer border-2",
                                                    selectedImageUrl === image.imageUrl ? 'border-primary' : 'border-transparent'
                                                )}
                                                onClick={() => setSelectedImageUrl(image.imageUrl)}
                                            >
                                                <Image src={image.imageUrl} alt={image.imageHint} fill className="object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                             <div className="space-y-2">
                                <Label htmlFor="features">Features (comma-separated)</Label>
                                <Textarea id="features" name="features" placeholder="Feature 1, Feature 2, Feature 3" required />
                            </div>
                            <SubmitButton />
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
