import api from './api.js';

export const mysteryService = {
  async list() { const { data } = await api.get('/mysteries'); return data.data.mysteries; },
  async get(id) { const { data } = await api.get(`/mysteries/${id}`); return data.data.mystery; },
  async generate(values) { const { data } = await api.post('/mysteries/generate', values); return data.data.mystery; },
  async remove(id) { await api.delete(`/mysteries/${id}`); },
  async saveNotes(id, content) { const { data } = await api.put(`/mysteries/${id}/notes`, { content }); return data.data.note; },
  async submitVerdict(id, values) { const { data } = await api.post(`/mysteries/${id}/verdict`, values); return data.data.result; },
  async result(id) { const { data } = await api.get(`/mysteries/${id}/result`); return data.data.result; },
};
