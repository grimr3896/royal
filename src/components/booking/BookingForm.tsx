'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useEffect, useRef } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CalendarIcon, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { serviceCategories } from '@/lib/data';
import { requestQuote, type FormState } from '@/lib/actions';

const allServices = serviceCategories.flatMap(category =>
  category.services.map(service => ({
    id: service.title.toLowerCase().replace(/ /g, '-'),
    label: service.title,
  }))
);

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  eventType: z.string().min(1, 'Please select an event type.'),
  eventDate: z.date({
    required_error: 'An event date is required.',
  }),
  location: z.string().min(3, 'Location is required.'),
  guestCount: z.coerce.number().min(1, 'Guest count must be at least 1.'),
  services: z.array(z.string()).optional(),
  specialRequests: z.string().optional(),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Submitting...' : 'Request a Quote'}
    </Button>
  );
}

export function BookingForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const initialState: FormState = { message: '', success: false };
  const [state, formAction] = useActionState(requestQuote, initialState);

  const form = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      email: '',
      location: '',
      guestCount: 50,
      services: [],
      specialRequests: '',
    },
  });

  useEffect(() => {
    if (state.success) {
      form.reset();
      formRef.current?.reset();
    }
  }, [state.success, form]);

  return (
    <div>
      {state.success ? (
        <Alert variant="default" className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertTitle className="text-green-800 dark:text-green-300">Success!</AlertTitle>
            <AlertDescription className="text-green-700 dark:text-green-400">
                {state.message}
            </AlertDescription>
        </Alert>
      ) : (
        <>
            {state.message && !state.success && (
                <Alert variant="destructive" className="mb-6">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                        {state.message}
                    </AlertDescription>
                </Alert>
            )}
            <Form {...form}>
            <form
                ref={formRef}
                action={formAction}
                className="space-y-8"
                onSubmit={form.handleSubmit(() => {
                    const formData = new FormData(formRef.current!);
                    const eventDate = form.getValues('eventDate');
                    if (eventDate) {
                        formData.set('eventDate', format(eventDate, 'yyyy-MM-dd'));
                    }
                    formAction(formData);
                })}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                        <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage>{state.errors?.name}</FormMessage>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                        <Input placeholder="you@example.com" {...field} />
                        </FormControl>
                        <FormMessage>{state.errors?.email}</FormMessage>
                    </FormItem>
                    )}
                />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                    control={form.control}
                    name="eventType"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Event Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select an event type" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Wedding">Wedding</SelectItem>
                            <SelectItem value="Funeral">Funeral / Memorial</SelectItem>
                            <SelectItem value="Corporate">Corporate Event</SelectItem>
                            <SelectItem value="Private Party">Private Party</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage>{state.errors?.eventType}</FormMessage>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="eventDate"
                    render={({ field }) => (
                    <FormItem className="flex flex-col">
                        <FormLabel>Event Date</FormLabel>
                        <Popover>
                        <PopoverTrigger asChild>
                            <FormControl>
                            <Button
                                variant={'outline'}
                                className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                                )}
                            >
                                {field.value ? (
                                format(field.value, 'PPP')
                                ) : (
                                <span>Pick a date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date() || date < new Date('1900-01-01')}
                            initialFocus
                            />
                        </PopoverContent>
                        </Popover>
                        <FormMessage>{state.errors?.eventDate}</FormMessage>
                    </FormItem>
                    )}
                />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Event Location / Venue</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g., The Grand Hall, Cityville" {...field} />
                        </FormControl>
                        <FormMessage>{state.errors?.location}</FormMessage>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="guestCount"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Number of Guests</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="50" {...field} />
                        </FormControl>
                        <FormMessage>{state.errors?.guestCount}</FormMessage>
                    </FormItem>
                    )}
                />
                </div>
                
                <FormField
                    control={form.control}
                    name="services"
                    render={() => (
                        <FormItem>
                        <div className="mb-4">
                            <FormLabel className="text-base">Services Needed</FormLabel>
                            <FormDescription>
                            Select all the services you are interested in.
                            </FormDescription>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {allServices.map((item) => (
                            <FormField
                                key={item.id}
                                control={form.control}
                                name="services"
                                render={({ field }) => {
                                return (
                                    <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                    <FormControl>
                                        <Checkbox
                                        value={item.id}
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                            return checked
                                            ? field.onChange([...(field.value || []), item.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                (value) => value !== item.id
                                                )
                                            );
                                        }}
                                        />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                        {item.label}
                                    </FormLabel>
                                    </FormItem>
                                );
                                }}
                            />
                            ))}
                        </div>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="specialRequests"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Special Requests</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Tell us about any dietary restrictions, allergies, or other special requirements."
                            className="resize-none"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <SubmitButton />
            </form>
            </Form>
        </>
      )}
    </div>
  );
}
