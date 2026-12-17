import api from './api.js';

export const authService = {
  async register(values) { const { data } = await api.post('/auth/register', values); return data.data; },
  async login(values) { const { data } = await api.post('/auth/login', values); return data.data; },
  async me() { const { data } = await api.get('/auth/me'); return data.data.user; },
};
