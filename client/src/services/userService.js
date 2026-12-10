import axiosClient from '../api/axiosClient';

export const userService = {
  getProfile: async () => {
    const { data } = await axiosClient.get('/users/profile');
    return data.data.user;
  },
  updateProfile: async (payload) => {
    const { data } = await axiosClient.put('/users/profile', payload);
    return data.data.user;
  },
  getUserById: async (id) => {
    const { data } = await axiosClient.get(`/users/${id}`);
    return data.data.user;
  },
};
