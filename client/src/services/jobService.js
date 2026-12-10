import axiosClient from '../api/axiosClient';

export const jobService = {
  getJobs: async (params = {}) => {
    const { data } = await axiosClient.get('/jobs', { params });
    return { jobs: data.data.jobs, meta: data.meta };
  },
  getJobById: async (id) => {
    const { data } = await axiosClient.get(`/jobs/${id}`);
    return data.data.job;
  },
  createJob: async (payload) => {
    const { data } = await axiosClient.post('/jobs', payload);
    return data.data.job;
  },
  updateJob: async (id, payload) => {
    const { data } = await axiosClient.put(`/jobs/${id}`, payload);
    return data.data.job;
  },
  deleteJob: async (id) => {
    const { data } = await axiosClient.delete(`/jobs/${id}`);
    return data.data;
  },
};
