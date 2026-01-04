'use client';

import type { GalleryImage } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { deleteCmsItem, addGalleryImage } from "@/lib/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

function SubmitButton() {
    const { pending } = useFormStatus();
    return <Button type="submit" disabled={pending}>{pending ? 'Adding...' : 'Add Image'}</Button>;
}

export function GalleryCms({ images }: { images: GalleryImage[] }) {
    const { toast } = useToast();
    const [uploadType, setUploadType] = useState<'url' | 'file'>('url');

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this image?')) {
            const result = await deleteCmsItem('galleryImages', id);
            toast({ title: result.success ? 'Success' : 'Error', description: result.message });
        }
    };
    
    const [formState, formAction] = useActionState(addGalleryImage, { message: '' });
    const formRef = useRef<HTMLFormElement>(null);
    
    useEffect(() => {
        if (formState.message) {
            toast({ title: 'Gallery Form', description: formState.message });
            if (formState.message.includes('success')) {
                formRef.current?.reset();
            }
        }
    }, [formState, toast]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Gallery Images</CardTitle>
                        <CardDescription>View and delete your current gallery images.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {images.map(image => (
                            <div key={image.id} className="relative group">
                                <Image 
                                    src={image.imageUrl} 
                                    alt={image.imageHint}
                                    width={200}
                                    height={200}
                                    className="rounded-lg object-cover aspect-square"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Button variant="destructive" size="icon" onClick={() => handleDelete(image.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Image</CardTitle>
                        <CardDescription>Add a new image to your gallery.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form ref={formRef} action={formAction} className="space-y-4">
                            <div className="space-y-2">
                                <Label>Upload Type</Label>
                                <RadioGroup defaultValue="url" onValueChange={(value: 'url' | 'file') => setUploadType(value)}>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="url" id="url" />
                                        <Label htmlFor="url">From URL</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="file" id="file" />
                                        <Label htmlFor="file">From Storage</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            {uploadType === 'url' ? (
                                <div className="space-y-2">
                                    <Label htmlFor="imageUrl">Image URL</Label>
                                    <Input id="imageUrl" name="imageUrl" placeholder="https://images.unsplash.com/..." />
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <Label htmlFor="imageFile">Image File</Label>
                                    <Input id="imageFile" name="imageFile" type="file" accept="image/*" />
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="imageHint">Image Hint</Label>
                                <Input id="imageHint" name="imageHint" placeholder="e.g., catering food" required />
                            </div>
                            <SubmitButton />
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}