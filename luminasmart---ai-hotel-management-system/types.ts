
export type UserRole = 'ADMIN' | 'STAFF' | 'GUEST';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface Room {
  id: string;
  number: string;
  type: 'Single' | 'Double' | 'Suite' | 'Presidential';
  basePrice: number;
  currentPrice: number; // Dynamic pricing
  status: 'Available' | 'Occupied' | 'Cleaning' | 'Maintenance';
  amenities: string[];
  image: string;
  description: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  branches: string[];
}

export interface Booking {
  id: string;
  guestId: string;
  guestName: string;
  roomId: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled' | 'CheckedOut';
  totalPrice: number;
}

export interface AnalyticsData {
  date: string;
  revenue: number;
  occupancy: number;
  cancellations: number;
}

export interface Review {
  id: string;
  guestName: string;
  rating: number;
  comment: string;
  sentiment?: 'Positive' | 'Negative' | 'Neutral';
  summary?: string;
}
