import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useMutation } from '@tanstack/react-query';
import { loginWithGoogle } from '../service/requests/auth';
import { resetAndNavigate } from '../utils/NavigationUtils';

GoogleSignin.configure({
  webClientId:
    '783624674572-ibctu0m8uvniqmkrk5ott25cjna49edj.apps.googleusercontent.com',
  offlineAccess: true, // Add this
  forceCodeForRefreshToken: true, // Add this
});

const LoginScreen = () => {
  const [phone, setPhone] = useState('');

  const loginMutation = useMutation({
    mutationFn: loginWithGoogle,
    onSuccess: () => {
      resetAndNavigate('HomeScreen');
    },
    onError: error => {
      console.log('Login error', error);
    },
  });

  // const handleGoogleSignIn = async () => {
  //   try {
  //     await GoogleSignin.hasPlayServices();
  //     const userInfo = await GoogleSignin.signIn();
  //     console.log('Google Sign-In response:', userInfo);
      
  //     const idToken = await GoogleSignin.getTokens();
  //     console.log('Google Tokens:', idToken);
      
  //     if (!idToken.accessToken) {
  //       throw new Error('No access token received from Google Sign-In');
  //     }
      
  //     loginMutation.mutate(idToken.idToken);
  //   } catch (error) {
  //     console.error('Google Sign-In error', error);
  //   }
  // };
   const handleGoogleSignin = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      loginMutation.mutate(response.data?.idToken as string);
    } catch (error) {
      console.error('Google Signin error ', error);
    }
  };
  return (
    <View>
      <Image
        source={require('../assets/images/cover.jpeg')}
        className="w-full h-64 bg-cover"
      />
      <View className="p-4">
        <Text className="font-okra font-semibold text-xl text-center">
          Create Account or Sign in
        </Text>
        <View className="my-4 mt-12 border-1 gap-2 border border-black px-2 flex-row items-center">
          <Text className="font-okra w-[10%] font-bold text-base">+91</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
            keyboardType="number-pad"
            placeholder="Enter 10 digit phone number"
            className="font-okra w-[90%] h-11"
          />
        </View>
        <TouchableOpacity
          onPress={handleGoogleSignin}
          className="bg-tertiary justify-center items-center p-3"
        >
          <Text className="text-white font-okra font-semibold">LET'S GO</Text>
        </TouchableOpacity>
        <Text className="text-center my-8 text-sm font-okra text-gray-700">
          ------ OR ------
        </Text>
        <View className="flex items-center justify-center flex-row gap-4">
          <TouchableOpacity
            onPress={handleGoogleSignin}
            className="border border-1 border-gray-300 p-2 rounded-full"
          >
            <Image
              source={require('../assets/images/google.png')}
              className="w-5 h-5 contain-size"
            />
          </TouchableOpacity>
          <TouchableOpacity className="border border-1 border-gray-300 p-2 rounded-full">
            <Image
              source={require('../assets/images/apple.png')}
              className="w-5 h-5 contain-size"
            />
          </TouchableOpacity>
        </View>

        <Text className="font-okra text-sm text-gray-500 font-medium text-center mt-10 w-73 self-center">
          By signing in you agree to our Terms & Conditions and Privacy Policy
        </Text>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({});
