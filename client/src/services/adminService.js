import axiosClient from '../api/axiosClient';

export const adminService = {
  getDashboard: async () => {
    const { data } = await axiosClient.get('/admin/dashboard');
    return data.data;
  },
  getUsers: async (params = {}) => {
    const { data } = await axiosClient.get('/admin/users', { params });
    return { users: data.data.users, meta: data.meta };
  },
  updateUserStatus: async (id, accountStatus) => {
    const { data } = await axiosClient.patch(`/admin/users/${id}/status`, { accountStatus });
    return data.data.user;
  },
  getJobs: async (params = {}) => {
    const { data } = await axiosClient.get('/admin/jobs', { params });
    return { jobs: data.data.jobs, meta: data.meta };
  },
  updateJobStatus: async (id, status) => {
    const { data } = await axiosClient.patch(`/admin/jobs/${id}/status`, { status });
    return data.data.job;
  },
  getApplications: async (params = {}) => {
    const { data } = await axiosClient.get('/admin/applications', { params });
    return { applications: data.data.applications, meta: data.meta };
  },
  getLogs: async (params = {}) => {
    const { data } = await axiosClient.get('/admin/logs', { params });
    return { logs: data.data.logs, meta: data.meta };
  },
};
