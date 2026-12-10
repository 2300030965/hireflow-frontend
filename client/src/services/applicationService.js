import axiosClient from '../api/axiosClient';

export const applicationService = {
  applyToJob: async (payload) => {
    const { data } = await axiosClient.post('/applications', payload);
    return data.data.application;
  },
  getMyApplications: async (params = {}) => {
    const { data } = await axiosClient.get('/applications/my', { params });
    return { applications: data.data.applications, meta: data.meta };
  },
  getRecruiterApplications: async (params = {}) => {
    const { data } = await axiosClient.get('/applications/recruiter', { params });
    return { applications: data.data.applications, meta: data.meta };
  },
  getApplicationById: async (id) => {
    const { data } = await axiosClient.get(`/applications/${id}`);
    return data.data.application;
  },
  updateApplication: async (id, payload) => {
    const { data } = await axiosClient.put(`/applications/${id}`, payload);
    return data.data.application;
  },
  updateStatus: async (id, payload) => {
    const { data } = await axiosClient.patch(`/applications/${id}/status`, payload);
    return data.data.application;
  },
  withdrawApplication: async (id) => {
    const { data } = await axiosClient.delete(`/applications/${id}`);
    return data.data.application;
  },
};
