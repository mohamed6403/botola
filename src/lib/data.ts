import type { Team, League } from './types';

// In-memory store for leagues
let leagues: League[] = [
  { id: '1', name: 'La Liga' },
  { id: '2', name: 'Premier League' },
  { id: '3', name: 'Champions League' },
];

// In-memory store for teams
let teams: Team[] = [
  // La Liga
  { id: '1', name: 'Real Madrid', league: 'La Liga', logoUrl: 'https://picsum.photos/40/40?random=1', wins: 29, draws: 6, losses: 1, gamesPlayed: 36, points: 93 },
  { id: '2', name: 'Barcelona', league: 'La Liga', logoUrl: 'https://picsum.photos/40/40?random=2', wins: 25, draws: 7, losses: 4, gamesPlayed: 36, points: 82 },
  { id: '3', name: 'Girona', league: 'La Liga', logoUrl: 'https://picsum.photos/40/40?random=3', wins: 23, draws: 6, losses: 7, gamesPlayed: 36, points: 75 },
  { id: '4', name: 'Atlético Madrid', league: 'La Liga', logoUrl: 'https://picsum.photos/40/40?random=4', wins: 22, draws: 4, losses: 10, gamesPlayed: 36, points: 70 },

  // Premier League
  { id: '5', name: 'Manchester City', league: 'Premier League', logoUrl: 'https://picsum.photos/40/40?random=5', wins: 28, draws: 7, losses: 3, gamesPlayed: 38, points: 91 },
  { id: '6', name: 'Arsenal', league: 'Premier League', logoUrl: 'https://picsum.photos/40/40?random=6', wins: 28, draws: 5, losses: 5, gamesPlayed: 38, points: 89 },
  { id: '7', name: 'Liverpool', league: 'Premier League', logoUrl: 'https://picsum.photos/40/40?random=7', wins: 24, draws: 10, losses: 4, gamesPlayed: 38, points: 82 },
  { id: '8', name: 'Aston Villa', league: 'Premier League', logoUrl: 'https://picsum.photos/40/40?random=8', wins: 20, draws: 8, losses: 10, gamesPlayed: 38, points: 68 },

  // Champions League (example teams)
  { id: '9', name: 'Bayern Munich', league: 'Champions League', logoUrl: 'https://picsum.photos/40/40?random=9', wins: 7, draws: 3, losses: 2, gamesPlayed: 12, points: 24 },
  { id: '10', name: 'Paris Saint-Germain', league: 'Champions League', logoUrl: 'https://picsum.photos/40/40?random=10', wins: 6, draws: 2, losses: 4, gamesPlayed: 12, points: 20 },
  { id: '11', name: 'Borussia Dortmund', league: 'Champions League', logoUrl: 'https://picsum.photos/40/40?random=11', wins: 7, draws: 3, losses: 2, gamesPlayed: 12, points: 24 },
  { id: '12', name: 'Inter Milan', league: 'Champions League', logoUrl: 'https://picsum.photos/40/40?random=12', wins: 5, draws: 2, losses: 1, gamesPlayed: 8, points: 17 },
];

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// League functions
export async function getLeagues(): Promise<League[]> {
  await delay(50);
  return leagues;
}

export async function addLeague(leagueData: Omit<League, 'id'>): Promise<League> {
  await delay(100);
  const newLeague: League = {
    ...leagueData,
    id: Date.now().toString(),
  };
  leagues.push(newLeague);
  return newLeague;
}

export async function deleteLeague(id: string): Promise<boolean> {
  await delay(100);
  const initialLength = leagues.length;
  // Also remove teams in this league
  teams = teams.filter(team => team.league !== leagues.find(l => l.id === id)?.name);
  leagues = leagues.filter(league => league.id !== id);
  return leagues.length < initialLength;
}


// Team functions
export async function getTeams(): Promise<Team[]> {
  await delay(100);
  return teams;
}

export async function getTeamById(id: string): Promise<Team | undefined> {
  await delay(50);
  return teams.find(team => team.id === id);
}

export async function addTeam(teamData: Omit<Team, 'id' | 'gamesPlayed' | 'points'>): Promise<Team> {
  await delay(100);
  const newTeam: Team = {
    ...teamData,
    id: Date.now().toString(),
    gamesPlayed: teamData.wins + teamData.draws + teamData.losses,
    points: teamData.wins * 3 + teamData.draws,
  };
  teams.push(newTeam);
  return newTeam;
}

export async function updateTeam(id: string, teamData: Omit<Team, 'id' | 'gamesPlayed' | 'points'>): Promise<Team | null> {
  await delay(100);
  const teamIndex = teams.findIndex(team => team.id === id);
  if (teamIndex === -1) {
    return null;
  }
  const updatedTeam = {
    ...teams[teamIndex],
    ...teamData,
    gamesPlayed: teamData.wins + teamData.draws + teamData.losses,
    points: teamData.wins * 3 + teamData.draws,
  };
  teams[teamIndex] = updatedTeam;
  return updatedTeam;
}

export async function deleteTeam(id: string): Promise<boolean> {
  await delay(100);
  const initialLength = teams.length;
  teams = teams.filter(team => team.id !== id);
  return teams.length < initialLength;
}
