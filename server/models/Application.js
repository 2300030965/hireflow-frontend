const mongoose = require('mongoose');

const APPLICATION_STATUSES = [
  'Submitted',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Rejected',
  'Withdrawn',
];

const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      required: true,
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    note: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const applicationSchema = new mongoose.Schema(
  {
    applicantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Applicant ID is required'],
      index: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: [true, 'Job ID is required'],
      index: true,
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Recruiter ID is required'],
      index: true,
    },
    resumeInfo: {
      resumeUrl: {
        type: String,
        required: [true, 'Resume URL or link is required'],
        trim: true,
        maxlength: [500, 'Resume URL cannot exceed 500 characters'],
      },
      resumeName: {
        type: String,
        trim: true,
        maxlength: [150, 'Resume name cannot exceed 150 characters'],
        default: 'Resume',
      },
      portfolioUrl: {
        type: String,
        trim: true,
        maxlength: [500, 'Portfolio URL cannot exceed 500 characters'],
        default: '',
      },
    },
    coverLetter: {
      type: String,
      trim: true,
      maxlength: [3000, 'Cover letter cannot exceed 3000 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: {
        values: APPLICATION_STATUSES,
        message: 'Invalid application status',
      },
      default: 'Submitted',
      index: true,
    },
    recruiterNotes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Recruiter notes cannot exceed 2000 characters'],
      default: '',
    },
    statusHistory: {
      type: [statusHistorySchema],
      default: [],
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

// Prevent duplicate applications for the same job by the same applicant
applicationSchema.index({ applicantId: 1, jobId: 1 }, { unique: true });
applicationSchema.index({ createdAt: -1 });

applicationSchema.statics.STATUSES = APPLICATION_STATUSES;

module.exports = mongoose.model('Application', applicationSchema);
