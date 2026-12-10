const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      minlength: [3, 'Job title must be at least 3 characters'],
      maxlength: [150, 'Job title cannot exceed 150 characters'],
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [150, 'Company name cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
      trim: true,
      minlength: [20, 'Description must be at least 20 characters'],
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    requirements: {
      type: [String],
      default: [],
      set: (vals) =>
        Array.isArray(vals)
          ? vals.map((r) => String(r).trim()).filter(Boolean)
          : [],
    },
    skills: {
      type: [String],
      default: [],
      index: true,
      set: (vals) =>
        Array.isArray(vals)
          ? [...new Set(vals.map((s) => String(s).trim()).filter(Boolean))]
          : [],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      index: true,
    },
    workMode: {
      type: String,
      enum: ['onsite', 'remote', 'hybrid'],
      default: 'onsite',
      index: true,
    },
    jobType: {
      type: String,
      enum: {
        values: ['full-time', 'part-time', 'internship', 'contract'],
        message: 'Invalid job type',
      },
      required: [true, 'Job type is required'],
      index: true,
    },
    salaryOrStipend: {
      type: String,
      required: [true, 'Salary or stipend is required'],
      trim: true,
      maxlength: [100, 'Salary or stipend cannot exceed 100 characters'],
    },
    experience: {
      type: String,
      required: [true, 'Experience level is required'],
      trim: true,
      maxlength: [100, 'Experience cannot exceed 100 characters'],
    },
    applicationDeadline: {
      type: Date,
      required: [true, 'Application deadline is required'],
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Recruiter ID is required'],
      index: true,
    },
    status: {
      type: String,
      enum: ['open', 'closed', 'draft'],
      default: 'open',
      index: true,
    },
    applicantsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

jobSchema.index({ title: 'text', company: 'text', description: 'text', skills: 'text', location: 'text' });
jobSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Job', jobSchema);
