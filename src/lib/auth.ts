'use server';

import { cookies } from 'next/headers';

const SESSION_COOKIE_NAME = 'gridiron_session';

// Hardcoded admin credentials
const ADMIN_EMAIL = 'admin@example.com';
const ADMIN_PASSWORD = 'password';

export async function getSession() {
  const session = cookies().get(SESSION_COOKIE_NAME);
  return session ? JSON.parse(session.value) : null;
}

export async function setSession(email: string) {
  if (email !== ADMIN_EMAIL) {
    throw new Error('Invalid user for session');
  }

  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const session = { email, expires };

  cookies().set(SESSION_COOKIE_NAME, JSON.stringify(session), {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
}

export async function deleteSession() {
  cookies().delete(SESSION_COOKIE_NAME);
}

export async function verifyCredentials(email?: string, password?: string) {
  return email === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}
