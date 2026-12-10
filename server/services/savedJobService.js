const SavedJob = require('../models/SavedJob');
const Job = require('../models/Job');
const AppError = require('../utils/AppError');

const saveJob = async (applicantId, jobId) => {
  const job = await Job.findById(jobId);
  if (!job) {
    throw new AppError('Job posting not found.', 404);
  }

  const existing = await SavedJob.findOne({ applicantId, jobId });
  if (existing) {
    return existing.populate('jobId');
  }

  const saved = await SavedJob.create({ applicantId, jobId });
  return saved.populate('jobId');
};

const getSavedJobs = async (applicantId) => {
  const saved = await SavedJob.find({ applicantId })
    .populate({
      path: 'jobId',
      populate: { path: 'recruiterId', select: 'fullName profile.companyName' },
    })
    .sort({ savedAt: -1 });

  return saved.filter((item) => item.jobId !== null);
};

const removeSavedJob = async (applicantId, jobId) => {
  const deleted = await SavedJob.findOneAndDelete({ applicantId, jobId });
  if (!deleted) {
    throw new AppError('Saved job record not found.', 404);
  }
  return { jobId };
};

module.exports = {
  saveJob,
  getSavedJobs,
  removeSavedJob,
};
