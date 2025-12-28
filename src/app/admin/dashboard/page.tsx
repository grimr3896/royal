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
import { bookings } from '@/lib/data';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

export default function AdminDashboardPage() {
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
          <Table>
            <TableCaption>A list of recent booking requests.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Event Type</TableHead>
                <TableHead>Event Date</TableHead>
                <TableHead>Guests</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>
                    <div>{booking.name}</div>
                    <div className="text-sm text-muted-foreground">{booking.email}</div>
                  </TableCell>
                  <TableCell>{booking.eventType}</TableCell>
                  <TableCell>{format(booking.eventDate, 'PPP')}</TableCell>
                  <TableCell>{booking.guestCount}</TableCell>
                  <TableCell className="text-right">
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
