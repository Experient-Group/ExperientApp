export type AuthState = {
  accessToken: string | null
  refreshToken: string | null
  loading: boolean
}

export type AuthAction =
  | { type: 'SIGN_IN'; accessToken: string; refreshToken: string }
  | { type: 'SIGN_OUT' }

export const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  loading: true,
}

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SIGN_IN':
      return {
        ...state,
        accessToken: action.accessToken,
        refreshToken: action.refreshToken,
      }
    case 'SIGN_OUT':
      return {
        ...state,
        accessToken: null,
        refreshToken: null,
      }
    default:
      return state
  }
}
