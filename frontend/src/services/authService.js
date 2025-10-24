import api from './api';

class AuthService {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  removeToken() {
    this.token = null;
    localStorage.removeItem('token');
  }

  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    return response;
  }

  async register(userData) {
    const response = await api.post('/auth/register', userData);
    return response;
  }

  async getProfile() {
    const response = await api.get('/auth/profile');
    return response;
  }

  async updateProfile(profileData) {
    const response = await api.put('/auth/profile', profileData);
    return response;
  }

  async changePassword(passwordData) {
    const response = await api.put('/auth/change-password', passwordData);
    return response;
  }

  isAuthenticated() {
    return !!this.token;
  }
}

export const authService = new AuthService();
