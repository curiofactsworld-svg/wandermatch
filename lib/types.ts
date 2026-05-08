export type TravelStyle =
  | 'aventure'
  | 'culture'
  | 'gastronomie'
  | 'plage'
  | 'nature'
  | 'luxe'
  | 'backpacker'
  | 'photographie';

export interface Guide {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  trips: number;
  languages: string[];
}

export interface Experience {
  id: string;
  title: string;
  location: string;
  country: string;
  flag: string;
  image: string;
  type: TravelStyle[];
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  guide: Guide;
  description: string;
  duration: string;
  groupSize: string;
  tags: string[];
  highlights: string[];
}

export interface TravelerProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  bio: string;
  travelStyle: TravelStyle[];
  visitedCount: number;
  upcomingDestination: string;
  languages: string[];
}

export interface Match {
  id: string;
  traveler: TravelerProfile;
  experience: Experience;
  timestamp: Date;
  hasUnread: boolean;
  lastMessage?: string;
}

export interface UserProfile {
  name: string;
  age: number;
  avatar: string;
  bio: string;
  travelStyle: TravelStyle[];
  visitedCount: number;
  languages: string[];
}
