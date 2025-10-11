export interface Game {
  id: number;
  name: string;
  description: string;
  url: string;
  minBet: number;
  maxBet: number;
  winningMultiplier: number; 
  chanceOfWinning: number; 
}

export interface GamesResponse {
  content: Game[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}

export interface UseGamesParams {
  page?: number;
  size?: number;
  sortBy?: string;
  direction?: 'asc' | 'desc';
  filter?: string;
}