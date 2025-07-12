import axios from 'axios';
import { getBaseURL } from '../utils/apiConfig';

const BASE_URL = getBaseURL();

const admin_axi = axios.create({
  baseURL: BASE_URL,
});

admin_axi.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default admin_axi;








// // api.js
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage'; // or localStorage in web
// import { getBaseURL } from "../utils/apiConfig";

// const BASE_URL = getBaseURL();

// const admin_axi = axios.create({
//   baseURL: BASE_URL, // Your backend base URL
// });

// // Add a request interceptor to attach token
// admin_axi.interceptors.request.use(
//   async (config) => {
//     const token = await AsyncStorage.getItem('token'); // Or localStorage.getItem('token') for web
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// export default admin_axi;