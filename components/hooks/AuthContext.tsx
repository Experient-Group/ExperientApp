import { ACCESS_TOKEN, REFRESH_TOKEN } from '@/constants/Constants';
import axios, { AxiosResponse } from 'axios';
import { createContext, ReactElement, useContext, useLayoutEffect, useReducer, useRef } from "react";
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
    const { get, set, deleteSession } = useAsyncStorage();
    const initialized = useRef<boolean>(false);
    const [state, dispatch] = useReducer(reducer,
        { isLoggedIn: false });

    useLayoutEffect(() => {
        const initialize = async () => {
            try {
                const checkStorageForTokens = async () => {
                    const storedAccessToken = await get('accessToken');
                    const storedRefreshToken = await get('refreshToken');
                    if (storedAccessToken && storedRefreshToken) {
                        return {
                            accessToken: storedAccessToken,
                            refreshToken: storedRefreshToken
                        }
                    }
                    return;
                }

                const storedTokens = await checkStorageForTokens();

                if (storedTokens) {
                    dispatch(LoginAction);
                }

                initialized.current = true;
            } catch (error) {
                console.warn('Auth tokens not found in storage');
            }
        }

        if (!initialized.current) {
            initialize();
        }


    }, []);



    const login = async (username: string, password: string) => {
        try {
            const response = await axios.post(
                'timetracker-api.experient.com/auth/login',
                { username, password },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    timeout: 10000,
                }
            );

            const { accessToken, refreshToken } = parseHeaders(response);

            if (accessToken && refreshToken) {
                console.log('Storing tokens in AsyncStorage...');

                await set(ACCESS_TOKEN, accessToken);
                await set(REFRESH_TOKEN, refreshToken);

                dispatch(LoginAction);
            } else {
                const errorMsg = `Missing tokens - accessToken: ${accessToken ? 'present' : 'missing'}, refreshToken: ${refreshToken ? 'present' : 'missing'}`;
                console.error(errorMsg);
                throw new Error(`Authentication failed: ${errorMsg}`);
            }

        } catch (error) {
            dispatch(LogoutAction);
            Alert.alert('Something went wrong.');
            console.error(error);
        }
    }

    const logout = async () => {
        await deleteSession();
        dispatch(LogoutAction);
    }


    const parseHeaders = (response: AxiosResponse<any, any, {}>) => {
        const setCookieHeaders = response.request?.responseHeaders?.['Set-Cookie'];

        // Parse cookies from the Set-Cookie header
        let accessToken = '';
        let refreshToken = '';

        if (setCookieHeaders) {
            // Handle both string and array formats from axios
            const cookieString = Array.isArray(setCookieHeaders)
                ? setCookieHeaders.join(', ')
                : setCookieHeaders;

            // Split tokens properly - handle comma separation between tokens
            const tokens = cookieString.split(/,(?=\s*\w+=)/);

            tokens.forEach((cookie: string) => {
                const trimmedCookie = cookie.trim();
                console.log('Processing cookie:', trimmedCookie);

                if (trimmedCookie.startsWith('accessToken=')) {
                    accessToken = trimmedCookie.split('=')[1].split(';')[0];
                } else if (trimmedCookie.startsWith('refreshToken=')) {
                    refreshToken = trimmedCookie.split('=')[1].split(';')[0];
                }
            });


            return {
                accessToken,
                refreshToken
            }

        } else {
            console.warn('No Set-Cookie headers found in request.responseHeaders');
            console.log('Available responseHeader keys:', Object.keys(response.request?.responseHeaders || {}));
            console.log('Response status:', response.status, response.statusText);
        }

        throw new Error("Authentication failed")
    }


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
