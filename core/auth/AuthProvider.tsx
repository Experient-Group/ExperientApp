import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { authReducer, initialAuthState } from "./AuthReducer";
import { authStorage } from "./AuthStorage";
import { AuthState } from "./types";

interface AuthContextValue {
  state: AuthState;
  signIn(token: string): Promise<void>;
  signOut(): Promise<void>;
}

/**
 * AuthContext is intentionally private - 
 */
const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(
    authReducer,
    initialAuthState
  );

  useEffect(() => {
    const bootstrap = async () => {
      const token = await authStorage.getToken();

      dispatch({
        type: "BOOTSTRAP_COMPLETE",
        isAuthenticated: Boolean(token),
      });
    };

    bootstrap();
  }, []);

  const signIn = async (token: string) => {
    await authStorage.setToken(token);
    dispatch({ type: "LOGIN_SUCCESS" });
  };

  const signOut = async () => {
    await authStorage.clearToken();
    dispatch({ type: "LOGOUT" });
  };

  const value = useMemo(
    () => ({ state, signIn, signOut }),
    [state]
  );


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// used to access context
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
}
