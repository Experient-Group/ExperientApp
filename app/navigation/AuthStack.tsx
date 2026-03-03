import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import LoginScreen from '../screens/LoginScreen'

const loginStack = createNativeStackNavigator()

export default function AuthStack() {
  return (
    <loginStack.Navigator>
      <loginStack.Screen name="Login" component={LoginScreen} />
    </loginStack.Navigator>
  )
}
