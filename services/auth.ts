import { api } from './api';
import { saveAuthToken, saveUser, clearAll, getAuthToken, getUser } from '@/lib/storage';
import type { User, AuthSession } from '@/types/auth';

interface AuthResponse {
  token: string;
  user: User;
}

export async function signIn(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  const result = await api.post<AuthResponse>('/auth/signin', { email, password });

  if (result.error) {
    return { success: false, error: result.error };
  }

  if (result.data) {
    await saveAuthToken(result.data.token);
    await saveUser(result.data.user);
  }

  return { success: true };
}

export async function register(
  name: string,
  email: string,
  password: string,
): Promise<{ success: boolean; error?: string }> {
  const result = await api.post<AuthResponse>('/auth/register', { name, email, password });

  if (result.error) {
    return { success: false, error: result.error };
  }

  if (result.data) {
    await saveAuthToken(result.data.token);
    await saveUser(result.data.user);
  }

  return { success: true };
}

export async function signOut(): Promise<void> {
  await clearAll();
}

export async function getSession(): Promise<AuthSession | null> {
  const token = await getAuthToken();
  const user = await getUser<User>();

  if (!token || !user) {
    return null;
  }

  // TODO: Optionally validate token with the server
  return { user, token };
}
