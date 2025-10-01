import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 1️⃣ Create an axios instance
const api = axios.create({
  baseURL: "https://salestrack.rocketsalestracker.com/api", 
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});


api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);



// 2️⃣ Generic GET request
export const getRequest = async (endpoint: string, params?: object) => {
  try {
    const response = await api.get(endpoint, { params });
    return response.data; // return only the data
  } catch (error: any) {
    console.error("GET Request Error:", error.response || error.message);
    throw error;
  }
};

// 3️⃣ Generic POST request (optional)
export const postRequest = async (endpoint: string, body: object) => {
  try {
    const response = await api.post(endpoint, body);
    return response.data;
  } catch (error: any) {
    console.error("POST Request Error:", error.response || error.message);
    throw error;
  }
};

export default api;
