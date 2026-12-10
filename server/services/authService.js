const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const PasswordResetToken = require('../models/PasswordResetToken');
const config = require('../config/env');
const AppError = require('../utils/AppError');

const generateJwt = (user) => {
  if (!config.jwtSecret) {
    throw new AppError('JWT_SECRET is not configured on the server.', 500);
  }
  return jwt.sign({ id: user._id, role: user.role }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
};

const registerUser = async ({ fullName, email, password, phone, role, companyName }) => {
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  // Strictly enforce allowed public roles; never trust arbitrary roles like admin
  const assignedRole = role === 'recruiter' ? 'recruiter' : 'applicant';

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(password, salt);

  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    passwordHash,
    phone: phone || '',
    role: assignedRole,
    profile: assignedRole === 'recruiter' && companyName ? { companyName } : {},
  });

  const token = generateJwt(user);
  return { user: user.toJSON(), token };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  if (!user) {
    throw new AppError('Invalid email or password.', 401);
  }

  if (user.accountStatus !== 'active') {
    throw new AppError('Your account is currently inactive or suspended. Contact support.', 403);
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401);
  }

  const token = generateJwt(user);
  return { user: user.toJSON(), token };
};

const getCurrentUser = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found.', 404);
  }
  return user;
};

const createPasswordReset = async (email) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  // Always return a generic message to avoid user enumeration; if user exists, create token
  if (!user) {
    return {
      message: 'If an account exists with that email, password reset instructions have been generated.',
      resetToken: null,
    };
  }

  // Invalidate previous unused tokens for this user
  await PasswordResetToken.updateMany({ userId: user._id, used: false }, { used: true });

  const rawToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

  await PasswordResetToken.create({
    userId: user._id,
    hashedToken,
    expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
  });

  return {
    message: 'If an account exists with that email, password reset instructions have been generated.',
    // Returned in development/test only so developers can verify reset flow without an external SMTP server
    resetToken: config.nodeEnv !== 'production' ? rawToken : undefined,
  };
};

const resetPassword = async ({ token, password }) => {
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const tokenDoc = await PasswordResetToken.findOne({
    hashedToken,
    used: false,
    expiresAt: { $gt: new Date() },
  });

  if (!tokenDoc) {
    throw new AppError('Password reset token is invalid or has expired.', 400);
  }

  const user = await User.findById(tokenDoc.userId).select('+passwordHash');
  if (!user) {
    throw new AppError('Associated user account no longer exists.', 404);
  }

  const salt = await bcrypt.genSalt(12);
  user.passwordHash = await bcrypt.hash(password, salt);
  await user.save();

  tokenDoc.used = true;
  await tokenDoc.save();

  return { message: 'Password has been reset successfully. You may now log in.' };
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  createPasswordReset,
  resetPassword,
};
