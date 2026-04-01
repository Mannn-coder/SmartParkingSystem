import type { User, Reservation } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

export const user: User = {
  name: 'Abhi',
  email: 'abhi@example.com',
};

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
  { id: 'zone-a', name: 'Zone A - North Lot', totalSpots: 40 },
  { id: 'zone-b', name: 'Zone B - East Garage', totalSpots: 60 },
  { id: 'zone-c', name: 'Zone C - South Lot', totalSpots: 30 },
  { id: 'zone-d', name: 'Zone D - West Deck', totalSpots: 50 },
  { id: 'zone-e', name: 'Zone E - Central Plaza', totalSpots: 75 },
  { id: 'zone-f', name: 'Zone F - Tech Park', totalSpots: 90 },
  { id: 'zone-g', name: 'Zone G - Hospital Lot', totalSpots: 45 },
  { id: 'zone-h', name: 'Zone H - University Campus', totalSpots: 100 },
  { id: 'zone-i', name: 'Zone I - Airport Economy', totalSpots: 150 },
  { id: 'zone-j', name: 'Zone J - Downtown Core', totalSpots: 80 },
  { id: 'zone-k', name: 'Zone K - Seaside Parking', totalSpots: 25 },
  { id: 'zone-l', name: 'Zone L - Mall Rooftop', totalSpots: 55 },
  { id: 'zone-m', name: 'Zone M - Convention Center', totalSpots: 120 },
];
