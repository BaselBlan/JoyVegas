
export enum Language {
  EN = 'en',
  AR = 'ar',
  FR = 'fr',
  TR = 'tr'
}

export enum GameCategory {
  CARD = 'Card Games',
  SLOT = 'Slots',
  TABLE = 'Table Games',
  BOARD = 'Board Games'
}

export interface Game {
  id: string;
  name: string;
  category: GameCategory;
  description: string;
  thumbnail: string;
  minBet: number;
  maxBet: number;
  popularity: number;
  rating: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  balance: {
    gold: number;
    silver: number;
    xp: number;
  };
  level: string;
  avatar: string;
  joinedAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  level: number;
  avatar: string;
}
