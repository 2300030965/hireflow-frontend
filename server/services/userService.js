const User = require('../models/User');
const Application = require('../models/Application');
const AppError = require('../utils/AppError');

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User profile not found.', 404);
  }
  return user;
};

const updateProfile = async (userId, updates) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found.', 404);
  }

  if (updates.fullName !== undefined) user.fullName = updates.fullName;
  if (updates.phone !== undefined) user.phone = updates.phone;

  if (updates.profile && typeof updates.profile === 'object') {
    const allowedProfileFields = [
      'headline',
      'bio',
      'location',
      'skills',
      'experienceYears',
      'education',
      'portfolioUrl',
      'linkedinUrl',
      'githubUrl',
      'resumeUrl',
      'companyName',
      'companyWebsite',
      'companyDescription',
      'designation',
    ];
    for (const field of allowedProfileFields) {
      if (updates.profile[field] !== undefined) {
        user.profile[field] = updates.profile[field];
      }
    }
  }

  await user.save();
  return user;
};

const getAuthorizedUserDetails = async (targetUserId, requestingUser) => {
  if (requestingUser.role === 'admin' || requestingUser._id.toString() === targetUserId) {
    const user = await User.findById(targetUserId);
    if (!user) throw new AppError('User not found.', 404);
    return user;
  }

  if (requestingUser.role === 'recruiter') {
    // Recruiter can view candidate profile only if candidate applied to one of their jobs
    const hasApplied = await Application.exists({
      applicantId: targetUserId,
      recruiterId: requestingUser._id,
    });
    if (!hasApplied) {
      throw new AppError('You are not authorized to view this user profile.', 403);
    }
    const candidate = await User.findById(targetUserId);
    if (!candidate) throw new AppError('User not found.', 404);
    return candidate;
  }

  throw new AppError('You are not authorized to view this user profile.', 403);
};

module.exports = {
  getProfile,
  updateProfile,
  getAuthorizedUserDetails,
};
