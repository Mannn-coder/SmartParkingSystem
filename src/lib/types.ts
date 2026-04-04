export type ParkingSpot = {
  id: string;
  zoneId: string;
  status: 'available' | 'occupied' | 'reserved' | 'unavailable';
  vehicleType: 'car' | 'bike';
};

export type ParkingZone = {
  id: string;
  name: string;
  spots: ParkingSpot[];
  googleMapsUrl: string;
};

export type User = {
  name: string;
  email: string;
};

export type Reservation = {
  id: string;
  spotId: string;
  zoneName: string;
  startTime: Date;
  endTime: Date;
  cost: number;
};
