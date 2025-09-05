export type League = 'La Liga' | 'Premier League' | 'Champions League';

export type Team = {
  id: string;
  name: string;
  logoUrl: string;
  league: League;
  wins: number;
  draws: number;
  losses: number;
  gamesPlayed: number;
  points: number;
};
