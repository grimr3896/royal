'use server';

import { cache } from 'react';
import type { Booking } from '@/lib/types';
import { readFile } from 'fs/promises';
import path from 'path';

// --- Data paths ---
const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const BOOKINGS_PATH = path.join(DATA_DIR, 'bookings.json');

// --- Helper function to read local JSON data ---
async function readLocalData(filePath: string): Promise<any[]> {
    try {
        const fileContent = await readFile(filePath, 'utf-8');
        return JSON.parse(fileContent);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            // If the file doesn't exist, create the directory and an empty file.
            await require('fs/promises').mkdir(path.dirname(filePath), { recursive: true });
            await require('fs/promises').writeFile(filePath, '[]', 'utf-8');
            return [];
        }
        console.error(`Error reading local data from ${filePath}:`, error);
        return [];
    }
}

// Bookings are the only data still loaded on the server for the time being.
export const getBookings = cache(async (): Promise<Booking[]> => {
    const bookings = await readLocalData(BOOKINGS_PATH) as any[];
    return bookings.map(b => ({
        ...b,
        eventDate: new Date(b.eventDate),
        createdAt: new Date(b.createdAt),
    })).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
});
