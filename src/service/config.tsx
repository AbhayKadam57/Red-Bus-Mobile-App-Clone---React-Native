import { Platform } from "react-native";

export const BASE_URL = Platform.OS === 'android' ? 'https://red-bus-booking-server.onrender.com' : 'https://red-bus-booking-server.onrender.com';