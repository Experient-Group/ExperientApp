import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useEffect, useReducer } from 'react';

type State = {
  isLoading: boolean;
  isAuthenticated: boolean;
};

type Action =
  | {type: 'RESTORE'}
  | {type: 'LOGIN'}
  | {type: 'LOGOUT'};

const initialState: State = {
  isLoading: true,
  isAuthenticated: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'RESTORE':
      return {isLoading: false, isAuthenticated: true};
    case 'LOGIN':
      return {isLoading: false, isAuthenticated: true};
    case 'LOGOUT':
      return {isLoading: false, isAuthenticated: false};
    default:
      return state;
  }
}

export const AuthContext = createContext<any>(null);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const bootstrap = async () => {
      const accessToken = await AsyncStorage.getItem('accessToken');
      const expiry = await AsyncStorage.getItem('tokenExpiry');

      if (accessToken && expiry && Date.now() < Number(expiry)) {
        dispatch({type: 'RESTORE'});
      } else {
        dispatch({type: 'LOGOUT'});
      }
    };

    bootstrap();
  }, []);

  const login = async (access: string, refresh: string) => {
    const expiry = Date.now() + 60 * 60 * 1000; // 1 hour

    await AsyncStorage.multiSet([
      ['accessToken', access],
      ['refreshToken', refresh],
      ['tokenExpiry', expiry.toString()],
    ]);

    dispatch({type: 'LOGIN'});
  };

  const logout = async () => {
    await AsyncStorage.clear();
    dispatch({type: 'LOGOUT'});
  };

  return (
    <AuthContext.Provider value={{...state, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
};
