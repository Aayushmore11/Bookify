// Mock data for movies, concerts, and bookings

export interface Movie {
  id: string;
  title: string;
  genre: string;
  duration: string;
  rating: string;
  language: string;
  image: string;
  description: string;
  releaseDate: string;
  formats: string[];
}

export interface Concert {
  id: string;
  title: string;
  artist: string;
  venue: string;
  date: string;
  time: string;
  image: string;
  description: string;
  ticketCategories: TicketCategory[];
}

export interface TicketCategory {
  id: string;
  name: string;
  price: number;
  available: number;
}

export interface Booking {
  id: string;
  type: 'movie' | 'concert';
  title: string;
  date: string;
  time: string;
  venue: string;
  seats?: string[];
  category?: string;
  quantity?: number;
  amount: number;
  status: 'confirmed' | 'cancelled';
}

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Quantum Nexus',
    genre: 'Sci-Fi, Action',
    duration: '2h 28m',
    rating: '8.9/10',
    language: 'English',
    image: 'https://images.unsplash.com/photo-1655367574486-f63675dd69eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    description: 'In a world where quantum realities collide, one hero must traverse dimensions to save humanity from an interdimensional threat.',
    releaseDate: 'Dec 25, 2024',
    formats: ['2D', '3D', 'IMAX'],
  },
  {
    id: '2',
    title: 'Shadow Protocol',
    genre: 'Thriller, Mystery',
    duration: '2h 15m',
    rating: '8.5/10',
    language: 'English',
    image: 'https://images.unsplash.com/photo-1765510296004-614b6cc204da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    description: 'A cybersecurity expert uncovers a global conspiracy that threatens the digital infrastructure of the modern world.',
    releaseDate: 'Dec 20, 2024',
    formats: ['2D', 'IMAX'],
  },
  {
    id: '3',
    title: 'Crimson Heights',
    genre: 'Drama, Romance',
    duration: '2h 5m',
    rating: '8.2/10',
    language: 'English',
    image: 'https://images.unsplash.com/photo-1655367574486-f63675dd69eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    description: 'A breathtaking tale of love, loss, and redemption set against the stunning backdrop of the Himalayas.',
    releaseDate: 'Dec 18, 2024',
    formats: ['2D'],
  },
  {
    id: '4',
    title: 'Digital Frontier',
    genre: 'Action, Adventure',
    duration: '2h 35m',
    rating: '9.1/10',
    language: 'English',
    image: 'https://images.unsplash.com/photo-1765510296004-614b6cc204da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    description: 'Enter a virtual world where the lines between reality and simulation blur in this groundbreaking visual spectacle.',
    releaseDate: 'Dec 22, 2024',
    formats: ['2D', '3D', 'IMAX', '4DX'],
  },
];

export const concerts: Concert[] = [
  {
    id: '1',
    title: 'Electric Dreams Tour',
    artist: 'The Neon Collective',
    venue: 'Grand Arena',
    date: 'Dec 28, 2024',
    time: '7:00 PM',
    image: 'https://images.unsplash.com/photo-1709731191876-899e32264420?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    description: 'Experience an electrifying night of synth-wave and electronic music with stunning visual effects.',
    ticketCategories: [
      { id: 'vip', name: 'VIP Lounge', price: 15000, available: 50 },
      { id: 'gold', name: 'Gold Circle', price: 8000, available: 200 },
      { id: 'silver', name: 'Silver', price: 4000, available: 500 },
      { id: 'general', name: 'General', price: 2000, available: 1000 },
    ],
  },
  {
    id: '2',
    title: 'Rock Legends Live',
    artist: 'Thunderstorm',
    venue: 'Stadium Arena',
    date: 'Jan 5, 2025',
    time: '6:30 PM',
    image: 'https://images.unsplash.com/photo-1707079422190-cd6d7d84d657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    description: 'The ultimate rock experience featuring classic hits and new anthems that will shake the stadium.',
    ticketCategories: [
      { id: 'platinum', name: 'Platinum', price: 20000, available: 30 },
      { id: 'gold', name: 'Gold', price: 10000, available: 150 },
      { id: 'silver', name: 'Silver', price: 5000, available: 400 },
      { id: 'general', name: 'General', price: 2500, available: 800 },
    ],
  },
  {
    id: '3',
    title: 'Indie Vibes Festival',
    artist: 'Various Artists',
    venue: 'Open Air Amphitheater',
    date: 'Jan 12, 2025',
    time: '5:00 PM',
    image: 'https://images.unsplash.com/photo-1727096857692-e9dadf2bc92e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    description: 'A celebration of independent music featuring upcoming artists and established indie legends.',
    ticketCategories: [
      { id: 'vip', name: 'VIP Pass', price: 12000, available: 100 },
      { id: 'standard', name: 'Standard', price: 3500, available: 600 },
      { id: 'earlybird', name: 'Early Bird', price: 2500, available: 300 },
    ],
  },
];

export const cities = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Ahmedabad',
];

export const mockBookings: Booking[] = [
  {
    id: 'B001',
    type: 'movie',
    title: 'Quantum Nexus',
    date: 'Dec 20, 2024',
    time: '7:30 PM',
    venue: 'PVR Cinemas, Phoenix Mall',
    seats: ['F8', 'F9', 'F10'],
    amount: 1350,
    status: 'confirmed',
  },
  {
    id: 'B002',
    type: 'concert',
    title: 'Electric Dreams Tour',
    date: 'Dec 15, 2024',
    time: '7:00 PM',
    venue: 'Grand Arena',
    category: 'Gold Circle',
    quantity: 2,
    amount: 16000,
    status: 'confirmed',
  },
  {
    id: 'B003',
    type: 'movie',
    title: 'Shadow Protocol',
    date: 'Dec 10, 2024',
    time: '9:00 PM',
    venue: 'INOX, Forum Mall',
    seats: ['H5', 'H6'],
    amount: 900,
    status: 'confirmed',
  },
];
