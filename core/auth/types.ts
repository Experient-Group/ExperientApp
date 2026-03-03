/**
 * AuthStatus models the finite states of authentication
 * across the lifecycle of the application.
 *
 * We explicitly model this as a state machine instead of
 * booleans to prevent ambiguous combinations like:
 *   isLoading=true + isAuthenticated=true
 *
 * This makes transitions predictable and scalable.
 */
export type AuthStatus =
  | "bootstrapping"     // App launch; checking persisted token
  | "authenticated"     // User session valid
  | "unauthenticated";  // No valid session

/**
 * Single source of truth for authentication state.
 *
 * Note:
 * We intentionally do NOT store the access token here.
 * The token is persisted only in storage because:
 *   - It is not needed for rendering decisions.
 *   - Keeping it out of memory reduces surface area.
 */
export interface AuthState {
  status: AuthStatus;
}

/**
 * Discrete state transitions.
 * These are the ONLY ways auth state may change.
 *
 * This protects the system from implicit mutation.
 */
export type AuthAction =
  | { type: "BOOTSTRAP_COMPLETE"; isAuthenticated: boolean }
  | { type: "LOGIN_SUCCESS" }
  | { type: "LOGOUT" };
