import { NavigationContainer } from '@react-navigation/native'
import React, { useContext } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { AuthContext } from '../context/AuthContext'
import AuthStack from './AuthStack'
import MainStack from './MainStack'

export default function AppNavigator() {
    const { state } = useContext(AuthContext)

    if (state.loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        )
    }

    return (
        <NavigationContainer>
            {state.accessToken ? <MainStack /> : <AuthStack />}
        </NavigationContainer>
    )
}
