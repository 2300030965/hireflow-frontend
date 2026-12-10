import axiosClient from '../api/axiosClient';

export const followUpService = {
  getFollowUps: async (params = {}) => {
    const { data } = await axiosClient.get('/followups', { params });
    return data.data.followUps;
  },
  createFollowUp: async (payload) => {
    const { data } = await axiosClient.post('/followups', payload);
    return data.data.followUp;
  },
  updateFollowUp: async (id, payload) => {
    const { data } = await axiosClient.put(`/followups/${id}`, payload);
    return data.data.followUp;
  },
  deleteFollowUp: async (id) => {
    const { data } = await axiosClient.delete(`/followups/${id}`);
    return data.data;
  },
};
