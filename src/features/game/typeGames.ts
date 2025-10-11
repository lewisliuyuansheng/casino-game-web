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
