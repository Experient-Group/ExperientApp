import React, {
  createContext,
  ReactNode,
  useEffect,
  useMemo,
  useReducer
} from "react";
import { AuthReducer, initialAuthState } from "./AuthReducer";
import { getCookie, removeCookie, setCookie } from "./AuthStorage";
import { AuthState } from "./types";

interface AuthContextValue {
  state: AuthState;
  signIn(token: string): Promise<void>;
  signOut(): Promise<void>;
}


export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(

    AuthReducer,
    initialAuthState
  );

  useEffect(() => {
    const bootstrap = async () => {

      const token = await getCookie()

      dispatch({
        type: "BOOTSTRAP_COMPLETE",
        isAuthenticated: Boolean(token),
      });
    };

    bootstrap();
  }, []);

  const signIn = async (token: string) => {

    await setCookie(token);
    dispatch({ type: "LOGIN_SUCCESS" });
  };

  const signOut = async () => {
    await removeCookie();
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

