'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Utensils } from 'lucide-react';
import type { NavItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { usePortal } from '@/context/PortalContext';

const baseNavItems: NavItem[] = [
  { title: 'Home', href: '/' },
  { title: 'Services', href: '/services' },
  { title: 'Gallery', href: '/gallery' },
  { title: 'About & Contact', href: '/about-contact' },
];

const bookNowItem: NavItem = { title: 'Book Now', href: '/booking', isButton: true };
const portalNavItem: NavItem = { title: 'Portal', href: '/admin/dashboard' };


export function Header() {
  const pathname = usePathname();
  const { isUnlocked, setUnlocked } = usePortal();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Auto-lock feature: Lock the portal if we navigate away from it.
  useEffect(() => {
    if (isUnlocked && pathname !== portalNavItem.href) {
        setUnlocked(false);
    }
  }, [isUnlocked, pathname, setUnlocked]);
  
  const showPortalTab = isClient && isUnlocked && pathname === portalNavItem.href;
  
  const navItems = showPortalTab 
    ? [...baseNavItems, portalNavItem, bookNowItem]
    : [...baseNavItems, bookNowItem];

  const closeSheet = () => setSheetOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Utensils className="h-6 w-6 text-primary" />
          <span className="font-bold inline-block font-headline">Savie Royal Kitchen</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              item.isButton ? (
                <Button asChild key={item.href}>
                    <Link href={item.href}>{item.title}</Link>
                </Button>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center text-lg font-medium transition-colors hover:text-foreground/80 sm:text-sm',
                    pathname === item.href ? 'text-foreground' : 'text-foreground/60',
                    item.href === portalNavItem.href && 'text-accent font-bold'
                  )}
                >
                  {item.title}
                </Link>
              )
            ))}
          </nav>
          
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open main menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <SheetHeader>
                    <SheetTitle>
                        <div className="flex items-center">
                            <Utensils className="h-6 w-6 text-primary" />
                            <span className="font-bold ml-2 font-headline">Savie Royal Kitchen</span>
                        </div>
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                        Mobile navigation menu
                    </SheetDescription>
                </SheetHeader>
              <div className="flex flex-col h-full pt-8">
                <nav className="flex flex-col gap-6">
                  {navItems.filter(item => !item.isButton).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeSheet}
                      className={cn(
                        'text-lg font-medium transition-colors hover:text-foreground/80',
                        pathname === item.href ? 'text-foreground' : 'text-foreground/60',
                        item.href === portalNavItem.href && 'text-accent font-bold'
                      )}
                    >
                      {item.title}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto pb-8">
                    <Button asChild className="w-full">
                        <Link href="/booking" onClick={closeSheet}>Book Now</Link>
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
