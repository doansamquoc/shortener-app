export interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;
  user: any | null;
  setAuth: (accessToken: string, user: any) => void;
  logout: () => void;
}
