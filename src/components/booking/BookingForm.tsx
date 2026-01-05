'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { serviceCategories } from '@/lib/data';

const eventTypes = [
    "Wedding",
    "Corporate Event",
    "Private Party",
    "Funeral / Memorial",
    "Other"
];

export function BookingForm({ selectedService }: { selectedService?: string }) {
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [eventType, setEventType] = useState('');
    const [eventDate, setEventDate] = useState<Date | undefined>();
    const [location, setLocation] = useState('');
    const [guestCount, setGuestCount] = useState('');
    const [message, setMessage] = useState('');

    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
        if (selectedService) {
            const allServices = serviceCategories.flatMap(cat => cat.services.map(s => ({id: s.title.toLowerCase().replace(/ /g, '-'), title: s.title})));
            const matchedService = allServices.find(s => s.id === selectedService);
            if(matchedService){
                setMessage(`I'm interested in the "${matchedService.title}" service.`);
            }
        }
    }, [selectedService]);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const recipient = 'savieroyal1@gmail.com';
        const subject = `Catering Consultation Request – ${fullName}`;
        const body = `
A new consultation request has been submitted.

--- Client Details ---
Full Name: ${fullName}
Phone Number: ${phone}
Email Address: ${email}

--- Event Details ---
Event Type: ${eventType}
Event Date: ${eventDate ? format(eventDate, 'PPP') : 'Not specified'}
Event Location: ${location}
Number of Guests: ${guestCount}

--- Additional Message ---
${message || "No additional message provided."}
        `;
        
        const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.trim())}`;
        
        if (isClient) {
            window.location.href = mailtoLink;
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g., 0712 345 678" required />
                </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="eventType">Event Type</Label>
                    <Select onValueChange={setEventType} value={eventType}>
                        <SelectTrigger id="eventType">
                            <SelectValue placeholder="Select an event type" />
                        </SelectTrigger>
                        <SelectContent>
                            {eventTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="eventDate">Event Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                id="eventDate"
                                variant={'outline'}
                                className={cn(
                                'w-full justify-start text-left font-normal',
                                !eventDate && 'text-muted-foreground'
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {eventDate ? format(eventDate, 'PPP') : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={eventDate}
                                onSelect={setEventDate}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="location">Event Location</Label>
                    <Input id="location" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g., Nairobi" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="guestCount">Number of Guests</Label>
                    <Input id="guestCount" type="number" value={guestCount} onChange={e => setGuestCount(e.target.value)} placeholder="e.g., 50" required />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="message">Additional Message</Label>
                <Textarea id="message" value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell us more about your needs, dietary restrictions, etc." />
            </div>
            
            <div className="text-center">
                 <Button type="submit" className="w-full">
                    Submit Consultation Request
                </Button>
                 <p className="text-xs text-muted-foreground mt-3">
                    By clicking submit, your default email application will open with a pre-filled message for you to send.
                </p>
            </div>
        </form>
    );
}
