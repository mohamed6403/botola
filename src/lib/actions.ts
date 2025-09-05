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

export async function saveTeam(prevState: any, formData: FormData) {
  const validatedFields = teamSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const { id, ...teamData } = validatedFields.data;

  try {
    if (!teamData.logoUrl) {
      teamData.logoUrl = `https://picsum.photos/40/40?random=${Date.now()}`;
    }

    let savedTeam;
    if (id) {
      savedTeam = await dbUpdateTeam(id, teamData as Omit<Team, 'id' | 'gamesPlayed' | 'points'>);
    } else {
      savedTeam = await addTeam(teamData as Omit<Team, 'id' | 'gamesPlayed' | 'points'>);
    }
    // Revalidate the public page to show updates
    revalidatePath('/', 'page');
    // We don't revalidate /admin to prevent redirection
    return { success: true, team: savedTeam };
  } catch (error) {
    console.error("Failed to save team:", error);
    return { error: 'Failed to save team.' };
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
    // We don't revalidate /admin to prevent redirection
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
