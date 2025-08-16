import React from 'react'
import Routes from './src/navigation/Routes'
import { NavigationContainer } from '@react-navigation/native'
import { StatusBar } from 'expo-status-bar'

export default function App () {
  return (
    <NavigationContainer>
      <StatusBar hidden={true}/>
      <Routes/>
    </NavigationContainer>
  )
}
