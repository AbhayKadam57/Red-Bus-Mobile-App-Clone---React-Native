
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Navigation from './src/navigation/Navigation'
import "./global.css"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './src/service/queryClient'
import {SafeAreaProvider} from "react-native-safe-area-context"

const App = () => {
  return (
    <SafeAreaProvider>
       <QueryClientProvider client={queryClient}>
      <Navigation/>
    </QueryClientProvider>
    </SafeAreaProvider>
   
   
  )
}

export default App

const styles = StyleSheet.create({})