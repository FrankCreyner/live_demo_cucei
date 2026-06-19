import { demoUsers, type User } from '../models/User';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthSession {
  token: string;
  expiresAt: string;
  user: User;
}

export async function login(payload: LoginPayload): Promise<AuthSession> {
  const user = demoUsers.find((entry) => entry.email === payload.email);

  if (!user || payload.password.length < 8) {
    throw new Error('Invalid credentials');
  }

  return {
    token: `demo-token-${user.id}`,
    expiresAt: '2026-06-30T23:59:59Z',
    user
  };
}

export async function logOut(): Promise<{ success: boolean }> {
  return { success: true };
}

export async function getCurrentUser(): Promise<User> {
  return demoUsers[0];
}

// Made with Bob
