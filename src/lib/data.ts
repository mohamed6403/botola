import { collection, doc, getDocs, addDoc, updateDoc, deleteDoc, writeBatch, query, where, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import type { Team, League } from './types';

const LEAGUES_COLLECTION = 'leagues';
const TEAMS_COLLECTION = 'teams';

// League functions
export async function getLeagues(): Promise<League[]> {
  const querySnapshot = await getDocs(collection(db, LEAGUES_COLLECTION));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as League));
}

export async function addLeague(leagueData: Omit<League, 'id'>): Promise<League> {
  const docRef = await addDoc(collection(db, LEAGUES_COLLECTION), leagueData);
  return { id: docRef.id, ...leagueData };
}

export async function deleteLeague(id: string): Promise<void> {
    const batch = writeBatch(db);

    // 1. Delete the league document
    const leagueRef = doc(db, LEAGUES_COLLECTION, id);
    const leagueDoc = await getDoc(leagueRef);
    const leagueData = leagueDoc.data();
    
    if (!leagueData) {
        throw new Error("League not found");
    }

    batch.delete(leagueRef);

    // 2. Find and delete all teams in that league
    const teamsQuery = query(collection(db, TEAMS_COLLECTION), where("league", "==", leagueData.name));
    const teamsSnapshot = await getDocs(teamsQuery);
    teamsSnapshot.forEach(teamDoc => {
        batch.delete(teamDoc.ref);
    });

    // 3. Commit the batch
    await batch.commit();
}

// Team functions
export async function getTeams(): Promise<Team[]> {
  const querySnapshot = await getDocs(collection(db, TEAMS_COLLECTION));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Team));
}

export async function addTeam(teamData: Omit<Team, 'id' | 'gamesPlayed' | 'points'>): Promise<Team> {
  const newTeamData = {
    ...teamData,
    gamesPlayed: teamData.wins + teamData.draws + teamData.losses,
    points: teamData.wins * 3 + teamData.draws,
  };
  const docRef = await addDoc(collection(db, TEAMS_COLLECTION), newTeamData);
  return { id: docRef.id, ...newTeamData };
}

export async function updateTeam(id: string, teamData: Omit<Team, 'id' | 'gamesPlayed' | 'points'>): Promise<Team | null> {
  const teamRef = doc(db, TEAMS_COLLECTION, id);
  const updatedData = {
    ...teamData,
    gamesPlayed: teamData.wins + teamData.draws + teamData.losses,
    points: teamData.wins * 3 + teamData.draws,
  };
  await updateDoc(teamRef, updatedData);
  return { id, ...updatedData };
}

export async function deleteTeam(id: string): Promise<void> {
  await deleteDoc(doc(db, TEAMS_COLLECTION, id));
}
