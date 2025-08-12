import axios from 'axios';

const AUTH_API_BASE_URL = 'http://localhost:8083/api/auth';

export async function login(phoneNumber: string, password: string) {
  try {
    const res = await axios.post(`${AUTH_API_BASE_URL}/login`, { phoneNumber, password });
    if (res.data && res.data.token) {
      localStorage.setItem('token', res.data.token);
      return { success: true, data: res.data, message: 'Login successful' };
    }
    return { success: false, error: 'No token received', message: 'Login failed' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.message || error.message, message: 'Login failed' };
  }
}

export async function register(name: string, phoneNumber: string, password: string) {
  try {
    const res = await axios.post(`${AUTH_API_BASE_URL}/register`, { name, phoneNumber, password });
    if (res.data && res.data.token) {
      localStorage.setItem('token', res.data.token);
      return { success: true, data: res.data, message: 'Registration successful' };
    }
    return { success: false, error: 'No token received', message: 'Registration failed' };
  } catch (error: any) {
    return { success: false, error: error.response?.data?.message || error.message, message: 'Registration failed' };
  }
}

export function logout() {
  localStorage.removeItem('token');
}

export function getToken() {
  return localStorage.getItem('token');
} 