'use client';

import type { Booking } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react";
import { format } from 'date-fns';
import { updateBookingStatus } from '@/lib/actions';
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export function BookingsCms({ bookings }: { bookings: Booking[] }) {
    const { toast } = useToast();

    const handleStatusChange = async (bookingId: string, status: 'Pending' | 'Confirmed' | 'Completed') => {
        const result = await updateBookingStatus(bookingId, status);
        toast({ title: result.success ? 'Success' : 'Error', description: result.message });
    }

    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'Completed': return 'default';
            case 'Confirmed': return 'secondary';
            case 'Pending': return 'outline';
            default: return 'outline';
        }
    }

    return (
         <Card className="mt-6">
            <CardHeader>
                <CardTitle>Client Bookings</CardTitle>
                <CardDescription>View and manage incoming booking requests.</CardDescription>
            </CardHeader>
            <CardContent>
                {bookings.length > 0 ? (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Client</TableHead>
                                <TableHead>Event Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Guests</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {bookings.map(booking => (
                                <TableRow key={booking.id}>
                                    <TableCell>
                                        <div className="font-medium">{booking.name}</div>
                                        <div className="text-sm text-muted-foreground">{booking.email}</div>
                                        <div className="text-sm text-muted-foreground">{booking.phone}</div>
                                    </TableCell>
                                    <TableCell>{format(new Date(booking.eventDate), 'PPP')}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusVariant(booking.status)}>
                                            {booking.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{booking.guestCount}</TableCell>
                                    <TableCell className="text-right">
                                         <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleStatusChange(booking.id, 'Confirmed')}>
                                                    Mark as Confirmed
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleStatusChange(booking.id, 'Completed')}>
                                                    Mark as Completed
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleStatusChange(booking.id, 'Pending')}>
                                                    Mark as Pending
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">You have no booking requests yet.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
