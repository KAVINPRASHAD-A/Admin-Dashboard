import api from './api';

class DashboardService {
  async getDashboardStats() {
    const response = await api.get('/dashboard/stats');
    return response;
  }

  async getAnalytics(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/dashboard/analytics?${queryString}`);
    return response;
  }

  async getSystemHealth() {
    const response = await api.get('/dashboard/health');
    return response;
  }
}

export const dashboardService = new DashboardService();
