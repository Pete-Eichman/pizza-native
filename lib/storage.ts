import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  AUTH_TOKEN: '@pizzapostr/auth-token',
  USER: '@pizzapostr/user',
  THEME: '@pizzapostr/theme',
} as const;

export async function saveAuthToken(token: string): Promise<void> {
  await AsyncStorage.setItem(KEYS.AUTH_TOKEN, token);
}

export async function getAuthToken(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.AUTH_TOKEN);
}

export async function clearAuthToken(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.AUTH_TOKEN);
}

export async function saveUser(user: object): Promise<void> {
  await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
}

export async function getUser<T>(): Promise<T | null> {
  const data = await AsyncStorage.getItem(KEYS.USER);
  return data ? JSON.parse(data) : null;
}

export async function clearAll(): Promise<void> {
  await AsyncStorage.removeMany([KEYS.AUTH_TOKEN, KEYS.USER]);
}

export async function saveThemePreference(theme: 'light' | 'dark'): Promise<void> {
  await AsyncStorage.setItem(KEYS.THEME, theme);
}

export async function getThemePreference(): Promise<'light' | 'dark' | null> {
  const theme = await AsyncStorage.getItem(KEYS.THEME);
  return theme as 'light' | 'dark' | null;
}
