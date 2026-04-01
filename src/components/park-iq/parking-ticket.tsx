'use client';

import { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { ParkingSpot } from '@/lib/types';
import { Car, Clock, Calendar, IndianRupee, Navigation, Download } from 'lucide-react';
import Image from 'next/image';

const Motorcycle = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M11.38 3.46c.26-.23.64-.23.9 0l1.46 1.34c.22.2.35.48.35.78V11a2 2 0 0 0 2 2h3.34a1 1 0 0 1 1 .86c.03.35-.12.7-.4.9-.3.2-.6.2-.9.2H5.4a1 1 0 0 1-.9-.67c-.08-.34.05-.71.37-.93.22-.15.49-.2.73-.2h3.28a2 2 0 0 0 2-2V5.58c0-.3.13-.58.35-.78z"/>
      <path d="m5.2 11.5 2.6-2.6"/>
      <path d="M17.41 11.5 15.2 8.5"/>
      <circle cx="6" cy="18" r="2"/>
      <circle cx="18" cy="18" r="2"/>
    </svg>
  );


type ParkingTicketProps = {
  spot: ParkingSpot;
  zoneName: string;
  duration: number; // in hours
  cost: number;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onNavigate: () => void;
};

export function ParkingTicket({ spot, zoneName, duration, cost, isOpen, onOpenChange, onNavigate }: ParkingTicketProps) {
  const ticketRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;
  
  const handleDownload = () => {
    if (ticketRef.current) {
      html2canvas(ticketRef.current, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`parking-ticket-${spot.id}.pdf`);
      });
    }
  };

  const VehicleIcon = spot.vehicleType === 'bike' ? Motorcycle : Car;
  const startTime = new Date();
  const endTime = new Date(startTime.getTime() + duration * 60 * 60 * 1000);

  const reservationDetails = `Spot: ${spot.id}, Zone: ${zoneName}, Duration: ${duration} hours, Cost: ₹${cost}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(reservationDetails)}`;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <div ref={ticketRef} className="bg-background">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center font-bold text-primary">Parking Ticket</DialogTitle>
            <DialogDescription className="text-center">
              Your reservation is confirmed. Present this ticket for entry.
            </DialogDescription>
          </DialogHeader>
          <div className="my-4 p-4 border-2 border-dashed border-primary rounded-lg bg-secondary/30 space-y-4">
              <div className="text-center">
                  <p className="text-sm text-muted-foreground">Parking Zone</p>
                  <p className="text-lg font-semibold">{zoneName}</p>
              </div>
              <div className="flex justify-around text-center">
                  <div>
                      <p className="text-sm text-muted-foreground">Spot</p>
                      <p className="text-2xl font-bold">{spot.id}</p>
                  </div>
                  <div>
                      <p className="text-sm text-muted-foreground">Vehicle</p>
                      <div className="flex justify-center items-center gap-2">
                          <VehicleIcon className="h-6 w-6" />
                          <span className="text-lg font-semibold capitalize">{spot.vehicleType}</span>
                      </div>
                  </div>
              </div>
               <div className="border-t border-dashed border-muted-foreground my-2"></div>
              <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                      <span className="text-muted-foreground flex items-center gap-1"><Calendar className="h-4 w-4" /> Date</span>
                      <span>{startTime.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                      <span className="text-muted-foreground flex items-center gap-1"><Clock className="h-4 w-4" /> Duration</span>
                      <span>{startTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {endTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} ({duration} hrs)</span>
                  </div>
                  <div className="flex justify-between font-bold text-base">
                      <span className="text-muted-foreground flex items-center gap-1"><IndianRupee className="h-4 w-4" /> Total Cost</span>
                      <span>₹{cost}</span>
                  </div>
              </div>
               <div className="border-t border-dashed border-muted-foreground my-2"></div>
               <div className="flex flex-col items-center justify-center gap-2">
                  <Image src={qrCodeUrl} alt="QR Code for reservation" width={150} height={150} />
                  <p className="text-xs text-muted-foreground">Scan for details</p>
              </div>
          </div>
        </div>
        <DialogFooter className="sm:justify-between">
          <Button type="button" variant="outline" onClick={onNavigate}>
            <Navigation className="mr-2 h-4 w-4" />
            Navigate
          </Button>
          <div className="flex items-center gap-2">
            <Button type="button" variant="secondary" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Download
            </Button>
            <Button type="button" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
