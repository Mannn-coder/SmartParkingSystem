import type { User, Reservation } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

export const user: User = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
};

export const reservationHistory: Reservation[] = [
  {
    id: 'res-1',
    spotId: 'B-12',
    zoneName: 'Zone B - East Garage',
    startTime: new Date(new Date().setDate(new Date().getDate() - 1)),
    endTime: new Date(new Date().setDate(new Date().getDate() - 1)),
    cost: 10,
  },
  {
    id: 'res-2',
    spotId: 'A-5',
    zoneName: 'Zone A - North Lot',
    startTime: new Date(new Date().setDate(new Date().getDate() - 2)),
    endTime: new Date(new Date().setDate(new Date().getDate() - 2)),
    cost: 7.5,
  },
  {
    id: 'res-3',
    spotId: 'C-21',
    zoneName: 'Zone C - South Lot',
    startTime: new Date(new Date().setDate(new Date().getDate() - 3)),
    endTime: new Date(new Date().setDate(new Date().getDate() - 3)),
    cost: 8,
  },
  {
    id: 'res-4',
    spotId: 'B-45',
    zoneName: 'Zone B - East Garage',
    startTime: new Date(new Date().setDate(new Date().getDate() - 5)),
    endTime: new Date(new Date().setDate(new Date().getDate() - 5)),
    cost: 12,
  },
];

export const parkingZonesData = [
  { id: 'zone-a', name: 'Zone A - North Lot', totalSpots: 40 },
  { id: 'zone-b', name: 'Zone B - East Garage', totalSpots: 60 },
  { id: 'zone-c', name: 'Zone C - South Lot', totalSpots: 30 },
];
