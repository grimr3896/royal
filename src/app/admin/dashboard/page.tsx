'use client';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { useEffect, useState } from 'react';
import type { Booking } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

export default function AdminDashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!db) {
      // Firebase is not configured. We will show a loading/empty state
      // instead of an aggressive error. The user will need to configure
      // Firebase to see real data.
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const bookingsData: Booking[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        bookingsData.push({
          id: doc.id,
          ...data,
          eventDate: data.eventDate.toDate(), // Convert Firestore Timestamp to JS Date
        } as unknown as Booking);
      });
      setBookings(bookingsData);
      setLoading(false);
    }, (err) => {
        console.error("Firestore snapshot error:", err);
        setError("Could not fetch bookings. Please check your Firestore rules and connection.");
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-primary">
            Admin Dashboard
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
            Overview of all booking requests.
          </p>
        </div>

        <div className="mt-16">
          {error ? (
              <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
              </Alert>
          ) : (
            <Table>
                <TableCaption>A list of recent booking requests.</TableCaption>
                <TableHeader>
                <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Event Date</TableHead>
                    <TableHead>Guests</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Requested On</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                        <TableCell><Skeleton className="h-6 w-40" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-12" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-20" /></TableCell>
                        <TableCell className="text-right"><Skeleton className="h-6 w-24" /></TableCell>
                    </TableRow>
                    ))
                ) : bookings.length > 0 ? (
                    bookings.map((booking) => (
                    <TableRow key={booking.id}>
                        <TableCell>
                        <div>{booking.name}</div>
                        <div className="text-sm text-muted-foreground">{booking.email}</div>
                        </TableCell>
                        <TableCell>{format(booking.eventDate, 'PPP')}</TableCell>
                        <TableCell>{booking.guestCount}</TableCell>
                        <TableCell>
                        <Badge
                            className={cn({
                            'bg-green-600 hover:bg-green-700': booking.status === 'Confirmed',
                            'bg-blue-600 hover:bg-blue-700': booking.status === 'Completed',
                            'bg-yellow-500 hover:bg-yellow-600 text-black': booking.status === 'Pending',
                            })}
                        >
                            {booking.status}
                        </Badge>
                        </TableCell>
                        <TableCell className="text-right">{format(booking.createdAt.toDate(), 'PPP')}</TableCell>
                    </TableRow>
                    ))
                ) : (
                    <TableRow>
                        <TableCell colSpan={5} className="text-center h-24">
                            No booking requests yet. Once Firebase is configured, they will appear here.
                        </TableCell>
                    </TableRow>
                )}
                </TableBody>
            </Table>
          )}
        </div>
      </div>
    </div>
  );
}
