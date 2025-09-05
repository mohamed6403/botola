export type League = {
  id: string;
  name: string;
};

export type Team = {
  id: string;
  name: string;
  logoUrl: string;
  league: League['name'];
  wins: number;
  draws: number;
  losses: number;
  gamesPlayed: number;
  points: number;
};
