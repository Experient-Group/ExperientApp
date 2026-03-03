import { authReducer, initialState } from '@/context/AuthReducer';
import { removeCookie } from '@/storage/tokenStorage';
import React, { createContext, useReducer } from 'react';

export const AuthContext = createContext<any>(null);
export const AuthProvider = ({ children }: any) => {

    const [state, dispatch] = useReducer(authReducer, initialState)

    const signIn = async (accessToken: string, refreshToken: string) => {
        // we already receive the token to sign in, no need to access a property on
        // the string returned by getCookie (or adjust getCookies return val)
        dispatch({
            type: 'SIGN_IN',
            accessToken
        });
    }

    const signOut = async () => {
        removeCookie();
        dispatch({ type: 'SIGN_OUT' })
    }

    return (
        <AuthContext.Provider value={{ state, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    )
}
