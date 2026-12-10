import axiosClient from '../api/axiosClient';

export const interviewService = {
  getInterviews: async (params = {}) => {
    const { data } = await axiosClient.get('/interviews', { params });
    return data.data.interviews;
  },
  scheduleInterview: async (payload) => {
    const { data } = await axiosClient.post('/interviews', payload);
    return data.data.interview;
  },
  updateInterview: async (id, payload) => {
    const { data } = await axiosClient.put(`/interviews/${id}`, payload);
    return data.data.interview;
  },
  cancelInterview: async (id) => {
    const { data } = await axiosClient.delete(`/interviews/${id}`);
    return data.data.interview;
  },
};
