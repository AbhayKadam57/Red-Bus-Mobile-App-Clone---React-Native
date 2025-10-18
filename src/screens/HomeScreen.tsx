import { View, Text, SafeAreaView, SafeAreaViewBase } from 'react-native'
import React from 'react'
import {UserCircleIcon} from "react-native-heroicons/solid"
import { logout } from '../service/requests/auth'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Bookings from '../components/home/Bookings'

const HomeScreen = () => {

  const safeAreaInsets = useSafeAreaInsets()
  return (
    <View className="flex-1 bg-white" style={{ paddingTop: safeAreaInsets.top }}>
      <View className='flex-row justify-between items-center px-4 py-2'>
        <Text className='font-okra font-bold text-3xl'>Bus Ticket</Text>
        <UserCircleIcon color='red' size={38} onPress={logout}/>
      </View>
      <Bookings/>
    </View>
  )
}

export default HomeScreen