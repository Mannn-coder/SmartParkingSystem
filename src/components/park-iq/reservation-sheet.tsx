'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import type { ParkingSpot } from '@/lib/types';
import { Car, Clock, Motorcycle, Navigation, CheckCircle } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';

type ReservationSheetProps = {
  spot: ParkingSpot;
  zoneName: string;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onReserve: (spotId: string, zoneId: string) => void;
};

const carDurations = [
  { hours: 1, cost: 50 },
  { hours: 2, cost: 90 },
  { hours: 3, cost: 120 },
  { hours: 8, cost: 250 },
];

const bikeDurations = [
  { hours: 1, cost: 20 },
  { hours: 2, cost: 35 },
  { hours: 3, cost: 50 },
  { hours: 8, cost: 100 },
];

export function ReservationSheet({ spot, zoneName, isOpen, onOpenChange, onReserve }: ReservationSheetProps) {
  const durations = useMemo(() => (spot.vehicleType === 'bike' ? bikeDurations : carDurations), [spot.vehicleType]);
  const [duration, setDuration] = useState(durations[0].hours.toString());
  const [showNavDialog, setShowNavDialog] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setDuration(durations[0].hours.toString());
  }, [durations]);

  const handleReserveClick = () => {
    onReserve(spot.id, spot.zoneId);
    onOpenChange(false);
    toast({
      title: 'Reservation Confirmed!',
      description: `Spot ${spot.id} in ${zoneName} is now reserved for you.`,
      action: (
        <Button variant="outline" size="sm" onClick={() => setShowNavDialog(true)}>
          <Navigation className="mr-2 h-4 w-4" />
          Navigate
        </Button>
      ),
    });
  };

  const selectedDuration = durations.find(d => d.hours.toString() === duration);
  const Icon = spot.vehicleType === 'bike' ? Motorcycle : Car;

  return (
    <>
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Reserve Parking Spot</SheetTitle>
            <SheetDescription>
              Complete the details below to reserve your spot.
            </SheetDescription>
          </SheetHeader>
          <div className="py-8 space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
                <Icon className="h-6 w-6 text-primary" />
                <div>
                    <p className="font-semibold capitalize">Spot {spot.id} ({spot.vehicleType})</p>
                    <p className="text-sm text-muted-foreground">{zoneName}</p>
                </div>
            </div>

            <div className="space-y-4">
              <Label htmlFor="duration" className="text-base font-semibold">Select Duration</Label>
              <RadioGroup defaultValue={duration} onValueChange={setDuration} className="grid grid-cols-2 gap-4">
                {durations.map(d => (
                  <div key={d.hours}>
                    <RadioGroupItem value={d.hours.toString()} id={`d-${d.hours}`} className="sr-only" />
                    <Label
                      htmlFor={`d-${d.hours}`}
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-5 w-5"/> 
                        <span className="font-semibold">{d.hours} Hour{d.hours > 1 ? 's' : ''}</span>
                      </div>
                      <span className="text-lg font-bold">₹{d.cost}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
          <SheetFooter>
            <div className="w-full space-y-4">
                <div className="flex justify-between items-center text-xl font-bold p-4 rounded-lg bg-primary text-primary-foreground">
                    <span>Total Cost:</span>
                    <span>₹{selectedDuration?.cost}</span>
                </div>
                <Button onClick={handleReserveClick} className="w-full" size="lg">
                    Confirm & Reserve
                </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <AlertDialog open={showNavDialog} onOpenChange={setShowNavDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <CheckCircle className="text-green-500"/>
              Navigation Started
            </AlertDialogTitle>
            <AlertDialogDescription>
              Route guidance to spot {spot.id} in {zoneName} has been initiated. Please drive safely.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowNavDialog(false)}>Got it!</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
