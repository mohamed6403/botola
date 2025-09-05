'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { 
  addTeam, 
  deleteTeam as dbDeleteTeam, 
  updateTeam as dbUpdateTeam,
  addLeague,
  deleteLeague as dbDeleteLeague
} from './data';
import { deleteSession, setSession, verifyCredentials } from './auth';
import type { Team } from './types';

const teamSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Team name must be at least 2 characters'),
  logoUrl: z.string().url('Please enter a valid URL for the logo').optional().or(z.literal('')),
  league: z.string().min(1, 'Please select a league'),
  wins: z.coerce.number().min(0, 'Wins cannot be negative'),
  draws: z.coerce.number().min(0, 'Draws cannot be negative'),
  losses: z.coerce.number().min(0, 'Losses cannot be negative'),
});

type SaveTeamState = {
  errors?: {
    name?: string[];
    logoUrl?: string[];
    league?: string[];
    wins?: string[];
    draws?: string[];
    losses?: string[];
  };
  error?: string;
  success?: boolean;
  team?: Team;
};


export async function saveTeam(prevState: any, formData: FormData): Promise<SaveTeamState> {
  const rawData = Object.fromEntries(formData.entries());
  
  // If editing, the ID will be present
  if (rawData.id) {
     const validatedFields = teamSchema.safeParse(rawData);
      if (!validatedFields.success) {
        return {
          errors: validatedFields.error.flatten().fieldErrors,
        };
      }
      const { id, ...teamData } = validatedFields.data;

      if (!teamData.logoUrl) {
          teamData.logoUrl = `https://picsum.photos/40/40?random=${Date.now()}`;
      }

      try {
        const savedTeam = await dbUpdateTeam(id!, teamData as Omit<Team, 'id' | 'gamesPlayed' | 'points'>);
        revalidatePath('/', 'page');
        return { success: true, team: savedTeam! };
      } catch (error) {
        console.error("Failed to update team:", error);
        return { error: 'Failed to update team.' };
      }

  } else { // Otherwise, creating a new team
      const validatedFields = teamSchema.safeParse(rawData);
      if (!validatedFields.success) {
        return {
          errors: validatedFields.error.flatten().fieldErrors,
        };
      }
      
      const { id, ...teamData } = validatedFields.data;
       if (!teamData.logoUrl) {
          teamData.logoUrl = `https://picsum.photos/40/40?random=${Date.now()}`;
      }

      try {
        const savedTeam = await addTeam(teamData as Omit<Team, 'id' | 'gamesPlayed' | 'points'>);
        revalidatePath('/', 'page');
        return { success: true, team: savedTeam };
      } catch (error) {
        console.error("Failed to create team:", error);
        return { error: 'Failed to create team.' };
      }
  }
}

export async function deleteTeam(id: string) {
  try {
    await dbDeleteTeam(id);
    revalidatePath('/', 'page');
    revalidatePath('/admin', 'page');
  } catch (error) {
    console.error("Failed to delete team:", error);
    throw new Error('Failed to delete team.');
  }
}

const leagueSchema = z.object({
  name: z.string().min(2, 'League name must be at least 2 characters'),
});

export async function saveLeague(prevState: any, formData: FormData) {
  const validatedFields = leagueSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const newLeague = await addLeague(validatedFields.data);
    revalidatePath('/', 'page');
    return { success: true, league: newLeague };
  } catch (error) {
    console.error("Failed to save league:", error);
    return { error: 'Failed to save league.' };
  }
}

export async function deleteLeague(id: string) {
  try {
    await dbDeleteLeague(id);
    revalidatePath('/', 'page');
    revalidatePath('/admin', 'page');
  } catch (error) {
    console.error("Failed to delete league:", error);
    throw new Error('Failed to delete league.');
  }
}


const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
});

export async function handleLogin(prevState: any, formData: FormData) {
  const validatedFields = loginSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return { error: 'Invalid email or password format.' };
  }

  const { email, password } = validatedFields.data;
  
  if (await verifyCredentials(email, password)) {
    await setSession(email);
    redirect('/admin');
  } else {
    return { error: 'Invalid email or password.' };
  }
}

export async function handleLogout() {
  await deleteSession();
  redirect('/admin/login');
}
