import axiosClient from '../api/axiosClient';

export const authService = {
  register: async (payload) => {
    const { data } = await axiosClient.post('/auth/register', payload);
    return data.data;
  },
  login: async (payload) => {
    const { data } = await axiosClient.post('/auth/login', payload);
    return data.data;
  },
  logout: async () => {
    const { data } = await axiosClient.post('/auth/logout');
    return data;
  },
  getMe: async () => {
    const { data } = await axiosClient.get('/auth/me');
    return data.data.user;
  },
  forgotPassword: async (email) => {
    const { data } = await axiosClient.post('/auth/forgot-password', { email });
    return data;
  },
  resetPassword: async (payload) => {
    const { data } = await axiosClient.post('/auth/reset-password', payload);
    return data;
  },
};
