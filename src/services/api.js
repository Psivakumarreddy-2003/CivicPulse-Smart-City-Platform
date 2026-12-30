import axios from 'axios';
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001', timeout: 8000 });
export const getErrorMessage = (error) => error?.response?.data?.message || error?.message || 'Something went wrong. Please try again.';
export const list = async (resource, config) => (await api.get(`/${resource}`, config)).data;
export const create = async (resource, data) => (await api.post(`/${resource}`, data)).data;
export const update = async (resource, id, data) => (await api.patch(`/${resource}/${id}`, data)).data;
export const remove = async (resource, id) => api.delete(`/${resource}/${id}`);