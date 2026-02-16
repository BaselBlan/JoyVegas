
import { Game, GameCategory } from './types';

export const MOCK_GAMES: Game[] = [
  {
    id: '8',
    name: 'Mega Fortune Wheel',
    category: GameCategory.TABLE,
    description: 'Spin the premium wheel of fortune and win up to 50x multipliers in this high-stakes interactive experience.',
    thumbnail: 'https://images.unsplash.com/photo-1596743449222-a15fb3e3ec20?q=80&w=400&auto=format&fit=crop',
    minBet: 500,
    maxBet: 500000,
    popularity: 98,
    rating: 4.9
  },
  {
    id: '1',
    name: 'Joker Royal Gold',
    category: GameCategory.SLOT,
    description: 'A luxurious slot machine experience with golden symbols and elite multipliers.',
    thumbnail: 'https://images.unsplash.com/photo-1605870445919-838d190e8e1b?q=80&w=400&auto=format&fit=crop',
    minBet: 100,
    maxBet: 5000,
    popularity: 94,
    rating: 4.8
  },
  {
    id: '5',
    name: 'Crash Rocket VIP',
    category: GameCategory.SLOT,
    description: 'Watch the rocket soar into the deep space of luxury. Cash out before the crash to multiply your fortune.',
    thumbnail: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=400&auto=format&fit=crop',
    minBet: 100,
    maxBet: 50000,
    popularity: 99,
    rating: 4.7
  },
  {
    id: '2',
    name: 'Texas Holdem Prestige',
    category: GameCategory.CARD,
    description: 'The ultimate card challenge in a high-limit private lounge setting.',
    thumbnail: 'https://images.unsplash.com/photo-1541278107931-e006523892df?q=80&w=400&auto=format&fit=crop',
    minBet: 1000,
    maxBet: 1000000,
    popularity: 92,
    rating: 4.9
  },
  {
    id: '3',
    name: 'Neon Roulette Elite',
    category: GameCategory.TABLE,
    description: 'European style roulette with high-definition visuals and interactive betting.',
    thumbnail: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?q=80&w=400&auto=format&fit=crop',
    minBet: 50,
    maxBet: 25000,
    popularity: 88,
    rating: 4.5
  },
  {
    id: '6',
    name: 'Classic Fruit Lux',
    category: GameCategory.SLOT,
    description: 'Nostalgic fruit slots upgraded with a golden aesthetic and massive payouts.',
    thumbnail: 'https://images.unsplash.com/photo-1594132225292-416e78894998?q=80&w=400&auto=format&fit=crop',
    minBet: 10,
    maxBet: 2000,
    popularity: 78,
    rating: 4.3
  },
  {
    id: '4',
    name: 'Blackjack 21 VIP',
    category: GameCategory.CARD,
    description: 'The world-famous card game in a private high-roller environment.',
    thumbnail: 'https://images.unsplash.com/photo-1541278107931-e006523892df?q=80&w=400&auto=format&fit=crop',
    minBet: 500,
    maxBet: 50000,
    popularity: 90,
    rating: 4.6
  },
  {
    id: '7',
    name: 'Baccarat Private Lounge',
    category: GameCategory.CARD,
    description: 'Experience the game of kings in our most exclusive virtual environment.',
    thumbnail: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?q=80&w=400&auto=format&fit=crop',
    minBet: 2000,
    maxBet: 5000000,
    popularity: 82,
    rating: 4.4
  }
];
