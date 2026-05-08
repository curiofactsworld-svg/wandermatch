import type { Host, Traveler, Match, PersonalityStyle } from './types';

export const currentUser: Traveler = {
  id: 'me',
  name: 'Alex',
  age: 28,
  avatar: 'https://i.pravatar.cc/150?img=11',
  bio: 'Adepte du slow travel et des rencontres authentiques 🌍',
  personalityStyle: ['aventurier', 'culturel', 'foodie'],
  languages: ['Français', 'Anglais', 'Espagnol'],
  visitedCount: 23,
};

export const hosts: Host[] = [
  {
    id: 'h1',
    name: 'Yuki',
    age: 31,
    avatar: 'https://i.pravatar.cc/150?img=47',
    city: 'Kyoto',
    country: 'Japon',
    flag: '🇯🇵',
    bio: 'Enseignante de calligraphie et passionnée de gastronomie traditionnelle. Ma maison de thé familiale est ouverte aux voyageurs curieux.',
    tagline: 'Je te ferai vivre Kyoto comme une vraie Kyotoïte',
    personalityStyle: ['calme', 'culturel', 'artiste'],
    languages: ['Japonais', 'Anglais', 'Français'],
    accommodation: {
      type: 'chambre_privee',
      description: 'Chambre traditionnelle tatami dans notre machiya (maison en bois du 19e siècle). Petit-déjeuner japonais inclus chaque matin.',
      pricePerNight: 68,
      maxGuests: 2,
      amenities: ['Wifi', 'Petit-déj inclus', 'Jardin zen', 'Vélos', 'Yukata fourni'],
      photos: [
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80',
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&q=80',
      ],
    },
    localExperiences: ['Cérémonie du thé privée', 'Marché Nishiki à l\'aube', 'Cours de calligraphie', 'Visite temples cachés'],
    rating: 4.97,
    reviewCount: 214,
    responseTime: '< 1h',
    guestsHosted: 312,
    isAmbassador: true,
    memberSince: '2021',
    verified: true,
  },
  {
    id: 'h2',
    name: 'Wayan',
    age: 34,
    avatar: 'https://i.pravatar.cc/150?img=32',
    city: 'Ubud',
    country: 'Indonésie',
    flag: '🇮🇩',
    bio: 'Agriculteur de riz et guide de randonnée. Je vis au rythme des saisons et des rizières de mes ancêtres depuis 5 générations.',
    tagline: 'Bali est une île spirituelle, je t\'en montrerai l\'âme',
    personalityStyle: ['nature', 'calme', 'sportif'],
    languages: ['Balinais', 'Indonésien', 'Anglais'],
    accommodation: {
      type: 'studio',
      description: 'Bungalow indépendant en bambou au milieu des rizières. Piscine à débordement privée face à la jungle.',
      pricePerNight: 52,
      maxGuests: 2,
      amenities: ['Piscine privée', 'Petit-déj balinais', 'Scooter inclus', 'Yoga au lever', 'Wifi'],
      photos: [
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
        'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80',
      ],
    },
    localExperiences: ['Trek rizières au lever du soleil', 'Offrandes au temple', 'Cuisine balinaise', 'Méditation forêt'],
    rating: 4.93,
    reviewCount: 178,
    responseTime: '< 2h',
    guestsHosted: 203,
    isAmbassador: false,
    memberSince: '2022',
    verified: true,
  },
  {
    id: 'h3',
    name: 'Fatima',
    age: 38,
    avatar: 'https://i.pravatar.cc/150?img=5',
    city: 'Marrakech',
    country: 'Maroc',
    flag: '🇲🇦',
    bio: 'Cheffe cuisinière et décoratrice de riads. Mon riad familial est un havre de paix au cœur de la médina classée UNESCO.',
    tagline: 'Mes épices, mes recettes, ma vie — tout est à partager',
    personalityStyle: ['festif', 'foodie', 'culturel'],
    languages: ['Arabe', 'Français', 'Anglais', 'Espagnol'],
    accommodation: {
      type: 'chambre_privee',
      description: 'Suite dans notre riad du 17e siècle avec patio aux zeliges et fontaine. Petit-déjeuner marocain sur la terrasse avec vue sur les toits.',
      pricePerNight: 89,
      maxGuests: 2,
      amenities: ['Rooftop privé', 'Hammam', 'Petit-déj inclus', 'Cours de cuisine', 'Wifi', 'Climatisation'],
      photos: [
        'https://images.unsplash.com/photo-1539020140153-e479b8b22e34?w=600&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      ],
    },
    localExperiences: ['Dîner sur les toits', 'Souk guidé à l\'aube', 'Cours de tajine', 'Hammam traditionnel', 'Visite potiers de Fès'],
    rating: 4.91,
    reviewCount: 302,
    responseTime: '< 30min',
    guestsHosted: 445,
    isAmbassador: true,
    memberSince: '2020',
    verified: true,
  },
  {
    id: 'h4',
    name: 'Carlos',
    age: 29,
    avatar: 'https://i.pravatar.cc/150?img=60',
    city: 'Santa Teresa',
    country: 'Costa Rica',
    flag: '🇨🇷',
    bio: 'Surfeur professionnel reconverti en hôte passionné. Ma maison est à 2 minutes à pied de la meilleure vague du Costa Rica.',
    tagline: 'Pura vida n\'est pas un slogan, c\'est mon mode de vie',
    personalityStyle: ['aventurier', 'sportif', 'festif'],
    languages: ['Espagnol', 'Anglais'],
    accommodation: {
      type: 'maison',
      description: 'Maison tropicale de 3 chambres avec hamacs, terrasse jungle et accès direct plage. La vie de village à portée de main.',
      pricePerNight: 95,
      maxGuests: 4,
      amenities: ['Accès plage direct', 'Planches de surf', 'Hamacs', 'BBQ', 'Wifi', 'Cuisine équipée'],
      photos: [
        'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&q=80',
        'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80',
      ],
    },
    localExperiences: ['Cours de surf perso', 'Tour jungle en quad', 'Dîner chez la mère de Carlos', 'Pêche au lever du soleil'],
    rating: 4.88,
    reviewCount: 134,
    responseTime: '< 3h',
    guestsHosted: 167,
    isAmbassador: false,
    memberSince: '2022',
    verified: true,
  },
  {
    id: 'h5',
    name: 'Valentina',
    age: 33,
    avatar: 'https://i.pravatar.cc/150?img=16',
    city: 'Buenos Aires',
    country: 'Argentine',
    flag: '🇦🇷',
    bio: 'Danseuse de tango et chercheuse en anthropologie. Mon appartement est un salon culturel au cœur de Palermo.',
    tagline: 'Buenos Aires se vit la nuit, je te montrerai ses secrets',
    personalityStyle: ['artiste', 'festif', 'urbain'],
    languages: ['Espagnol', 'Anglais', 'Français', 'Italien'],
    accommodation: {
      type: 'appartement_entier',
      description: 'Appartement haussmannien de 80m² entièrement rénové dans Palermo Soho. Terrasse avec vue sur le quartier le plus branché de BA.',
      pricePerNight: 75,
      maxGuests: 3,
      amenities: ['Appartement entier', 'Terrasse', 'Netflix', 'Wifi fibre', 'Café/thé', 'Guide Buenos Aires offert'],
      photos: [
        'https://images.unsplash.com/photo-1583073752040-7b6e9d42cf1c?w=600&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      ],
    },
    localExperiences: ['Cours de tango privé', 'Tour street art Palermo', 'Asado traditionnel', 'Nuit milonga authentique'],
    rating: 4.96,
    reviewCount: 267,
    responseTime: '< 1h',
    guestsHosted: 389,
    isAmbassador: true,
    memberSince: '2021',
    verified: true,
  },
  {
    id: 'h6',
    name: 'Linh',
    age: 27,
    avatar: 'https://i.pravatar.cc/150?img=23',
    city: 'Hội An',
    country: 'Vietnam',
    flag: '🇻🇳',
    bio: 'Tailleuse de ao dai et guide de la vieille ville. Ma famille habite Hội An depuis 8 générations, chaque ruelle a son histoire.',
    tagline: 'Hội An à la lanterne, je te ferai remonter le temps',
    personalityStyle: ['calme', 'artiste', 'culturel'],
    languages: ['Vietnamien', 'Anglais', 'Français'],
    accommodation: {
      type: 'chambre_privee',
      description: 'Chambre dans notre maison-tube ancestrale de la vieille ville classée UNESCO. À 3 min à pied du marché central.',
      pricePerNight: 38,
      maxGuests: 2,
      amenities: ['Vieille ville UNESCO', 'Vélos inclus', 'Petit-déj maison', 'Lanterne privée', 'Wifi'],
      photos: [
        'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600&q=80',
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80',
      ],
    },
    localExperiences: ['Marché à l\'aube', 'Atelier couture ao dai', 'Bateau lanterne sur la rivière', 'Cours de cuisine familiale'],
    rating: 4.95,
    reviewCount: 521,
    responseTime: '< 1h',
    guestsHosted: 712,
    isAmbassador: true,
    memberSince: '2020',
    verified: true,
  },
];

export const initialMatches: Match[] = [
  {
    id: 'm1',
    host: hosts[0],
    compatibility: 94,
    matchedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    messages: [
      { id: '1', from: 'them', text: 'Bonjour Alex ! Hâte de partager ma passion pour Kyoto avec toi 🍵', timestamp: new Date(Date.now() - 90 * 60 * 1000) },
      { id: '2', from: 'me', text: 'Yuki ! Ton riad m\'a l\'air incroyable. Tu fais encore des cours de calligraphie ?', timestamp: new Date(Date.now() - 60 * 60 * 1000) },
      { id: '3', from: 'them', text: 'Oui ! Et pour les voyageurs qui restent au moins 3 nuits, je fais une session privée dans le jardin zen 🪷', timestamp: new Date(Date.now() - 30 * 60 * 1000) },
    ],
    bookingUnlocked: true,
    hasUnread: true,
  },
  {
    id: 'm2',
    host: hosts[2],
    compatibility: 81,
    matchedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    messages: [
      { id: '1', from: 'them', text: 'Salut Alex ! J\'ai vu que tu adores la gastronomie — tu seras bien ici 🫕', timestamp: new Date(Date.now() - 22 * 60 * 60 * 1000) },
    ],
    bookingUnlocked: false,
    hasUnread: false,
  },
];

export function computeCompatibility(
  userStyle: PersonalityStyle[],
  hostStyle: PersonalityStyle[]
): number {
  const matches = hostStyle.filter((s) => userStyle.includes(s)).length;
  const base = Math.round((matches / Math.max(hostStyle.length, 1)) * 70);
  const bonus = matches >= 2 ? 20 : matches === 1 ? 12 : 5;
  return Math.min(99, base + bonus);
}

export const MESSAGES_TO_UNLOCK = 3;

export const personalityEmoji: Record<string, string> = {
  aventurier: '🧗', calme: '🧘', festif: '🎉', culturel: '🏛️',
  foodie: '🍽️', sportif: '⚡', artiste: '🎨', nature: '🌿',
  urbain: '🏙️', famille: '👨‍👩‍👧',
};

export const personalityLabel: Record<string, string> = {
  aventurier: 'Aventurier', calme: 'Zen', festif: 'Festif', culturel: 'Culturel',
  foodie: 'Foodie', sportif: 'Sportif', artiste: 'Artiste', nature: 'Nature',
  urbain: 'Urbain', famille: 'Famille',
};

export const accommodationLabel: Record<string, string> = {
  chambre_privee: 'Chambre privée',
  appartement_entier: 'Appartement entier',
  maison: 'Maison complète',
  studio: 'Studio indépendant',
};

export const accommodationIcon: Record<string, string> = {
  chambre_privee: '🛏️',
  appartement_entier: '🏢',
  maison: '🏠',
  studio: '🏡',
};
