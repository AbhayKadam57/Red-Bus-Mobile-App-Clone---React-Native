import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import LoginScreen from '../screens/LoginScreen'
import SplaceScreen from '../screens/SplaceScreen'
import { navigationRef } from '../utils/NavigationUtils'
import HomeScreen from '../screens/HomeScreen'
import BusListScreen from '../screens/BusListScreen'
import SeatSelectionScreen from '../screens/SeatSelectionScreen'

const Stack = createNativeStackNavigator()

const Navigation = () => {
  return (
   <NavigationContainer ref={navigationRef}>
     <Stack.Navigator initialRouteName='SplaceScreen' screenOptions={{headerShown:false}}>
       <Stack.Screen name="LoginScreen" component={LoginScreen} />
       <Stack.Screen name="SplaceScreen" component={SplaceScreen} />
       <Stack.Screen name="HomeScreen" component={HomeScreen} />
       <Stack.Screen name="BusListScreen" component={BusListScreen} />
       <Stack.Screen name="SeatSelectionScreen" component={SeatSelectionScreen} />
     </Stack.Navigator>
   </NavigationContainer>
  )
}

export default Navigation

const styles = StyleSheet.create({})