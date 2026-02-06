import { createContext, ReactElement, useContext, useReducer } from "react";
import { Alert } from "react-native";
import { useAsyncStorage } from "./useAsyncStorage";

interface AuthAction {
    type: 'LOGIN' | 'LOGOUT';
}

const LoginAction: AuthAction = { type: 'LOGIN' }
const LogoutAction: AuthAction = { type: 'LOGOUT' }


interface AuthState {
    isLoggedIn: boolean;
}
interface AuthContextType extends AuthState {
    login: (user: string, pass: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    isLoggedIn: false,
    login: (user: string, pass: string) => console.error("Not Implemented"),
    logout: () => console.error("Not Implemented"),
});

const reducer = (state: AuthState, action: AuthAction) => {
    switch (action.type) {
        case 'LOGIN':
            return { isLoggedIn: true };
        case 'LOGOUT':
            return { isLoggedIn: false };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }: { children: ReactElement[] }) => {
    const { get, set } = useAsyncStorage();
    const [state, dispatch] = useReducer(reducer,
        { isLoggedIn: false });

    const login = async (username: string, password: string) => {
        try {
            const response = await fetch(
                `timetracker-api.experient.com/auth/login`,
                {
                    method: 'post',
                    body: JSON.stringify({ username, password }),
                }
            );

            // Get all Set-Cookie headers
            const setCookieHeaders = response.headers.get('Set-Cookie');
            console.log('Set-Cookie headers:', setCookieHeaders);

            // Parse cookies from the Set-Cookie header
            let accessToken = '';
            let refreshToken = '';

            if (setCookieHeaders) {
                const cookies = setCookieHeaders.split(',');
                cookies.forEach(cookie => {
                    const trimmedCookie = cookie.trim();
                    if (trimmedCookie.startsWith('accessToken=')) {
                        accessToken = trimmedCookie.split('=')[1].split(';')[0];
                    } else if (trimmedCookie.startsWith('refreshToken=')) {
                        refreshToken = trimmedCookie.split('=')[1].split(';')[0];
                    }
                });
            }

            console.log('accessToken:', accessToken);
            console.log('refreshToken:', refreshToken);

            const result = await response.json();

            // Store tokens if needed
            if (accessToken && refreshToken) {
                await set('accessToken', accessToken);
                await set('refreshToken', refreshToken);
                dispatch(LoginAction);
            } else {
                throw new Error('No tokens received');
            }

        } catch (error) {
            dispatch(LogoutAction);
            Alert.alert('Something went wrong.');
            console.error(error);
        }
    }

    const logout = () => {
        dispatch(LogoutAction);
    }


    console.log('login state:', state);

    return (
        <AuthContext.Provider value={{
            isLoggedIn: state.isLoggedIn,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error(`UseAuth must be used within an AuthProvider`);
    }
    return context;
}
