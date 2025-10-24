import api from './api';

class UsersService {
  async getUsers(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/users?${queryString}`);
    return response;
  }

  async getUserById(id) {
    const response = await api.get(`/users/${id}`);
    return response;
  }

  async createUser(userData) {
    const response = await api.post('/users', userData);
    return response;
  }

  async updateUser(id, userData) {
    const response = await api.put(`/users/${id}`, userData);
    return response;
  }

  async deleteUser(id) {
    const response = await api.delete(`/users/${id}`);
    return response;
  }

  async getUserStats() {
    const response = await api.get('/users/stats');
    return response;
  }
}

export const usersService = new UsersService();
