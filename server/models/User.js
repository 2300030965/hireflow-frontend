const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    headline: { type: String, trim: true, maxlength: 160, default: '' },
    bio: { type: String, trim: true, maxlength: 2000, default: '' },
    location: { type: String, trim: true, maxlength: 120, default: '' },
    skills: {
      type: [String],
      default: [],
      set: (vals) =>
        Array.isArray(vals)
          ? [...new Set(vals.map((s) => String(s).trim()).filter(Boolean))]
          : [],
    },
    experienceYears: { type: Number, min: 0, max: 60, default: 0 },
    education: { type: String, trim: true, maxlength: 300, default: '' },
    portfolioUrl: { type: String, trim: true, maxlength: 500, default: '' },
    linkedinUrl: { type: String, trim: true, maxlength: 500, default: '' },
    githubUrl: { type: String, trim: true, maxlength: 500, default: '' },
    resumeUrl: { type: String, trim: true, maxlength: 500, default: '' },
    // Recruiter-specific profile fields
    companyName: { type: String, trim: true, maxlength: 150, default: '' },
    companyWebsite: { type: String, trim: true, maxlength: 500, default: '' },
    companyDescription: { type: String, trim: true, maxlength: 2000, default: '' },
    designation: { type: String, trim: true, maxlength: 120, default: '' },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
      select: false,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [30, 'Phone number cannot exceed 30 characters'],
      default: '',
    },
    role: {
      type: String,
      enum: {
        values: ['applicant', 'recruiter', 'admin'],
        message: 'Role must be applicant, recruiter, or admin',
      },
      default: 'applicant',
      index: true,
    },
    profile: {
      type: profileSchema,
      default: () => ({}),
    },
    accountStatus: {
      type: String,
      enum: {
        values: ['active', 'inactive', 'suspended'],
        message: 'Account status must be active, inactive, or suspended',
      },
      default: 'active',
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
  }
);

userSchema.index({ fullName: 'text', 'profile.skills': 'text', 'profile.companyName': 'text' });

module.exports = mongoose.model('User', userSchema);
