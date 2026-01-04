'use client';
import Image from 'next/image';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { GalleryImage as GalleryImageType } from '@/lib/types';

interface StoredGalleryImage extends Omit<GalleryImageType, 'id' | 'imageHint'> {
  caption: string;
}

export default function GalleryPage() {
  const [galleryImages] = useLocalStorage<StoredGalleryImage[]>('galleryImages', []);

  return (
    <div className="bg-white">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Our Gallery
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            A glimpse into the beautiful moments we've helped create.
          </p>
        </div>

        <div className="mt-16 columns-1 gap-5 sm:columns-2 sm:gap-8 md:columns-3 lg:columns-4 [&>div:not(:first-child)]:mt-8">
          {galleryImages.map((image, index) => (
            <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg break-inside-avoid">
              <Image
                src={image.imageUrl}
                alt={image.caption}
                width={600}
                height={400}
                className="w-full h-auto object-cover transform transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-center p-4">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
