import { AuthToken, User } from "./authTypes";

export type AuthContextType = {
  user: User | null;
  accessToken: AuthToken | null;
  refreshToken: AuthToken | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (
    user: User | null,
    accessToken: AuthToken,
    refreshToken: AuthToken,
  ) => Promise<void>;
  signOut: () => Promise<void>;
  restoreSignIn: () => Promise<void>;
};
