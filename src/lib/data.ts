import type { User, Reservation } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

export const reservationHistory: Reservation[] = [
  {
    id: 'res-1',
    spotId: 'B-12',
    zoneName: 'Zone B - East Garage',
    startTime: new Date(new Date().setDate(new Date().getDate() - 1)),
    endTime: new Date(new Date().setDate(new Date().getDate() - 1)),
    cost: 80,
  },
  {
    id: 'res-2',
    spotId: 'A-5',
    zoneName: 'Zone A - North Lot',
    startTime: new Date(new Date().setDate(new Date().getDate() - 2)),
    endTime: new Date(new Date().setDate(new Date().getDate() - 2)),
    cost: 60,
  },
  {
    id: 'res-3',
    spotId: 'C-21',
    zoneName: 'Zone C - South Lot',
    startTime: new Date(new Date().setDate(new Date().getDate() - 3)),
    endTime: new Date(new Date().setDate(new Date().getDate() - 3)),
    cost: 65,
  },
  {
    id: 'res-4',
    spotId: 'B-45',
    zoneName: 'Zone B - East Garage',
    startTime: new Date(new Date().setDate(new Date().getDate() - 5)),
    endTime: new Date(new Date().setDate(new Date().getDate() - 5)),
    cost: 100,
  },
];

export const parkingZonesData = [
  { id: 'zone-a', name: 'Gachibowli Tech Park', totalSpots: 120 },
  { id: 'zone-b', name: 'Hitech City Cyber Towers', totalSpots: 200 },
  { id: 'zone-c', name: 'Banjara Hills Road No. 1', totalSpots: 80 },
  { id: 'zone-d', name: 'Jubilee Hills Check Post', totalSpots: 75 },
  { id: 'zone-e', name: 'Kukatpally KPHB Colony', totalSpots: 150 },
  { id: 'zone-f', name: 'Secunderabad Station Road', totalSpots: 100 },
  { id: 'zone-g', name: 'Ameerpet Maitrivanam', totalSpots: 90 },
  { id: 'zone-h', name: 'Madhapur Inorbit Mall', totalSpots: 250 },
  { id: 'zone-i', name: 'Shamshabad Airport Parking', totalSpots: 500 },
  { id: 'zone-j', name: 'Charminar Old City Lot', totalSpots: 60 },
  { id: 'zone-k', name: 'Begumpet Lifestyle Mall', totalSpots: 130 },
  { id: 'zone-l', name: 'Financial District Q-City', totalSpots: 300 },
  { id: 'zone-m', name: 'Manikonda Lanco Hills', totalSpots: 110 },
  { id: 'zone-n', name: 'Tolichowki Paramount Colony', totalSpots: 50 },
  { id: 'zone-o', name: 'Dilsukhnagar Konark Theatre', totalSpots: 40 },
  { id: 'zone-p', name: 'Paradise Circle', totalSpots: 70 },
  { id: 'zone-q', name: "Necklace Road People's Plaza", totalSpots: 180 },
  { id: 'zone-r', name: 'Abids BSNL Office', totalSpots: 55 },
  { id: 'zone-s', name: 'LB Nagar Ring Road', totalSpots: 95 },
  { id: 'zone-t', name: 'Tarnaka Metro Station', totalSpots: 85 },
  { id: 'zone-u', name: 'Kondapur Botanical Gardens', totalSpots: 65 },
  { id: 'zone-v', name: 'Somajiguda Circle', totalSpots: 70 },
  { id: 'zone-w', name: 'Mehdipatnam Rythu Bazar', totalSpots: 45 },
];
