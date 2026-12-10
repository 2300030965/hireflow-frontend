const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
  {
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: [true, 'Application ID is required'],
      index: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: [true, 'Job ID is required'],
    },
    applicantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Applicant ID is required'],
      index: true,
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Recruiter ID is required'],
      index: true,
    },
    interviewDate: {
      type: Date,
      required: [true, 'Interview date is required'],
      index: true,
    },
    interviewTime: {
      type: String,
      required: [true, 'Interview time is required'],
      trim: true,
      maxlength: [40, 'Interview time cannot exceed 40 characters'],
    },
    interviewMode: {
      type: String,
      enum: {
        values: ['video', 'phone', 'in-person'],
        message: 'Interview mode must be video, phone, or in-person',
      },
      required: [true, 'Interview mode is required'],
    },
    meetingDetails: {
      type: String,
      required: [true, 'Meeting link, phone, or location details are required'],
      trim: true,
      maxlength: [500, 'Meeting details cannot exceed 500 characters'],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled', 'rescheduled'],
      default: 'scheduled',
      index: true,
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

module.exports = mongoose.model('Interview', interviewSchema);
