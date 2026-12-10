const FollowUp = require('../models/FollowUp');
const Application = require('../models/Application');
const AppError = require('../utils/AppError');

const createFollowUp = async (recruiter, payload) => {
  const { applicationId, title, description, dueDate, reminderStatus } = payload;

  const application = await Application.findById(applicationId);
  if (!application) {
    throw new AppError('Application not found.', 404);
  }

  if (recruiter.role !== 'admin' && application.recruiterId.toString() !== recruiter._id.toString()) {
    throw new AppError('You are not authorized to create a follow-up for this application.', 403);
  }

  const followUp = await FollowUp.create({
    recruiterId: application.recruiterId,
    applicantId: application.applicantId,
    applicationId: application._id,
    title,
    description: description || '',
    dueDate,
    reminderStatus: reminderStatus || 'pending',
    completionStatus: 'pending',
  });

  return followUp.populate([
    { path: 'applicantId', select: 'fullName email phone' },
    { path: 'applicationId', select: 'status jobId', populate: { path: 'jobId', select: 'title company' } },
  ]);
};

const getFollowUps = async (user, query) => {
  const filter = {};
  if (user.role === 'recruiter') {
    filter.recruiterId = user._id;
  } else if (user.role !== 'admin') {
    throw new AppError('You are not authorized to view follow-up tasks.', 403);
  }

  if (query.applicationId) {
    filter.applicationId = query.applicationId;
  }

  const now = new Date();
  if (query.status === 'completed') {
    filter.completionStatus = 'completed';
  } else if (query.status === 'pending') {
    filter.completionStatus = 'pending';
  } else if (query.status === 'overdue') {
    filter.completionStatus = 'pending';
    filter.dueDate = { $lt: now };
  }

  const followUps = await FollowUp.find(filter)
    .populate('applicantId', 'fullName email phone')
    .populate({
      path: 'applicationId',
      select: 'status jobId',
      populate: { path: 'jobId', select: 'title company' },
    })
    .sort({ completionStatus: 1, dueDate: 1 });

  return followUps;
};

const updateFollowUp = async (followUpId, requestingUser, updates) => {
  const followUp = await FollowUp.findById(followUpId);
  if (!followUp) {
    throw new AppError('Follow-up task not found.', 404);
  }

  if (
    requestingUser.role !== 'admin' &&
    followUp.recruiterId.toString() !== requestingUser._id.toString()
  ) {
    throw new AppError('You are not authorized to update this follow-up task.', 403);
  }

  const allowedFields = ['title', 'description', 'dueDate', 'reminderStatus', 'completionStatus'];
  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      followUp[field] = updates[field];
    }
  }

  if (updates.completionStatus === 'completed') {
    followUp.completedAt = new Date();
    followUp.reminderStatus = 'sent';
  } else if (updates.completionStatus === 'pending') {
    followUp.completedAt = null;
  }

  await followUp.save();
  return followUp.populate([
    { path: 'applicantId', select: 'fullName email phone' },
    { path: 'applicationId', select: 'status jobId', populate: { path: 'jobId', select: 'title company' } },
  ]);
};

const deleteFollowUp = async (followUpId, requestingUser) => {
  const followUp = await FollowUp.findById(followUpId);
  if (!followUp) {
    throw new AppError('Follow-up task not found.', 404);
  }

  if (
    requestingUser.role !== 'admin' &&
    followUp.recruiterId.toString() !== requestingUser._id.toString()
  ) {
    throw new AppError('You are not authorized to delete this follow-up task.', 403);
  }

  await followUp.deleteOne();
  return { deletedId: followUpId };
};

module.exports = {
  createFollowUp,
  getFollowUps,
  updateFollowUp,
  deleteFollowUp,
};
