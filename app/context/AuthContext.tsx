import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import type { AuthToken, User } from "../types/authTypes";
import { AuthContextType } from "../types/contextTypes";
import {
  asyncGetTokens,
  asyncRemoveTokens,
  asyncSetTokens,
} from "../utils/apis/asyncStorageApi";

type State = {
  user: User | null;
  accessToken: AuthToken | null;
  refreshToken: AuthToken | null;
  isLoading: boolean;
};

type Action =
  | {
      type: "setLogin";
      payload: {
        user: User | null;
        accessToken: AuthToken | null;
        refreshToken: AuthToken | null;
      };
    }
  | {
      type: "setLogout";
    }
  | {
      type: "setSession";
      payload: {
        accessToken: AuthToken | null;
        refreshToken: AuthToken | null;
      };
    };

const initState: State = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isLoading: true,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "setLogin":
      return {
        user: action.payload.user,
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
        isLoading: false,
      };
    case "setLogout":
      return {
        user: null,
        accessToken: null,
        refreshToken: null,
        isLoading: false,
      };
    //this case is here because I am required to only store access and refresh
    case "setSession":
      return {
        user: null,
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
        isLoading: false,
      };
  }
};

//undefined right now since createContext requires an arg, createContext("light")
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initState);

  useEffect(() => {
    restoreSignIn();
  }, []);

  //if the tokens are still in asyncStorage, resume session
  const restoreSignIn = async (): Promise<void> => {
    const responseTokens = await asyncGetTokens();
    //expired token or its missing
    if (!responseTokens) {
      //reset everything
      await asyncRemoveTokens();
      dispatch({
        type: "setSession",
        payload: { accessToken: null, refreshToken: null },
      });
      return;
    }
    //successfully recieved token
    dispatch({
      type: "setSession",
      payload: {
        accessToken: responseTokens.accessToken,
        refreshToken: responseTokens.refreshToken,
      },
    });
  };

  const signIn = async (
    user: User | null,
    accessToken: AuthToken,
    refreshToken: AuthToken,
  ): Promise<void> => {
    await asyncSetTokens({ accessToken, refreshToken });
    dispatch({
      type: "setLogin",
      payload: { user, accessToken, refreshToken },
    });
  };

  const signOut = async (): Promise<void> => {
    await asyncRemoveTokens();
    dispatch({
      type: "setLogout",
    });
  };

  //memoize calculation unless state changes
  const value = useMemo(() => {
    //if any of these conditions fail, this is false
    const isAuthenticated =
      Boolean(state.accessToken?.tokenValue) &&
      typeof state.accessToken?.tokenExpiration === "number" &&
      Date.now() < state.accessToken.tokenExpiration;

    return {
      user: state.user,
      accessToken: state.accessToken,
      refreshToken: state.refreshToken,
      isAuthenticated: isAuthenticated,
      isLoading: state.isLoading,
      signIn,
      signOut,
      restoreSignIn,
    };
  }, [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

//function to use AuthContext
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
