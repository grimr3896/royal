'use server';

import { cache } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/firebase/server';
import type { Service, Package, GalleryImage } from '@/lib/types';
import { serviceCategories as staticServiceCategories } from '@/lib/data';

export const getServices = cache(async (): Promise<Service[]> => {
    if (!db) return staticServiceCategories.flatMap(c => c.services.map(s => ({...s, category: c.title, id: s.title.toLowerCase().replace(/ /g, '-')})));
    
    try {
        const servicesCollection = collection(db, 'services');
        const serviceSnapshot = await getDocs(query(servicesCollection));
        const services = serviceSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Service));
        return services;
    } catch (error) {
        console.error("Error fetching services from Firestore: ", error);
        // Fallback to static data if Firestore fails
        return staticServiceCategories.flatMap(c => c.services.map(s => ({...s, category: c.title, id: s.title.toLowerCase().replace(/ /g, '-')})));
    }
});

export const getPackages = cache(async (): Promise<Package[]> => {
    if (!db) return [];
     try {
        const packagesCollection = collection(db, 'packages');
        const packageSnapshot = await getDocs(query(packagesCollection));
        const packages = packageSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Package));
        return packages;
    } catch (error) {
        console.error("Error fetching packages from Firestore: ", error);
        return [];
    }
});

export const getGalleryImages = cache(async (): Promise<GalleryImage[]> => {
    if (!db) return [];
    try {
        const galleryImagesCollection = collection(db, 'galleryImages');
        const gallerySnapshot = await getDocs(query(galleryImagesCollection));
        const images = gallerySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as GalleryImage));
        return images;
    } catch (error) {
        console.error("Error fetching gallery images from Firestore: ", error);
        return [];
    }
});