import axiosClient from '../api/axiosClient';

export const savedJobService = {
  getSavedJobs: async () => {
    const { data } = await axiosClient.get('/saved-jobs');
    return data.data.savedJobs;
  },
  saveJob: async (jobId) => {
    const { data } = await axiosClient.post(`/saved-jobs/${jobId}`);
    return data.data.savedJob;
  },
  removeSavedJob: async (jobId) => {
    const { data } = await axiosClient.delete(`/saved-jobs/${jobId}`);
    return data.data;
  },
};
