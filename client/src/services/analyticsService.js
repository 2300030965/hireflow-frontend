import axiosClient from '../api/axiosClient';

export const analyticsService = {
  getPublicAnalytics: async () => {
    const { data } = await axiosClient.get('/analytics/public');
    return data.data.analytics;
  },
  getApplicantAnalytics: async () => {
    const { data } = await axiosClient.get('/analytics/applicant');
    return data.data.analytics;
  },
  getRecruiterAnalytics: async () => {
    const { data } = await axiosClient.get('/analytics/recruiter');
    return data.data.analytics;
  },
  getAdminAnalytics: async () => {
    const { data } = await axiosClient.get('/analytics/admin');
    return data.data.analytics;
  },
};
