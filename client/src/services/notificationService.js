import axiosClient from '../api/axiosClient';

export const notificationService = {
  getNotifications: async (params = {}) => {
    const { data } = await axiosClient.get('/notifications', { params });
    return data.data;
  },
  markAsRead: async (id) => {
    const { data } = await axiosClient.patch(`/notifications/${id}/read`);
    return data.data.notification;
  },
  markAllAsRead: async () => {
    const { data } = await axiosClient.patch('/notifications/read-all');
    return data.data;
  },
  sendNotification: async (payload) => {
    const { data } = await axiosClient.post('/notifications', payload);
    return data.data.notification;
  },
};
