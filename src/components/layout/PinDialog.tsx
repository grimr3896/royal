'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { usePortal } from '@/context/PortalContext';

const ROYAL_PIN = "1994";

export function PinDialog() {
  const { isPinModalOpen, setPinModalOpen, setUnlocked } = usePortal();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleVerify = () => {
    if (pin === ROYAL_PIN) {
      setUnlocked(true);
      setPinModalOpen(false);
      setPin('');
      setError('');
      router.push('/admin/dashboard');
    } else {
      setError('Invalid PIN. Please try again.');
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
        setPin('');
        setError('');
    }
    setPinModalOpen(open);
  }

  return (
    <Dialog open={isPinModalOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-white border-gold-500">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-gold-600">Royal PIN Required</DialogTitle>
          <DialogDescription>
            Please enter the 4-digit PIN to access the Site Manager Portal.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Input
            id="pin"
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
            placeholder="****"
            maxLength={4}
            className="text-center text-2xl tracking-[1rem]"
          />
          {error && <p className="text-sm text-red-600 mt-2 text-center">{error}</p>}
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleVerify} className="bg-gold-500 hover:bg-gold-600 text-white w-full">
            Unlock Portal
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
