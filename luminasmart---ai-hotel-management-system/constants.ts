
import { Room, Hotel, Review, AnalyticsData, User } from './types';

export const CURRENT_USER: User = {
  id: 'u-1',
  name: 'Alex Rivera',
  email: 'alex@lumina.com',
  role: 'ADMIN',
  avatar: 'https://picsum.photos/seed/alex/200'
};

export const HOTELS: Hotel[] = [
  { id: 'h-1', name: 'Lumina Resort & Spa', location: 'Maldives', rating: 4.9, branches: ['North Atoll', 'South Beach'] },
  { id: 'h-2', name: 'Lumina Urban Suites', location: 'New York', rating: 4.7, branches: ['Manhattan', 'Brooklyn'] },
];

export const ROOMS: Room[] = [
  { 
    id: 'r-1', number: '101', type: 'Suite', basePrice: 450, currentPrice: 520, status: 'Available', 
    amenities: ['Ocean View', 'Mini Bar', 'Smart TV'], 
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800',
    description: 'Breathtaking panoramic views of the turquoise ocean with a private terrace.'
  },
  { 
    id: 'r-2', number: '205', type: 'Double', basePrice: 280, currentPrice: 310, status: 'Occupied', 
    amenities: ['City View', 'Work Desk'], 
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800',
    description: 'Modern double room designed for comfort and efficiency.'
  },
  { 
    id: 'r-3', number: 'PH-1', type: 'Presidential', basePrice: 1200, currentPrice: 1450, status: 'Available', 
    amenities: ['Private Pool', 'Butler Service', 'Cinema Room'], 
    image: 'https://images.unsplash.com/photo-1590490359683-658d3d23f972?auto=format&fit=crop&q=80&w=800',
    description: 'The pinnacle of luxury. 300sqm of pure indulgence.'
  },
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'rev-1', guestName: 'Sarah J.', rating: 5, comment: 'The AI butler was amazing! Super quick room service.' },
  { id: 'rev-2', guestName: 'Mark T.', rating: 4, comment: 'Great view, but the check-in queue was a bit long.' },
  { id: 'rev-3', guestName: 'Elena R.', rating: 2, comment: 'AC was making noise all night. Not the experience I expected for the price.' },
];

export const ANALYTICS_DATA: AnalyticsData[] = [
  { date: '2023-10-01', revenue: 12400, occupancy: 85, cancellations: 2 },
  { date: '2023-10-02', revenue: 15600, occupancy: 92, cancellations: 1 },
  { date: '2023-10-03', revenue: 9800, occupancy: 70, cancellations: 5 },
  { date: '2023-10-04', revenue: 11200, occupancy: 78, cancellations: 3 },
  { date: '2023-10-05', revenue: 18900, occupancy: 98, cancellations: 0 },
  { date: '2023-10-06', revenue: 14500, occupancy: 88, cancellations: 2 },
  { date: '2023-10-07', revenue: 16700, occupancy: 94, cancellations: 1 },
];
