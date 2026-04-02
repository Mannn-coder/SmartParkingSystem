'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { parkingZonesData } from '@/lib/data';
import type { ParkingSpot as ParkingSpotType, ParkingZone } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Car, ZoomIn, ZoomOut, ChevronsUpDown, Check, MapPin } from 'lucide-react';
import { ReservationSheet } from './reservation-sheet';
import { Button } from '../ui/button';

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

const ParkingSpot = ({ spot, onSelect }: { spot: ParkingSpotType; onSelect: (spot: ParkingSpotType) => void }) => {
  const isActionable = spot.status === 'available';
  const Icon = spot.vehicleType === 'bike' ? Motorcycle : Car;
  return (
    <button
      onClick={() => isActionable && onSelect(spot)}
      disabled={!isActionable}
      className={cn(
        'relative flex h-12 w-12 items-center justify-center rounded-md border-2 transition-all duration-200',
        {
          'bg-green-100 border-green-300 text-green-700 hover:bg-green-200 hover:shadow-lg': spot.status === 'available',
          'bg-red-100 border-red-300 text-red-700': spot.status === 'occupied',
          'bg-blue-100 border-blue-300 text-blue-700': spot.status === 'reserved',
          'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed': spot.status === 'unavailable',
        },
        'dark:bg-opacity-20 dark:border-opacity-40'
      )}
      aria-label={`Spot ${spot.id}, status: ${spot.status}, type: ${spot.vehicleType}`}
    >
      <Icon className="h-6 w-6" />
      <span className="absolute -bottom-5 text-xs text-muted-foreground">{spot.id}</span>
    </button>
  );
};

export function InteractiveMap() {
  const [parkingZones, setParkingZones] = useState<ParkingZone[]>([]);
  const [selectedZoneId, setSelectedZoneId] = useState<string>(parkingZonesData[0].id);
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpotType | null>(null);
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isComboboxOpen, setComboboxOpen] = useState(false);
  
  const generateAndSetSpots = (zoneId: string) => {
    setParkingZones(prevZones => {
      // If zones are already populated, just shuffle the selected one
      if (prevZones.length > 0) {
        return prevZones.map(zone => {
          if (zone.id === zoneId) {
            const newSpots = zone.spots.map(spot => {
               // Keep reserved spots as is, shuffle others
              if (spot.status === 'reserved') return spot;

              const randomStatus = Math.random();
              let status: ParkingSpotType['status'];
              if (randomStatus < 0.6) status = 'available';
              else if (randomStatus < 0.9) status = 'occupied';
              else status = 'unavailable';

              const vehicleType = Math.random() < 0.3 ? 'bike' : 'car';
              return { ...spot, status, vehicleType };
            });
            return { ...zone, spots: newSpots };
          }
          return zone;
        });
      }

      // Initial generation
      const zones = parkingZonesData.map(zoneData => {
        const spots = Array.from({ length: zoneData.totalSpots }, (_, i) => {
          const randomStatus = Math.random();
          let status: ParkingSpotType['status'];
          if (randomStatus < 0.6) status = 'available';
          else if (randomStatus < 0.9) status = 'occupied';
          else status = 'unavailable';

          const vehicleType = Math.random() < 0.3 ? 'bike' : 'car';

          return {
            id: `${zoneData.id.split('-')[1].toUpperCase()}-${i + 1}`,
            zoneId: zoneData.id,
            status: status,
            vehicleType: vehicleType,
          };
        });
        return { ...zoneData, spots };
      });
      return zones;
    });
  }

  useEffect(() => {
    generateAndSetSpots(selectedZoneId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedZoneId]);

  const handleSelectSpot = (spot: ParkingSpotType) => {
    setSelectedSpot(spot);
    setSheetOpen(true);
  };
  
  const handleReservation = (spotId: string, zoneId: string) => {
    setParkingZones(prevZones =>
      prevZones.map(zone =>
        zone.id === zoneId
          ? {
              ...zone,
              spots: zone.spots.map(spot =>
                spot.id === spotId ? { ...spot, status: 'reserved' } : spot
              ),
            }
          : zone
      )
    );
  };
  
  const selectedZone = useMemo(() => parkingZones.find(z => z.id === selectedZoneId), [parkingZones, selectedZoneId]);
  
  const stats = useMemo(() => {
    if (!selectedZone) return { available: 0, occupied: 0, reserved: 0, total: 0 };
    const available = selectedZone.spots.filter(s => s.status === 'available').length;
    const occupied = selectedZone.spots.filter(s => s.status === 'occupied').length;
    const reserved = selectedZone.spots.filter(s => s.status === 'reserved').length;
    return { available, occupied, reserved, total: selectedZone.spots.length };
  }, [selectedZone]);

  if (parkingZones.length === 0) {
    return <div>Loading Map...</div>;
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <CardTitle>Interactive Parking Map</CardTitle>
              <CardDescription>Select a zone to view real-time spot availability.</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <Popover open={isComboboxOpen} onOpenChange={setComboboxOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={isComboboxOpen}
                    className="w-[200px] justify-between md:w-[250px] lg:w-[350px]"
                  >
                    <span className="truncate">
                      {selectedZoneId
                        ? parkingZones.find((zone) => zone.id === selectedZoneId)?.name
                        : 'Select a zone...'}
                    </span>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                  <Command>
                    <CommandInput placeholder="Search zone..." />
                    <CommandEmpty>No zone found.</CommandEmpty>
                    <CommandGroup>
                      <CommandList>
                        {parkingZonesData.map((zone) => (
                          <CommandItem
                            key={zone.id}
                            value={zone.name}
                            onSelect={() => {
                              setSelectedZoneId(zone.id);
                              setComboboxOpen(false);
                            }}
                          >
                            <Check
                              className={cn(
                                'mr-2 h-4 w-4',
                                selectedZoneId === zone.id ? 'opacity-100' : 'opacity-0'
                              )}
                            />
                            <span className="truncate">{zone.name}</span>
                          </CommandItem>
                        ))}
                      </CommandList>
                    </CommandGroup>
                  </Command>
                </PopoverContent>
              </Popover>
               {selectedZone && (
                <Button variant="outline" asChild>
                  <a href={selectedZone.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin className="mr-2 h-4 w-4" />
                    <span className="hidden md:inline">View on Map</span>
                  </a>
                </Button>
              )}
              <div className="flex items-center gap-1">
                <Button variant="outline" size="icon" onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}>
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => setZoom(z => Math.min(1.5, z + 0.1))}>
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center py-4 text-sm gap-6">
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-green-400"></div>Available: {stats.available}</div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-red-400"></div>Occupied: {stats.occupied}</div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full bg-blue-400"></div>Reserved: {stats.reserved}</div>
              <div className="font-semibold">Total: {stats.total}</div>
          </div>
          <div className="overflow-auto rounded-lg border bg-muted/30 p-4">
            <div className="grid gap-x-8 gap-y-10" style={{ transform: `scale(${zoom})`, transition: 'transform 0.2s ease-out', gridTemplateColumns: 'repeat(auto-fill, minmax(4rem, 1fr))' }}>
              {selectedZone?.spots.map(spot => (
                <ParkingSpot key={spot.id} spot={spot} onSelect={handleSelectSpot} />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      {selectedSpot && selectedZone && (
        <ReservationSheet
          spot={selectedSpot}
          zoneName={selectedZone.name}
          isOpen={isSheetOpen}
          onOpenChange={setSheetOpen}
          onReserve={handleReservation}
        />
      )}
    </>
  );
}
