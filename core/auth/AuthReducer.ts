import { AuthAction, AuthState } from "./types";


//  Initial state assumes we are bootstrapping.
// The app must verify credentials
//  before rendering either stac
 
export const initialAuthState: AuthState = {
  status: "bootstrapping",
};

// Pure reducer
export function authReducer(
  state: AuthState,
  action: AuthAction
): AuthState {
  switch (action.type) {
    case "BOOTSTRAP_COMPLETE":
      return {
        status: action.isAuthenticated
          ? "authenticated"
          : "unauthenticated",
      };

    case "LOGIN_SUCCESS":
      return { status: "authenticated" };

    case "LOGOUT":
      return { status: "unauthenticated" };

    default:
      return state;
  }
}
