import React, { createContext, useReducer } from 'react';
import { kill, saveCookies } from '../storage/tokenStorage';
import { authReducer, initialState } from './AuthReducer';

export const AuthContext = createContext<any>(null)

export const AuthProvider = ({ children }: any) => {
    const [state, dispatch] = useReducer(authReducer, initialState)

    const signIn = async (accessToken: string, refreshToken: string) => {
        await saveCookies(accessToken, refreshToken)
        dispatch({ type: 'SIGN_IN', accessToken, refreshToken })
    }

    const signOut = async () => {
        await kill()
        dispatch({ type: 'SIGN_OUT' })
    }

    return (
        <AuthContext.Provider value={{ state, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    )
}
