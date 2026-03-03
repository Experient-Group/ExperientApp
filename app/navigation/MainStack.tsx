import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import HomeScreen from '../screens/HomeScreen'

const homeStack = createNativeStackNavigator()

export default function MainStack() {
  return (
    <homeStack.Navigator>
      <homeStack.Screen name="Home" component={HomeScreen} />
    </homeStack.Navigator>
  )
}
