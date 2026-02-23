export interface User {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
}

export interface AuthSession {
  user: User;
  token: string;
}

export interface AuthState {
  session: AuthSession | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}
