export type PersonalityStyle =
  | 'aventurier' | 'calme' | 'festif' | 'culturel'
  | 'foodie' | 'sportif' | 'artiste' | 'nature' | 'urbain' | 'famille';

export type AccommodationType =
  | 'chambre_privee' | 'appartement_entier' | 'maison' | 'studio';

export interface Accommodation {
  type: AccommodationType;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  amenities: string[];
  photos: string[];
}

export interface Host {
  id: string;
  name: string;
  age: number;
  avatar: string;
  city: string;
  country: string;
  flag: string;
  bio: string;
  tagline: string;
  personalityStyle: PersonalityStyle[];
  languages: string[];
  accommodation: Accommodation;
  localExperiences: string[];
  rating: number;
  reviewCount: number;
  responseTime: string;
  guestsHosted: number;
  isAmbassador: boolean;
  memberSince: string;
  verified: boolean;
}

export interface Traveler {
  id: string;
  name: string;
  age: number;
  avatar: string;
  bio: string;
  personalityStyle: PersonalityStyle[];
  languages: string[];
  visitedCount: number;
}

export interface Message {
  id: string;
  from: 'me' | 'them';
  text: string;
  timestamp: Date;
}

export interface Match {
  id: string;
  host: Host;
  compatibility: number;
  matchedAt: Date;
  messages: Message[];
  bookingUnlocked: boolean;
  hasUnread: boolean;
}

export interface FlightSearch {
  origin: string;
  destination: string;
  departDate: string;
  returnDate: string;
  passengers: number;
}
