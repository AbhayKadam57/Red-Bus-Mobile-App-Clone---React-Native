import { BASE_URL } from './config';
import axios from 'axios';
import { getAccessToken, getRefreshToken, setAccessToken } from './storage';

const apiClient = axios.create({
  baseURL: BASE_URL,
});

//Request Interceptor to add token to request headers
apiClient.interceptors.request.use(
  async config => {
    // You can get the token from your storage or state management
    const token = getAccessToken();
    console.log("Token",token)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle responses globally
apiClient.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 403) {
      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        return Promise.reject(error);
      }

      try {
        const { data } = await axios.post(`${BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        setAccessToken(data.accessToken);
        error.config.headers.Authorization = `Bearer ${data.accessToken}`;
        return axios(error.config);
      } catch (err) {
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
