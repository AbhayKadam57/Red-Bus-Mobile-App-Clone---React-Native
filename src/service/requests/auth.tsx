import { resetAndNavigate } from '../../utils/NavigationUtils';
import apiClient from '../apiClient';
import {
  getRefreshToken,
  removeAccessToken,
  removeRefreshToken,
  setAccessToken,
  setRefreshToken,
} from '../storage';

export const loginWithGoogle = async (token: string) => {
  try {
    console.log('Sending request with token:', token);
    const response = await apiClient.post('/user/login', { 
      id_token: token  // Changed from id_token to access_token
    });
    console.log('Server response:', response.data);

    const { data } = response;
    
    if (!data) {
      throw new Error('No data received from server');
    }

    // Log the actual response structure
    console.log('Access token:', data.accessToken);
    console.log('Refresh token:', data.refreshToken);

    if (!data.accessToken || !data.refreshToken) {
      throw new Error('Missing tokens in server response');
    }

    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);
    return data.user;
  } catch (error: any) {
    console.error('Login error details:', error.response?.data || error.message);
    throw error;
  }
};
export const logout = async () => {
  removeAccessToken();
  removeRefreshToken();
  resetAndNavigate('LoginScreen');
};

export const refresh_tokens = async () => {
  try {
    const refreshToken = getRefreshToken();

    if (!refreshToken) {
      throw new Error('No refresh token found');
    }

    const { data } = await apiClient.post('/user/refresh', { refreshToken });
    if (data?.access_token) {
      setAccessToken(data?.access_token);
      return true;
    } else {
      throw new Error('Invalid refresh token');
    }
  } catch (error) {
    console.log('refresh token error', error);
    logout();
    return false;
  }
};
