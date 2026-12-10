const request = require('supertest');
const bcrypt = require('bcryptjs');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { connectDB, disconnectDB } = require('../config/db');
const app = require('../app');
const User = require('../models/User');

let mongoServer;
let applicantToken;
let recruiterToken;
let otherRecruiterToken;
let adminToken;
let applicantId;
let createdJobId;
let createdApplicationId;
let createdInterviewId;
let createdFollowUpId;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  mongoServer = await MongoMemoryServer.create();
  await connectDB(mongoServer.getUri());

  // Seed one admin user directly in DB (public registration never allows admin)
  const adminHash = await bcrypt.hash('AdminPass@123', 10);
  await User.create({
    fullName: 'System Admin',
    email: 'admin@hireflow.test',
    passwordHash: adminHash,
    role: 'admin',
    accountStatus: 'active',
  });
});

afterAll(async () => {
  await disconnectDB();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('HireFlow Three-Tier API Integration Tests', () => {
  it('registers applicant and recruiter, rejects duplicate email and public admin signup', async () => {
    // Reject public admin role
    const adminAttempt = await request(app).post('/api/auth/register').send({
      fullName: 'Fake Admin',
      email: 'fakeadmin@hireflow.test',
      password: 'Password123',
      role: 'admin',
    });
    expect(adminAttempt.status).toBe(400);

    // Register applicant
    const appRes = await request(app).post('/api/auth/register').send({
      fullName: 'Alice Applicant',
      email: 'alice@hireflow.test',
      password: 'Password123',
      phone: '555-0101',
      role: 'applicant',
    });
    expect(appRes.status).toBe(201);
    expect(appRes.body.data.token).toBeTruthy();
    expect(appRes.body.data.user.passwordHash).toBeUndefined();
    applicantToken = appRes.body.data.token;
    applicantId = appRes.body.data.user._id;

    // Duplicate email rejected
    const dupRes = await request(app).post('/api/auth/register').send({
      fullName: 'Alice Duplicate',
      email: 'alice@hireflow.test',
      password: 'Password123',
    });
    expect(dupRes.status).toBe(409);

    // Register primary recruiter
    const recRes = await request(app).post('/api/auth/register').send({
      fullName: 'Bob Recruiter',
      email: 'bob@hireflow.test',
      password: 'Password123',
      role: 'recruiter',
      companyName: 'TechNova',
    });
    expect(recRes.status).toBe(201);
    recruiterToken = recRes.body.data.token;

    // Register second recruiter for ownership checks
    const otherRec = await request(app).post('/api/auth/register').send({
      fullName: 'Carol Recruiter',
      email: 'carol@hireflow.test',
      password: 'Password123',
      role: 'recruiter',
    });
    otherRecruiterToken = otherRec.body.data.token;
  });

  it('authenticates valid credentials and rejects invalid credentials', async () => {
    const badLogin = await request(app).post('/api/auth/login').send({
      email: 'alice@hireflow.test',
      password: 'WrongPassword1',
    });
    expect(badLogin.status).toBe(401);

    const adminLogin = await request(app).post('/api/auth/login').send({
      email: 'admin@hireflow.test',
      password: 'AdminPass@123',
    });
    expect(adminLogin.status).toBe(200);
    adminToken = adminLogin.body.data.token;

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${applicantToken}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.data.user.email).toBe('alice@hireflow.test');
  });

  it('enforces auth & RBAC on protected routes', async () => {
    const unauth = await request(app).get('/api/applications/my');
    expect(unauth.status).toBe(401);

    const applicantCreatingJob = await request(app)
      .post('/api/jobs')
      .set('Authorization', `Bearer ${applicantToken}`)
      .send({
        title: 'Unauthorized Job',
        company: 'HackCorp',
        description: 'Should not be permitted by role middleware.',
        location: 'Remote',
        jobType: 'full-time',
        salaryOrStipend: '$100k',
        experience: '1 yr',
        applicationDeadline: '2030-01-01',
      });
    expect(applicantCreatingJob.status).toBe(403);

    const recruiterAccessingAdmin = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${recruiterToken}`);
    expect(recruiterAccessingAdmin.status).toBe(403);
  });

  it('supports recruiter job CRUD, ownership enforcement, and public job search', async () => {
    const createRes = await request(app)
      .post('/api/jobs')
      .set('Authorization', `Bearer ${recruiterToken}`)
      .send({
        title: 'MERN Stack Developer Intern',
        company: 'TechNova',
        description: 'Build production features using React, Node.js, Express, and MongoDB Atlas.',
        requirements: ['JavaScript ES6+', 'React basics'],
        skills: ['React', 'Node.js', 'MongoDB'],
        location: 'Remote',
        workMode: 'remote',
        jobType: 'internship',
        salaryOrStipend: '$30/hr',
        experience: '0-1 years',
        applicationDeadline: '2030-12-31',
      });
    expect(createRes.status).toBe(201);
    createdJobId = createRes.body.data.job._id;

    // Another recruiter cannot edit this job
    const forbiddenEdit = await request(app)
      .put(`/api/jobs/${createdJobId}`)
      .set('Authorization', `Bearer ${otherRecruiterToken}`)
      .send({ title: 'Hijacked Title' });
    expect(forbiddenEdit.status).toBe(403);

    // Owner updates job
    const updateRes = await request(app)
      .put(`/api/jobs/${createdJobId}`)
      .set('Authorization', `Bearer ${recruiterToken}`)
      .send({ salaryOrStipend: '$35/hr' });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.job.salaryOrStipend).toBe('$35/hr');

    // Public search & filter
    const searchRes = await request(app).get('/api/jobs?search=MERN&jobType=internship');
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.jobs.length).toBe(1);
    expect(searchRes.body.data.jobs[0]._id).toBe(createdJobId);
  });

  it('handles job applications, prevents duplicates, and updates status', async () => {
    // Save job
    const saveRes = await request(app)
      .post(`/api/saved-jobs/${createdJobId}`)
      .set('Authorization', `Bearer ${applicantToken}`);
    expect(saveRes.status).toBe(201);

    const listSaved = await request(app)
      .get('/api/saved-jobs')
      .set('Authorization', `Bearer ${applicantToken}`);
    expect(listSaved.status).toBe(200);
    expect(listSaved.body.data.savedJobs.length).toBe(1);

    // Submit application
    const applyRes = await request(app)
      .post('/api/applications')
      .set('Authorization', `Bearer ${applicantToken}`)
      .send({
        jobId: createdJobId,
        resumeInfo: {
          resumeUrl: 'https://example.com/alice-resume.pdf',
          resumeName: 'Alice_Resume.pdf',
        },
        coverLetter: 'Excited to apply for the MERN internship.',
      });
    expect(applyRes.status).toBe(201);
    createdApplicationId = applyRes.body.data.application._id;

    // Duplicate application prevented
    const dupApply = await request(app)
      .post('/api/applications')
      .set('Authorization', `Bearer ${applicantToken}`)
      .send({
        jobId: createdJobId,
        resumeInfo: { resumeUrl: 'https://example.com/alice-resume.pdf' },
      });
    expect(dupApply.status).toBe(409);

    // Applicant edits permitted info while Submitted
    const editApp = await request(app)
      .put(`/api/applications/${createdApplicationId}`)
      .set('Authorization', `Bearer ${applicantToken}`)
      .send({ coverLetter: 'Updated cover letter with portfolio link.' });
    expect(editApp.status).toBe(200);

    // Recruiter updates application status
    const statusRes = await request(app)
      .patch(`/api/applications/${createdApplicationId}/status`)
      .set('Authorization', `Bearer ${recruiterToken}`)
      .send({ status: 'Shortlisted', recruiterNotes: 'Strong MERN portfolio' });
    expect(statusRes.status).toBe(200);
    expect(statusRes.body.data.application.status).toBe('Shortlisted');
  });

  it('schedules interviews, manages follow-ups, and delivers notifications', async () => {
    // Schedule interview
    const intRes = await request(app)
      .post('/api/interviews')
      .set('Authorization', `Bearer ${recruiterToken}`)
      .send({
        applicationId: createdApplicationId,
        interviewDate: '2030-05-15',
        interviewTime: '2:00 PM',
        interviewMode: 'video',
        meetingDetails: 'https://meet.example.com/mern-round-1',
      });
    expect(intRes.status).toBe(201);
    createdInterviewId = intRes.body.data.interview._id;

    // Applicant views notifications and marks read
    const notifRes = await request(app)
      .get('/api/notifications')
      .set('Authorization', `Bearer ${applicantToken}`);
    expect(notifRes.status).toBe(200);
    expect(notifRes.body.data.notifications.length).toBeGreaterThanOrEqual(2);
    const firstNotifId = notifRes.body.data.notifications[0]._id;

    const markReadRes = await request(app)
      .patch(`/api/notifications/${firstNotifId}/read`)
      .set('Authorization', `Bearer ${applicantToken}`);
    expect(markReadRes.status).toBe(200);
    expect(markReadRes.body.data.notification.isRead).toBe(true);

    // Create & complete follow-up task
    const fuRes = await request(app)
      .post('/api/followups')
      .set('Authorization', `Bearer ${recruiterToken}`)
      .send({
        applicationId: createdApplicationId,
        title: 'Send technical feedback',
        dueDate: '2030-05-16',
      });
    expect(fuRes.status).toBe(201);
    createdFollowUpId = fuRes.body.data.followUp._id;

    const completeFu = await request(app)
      .put(`/api/followups/${createdFollowUpId}`)
      .set('Authorization', `Bearer ${recruiterToken}`)
      .send({ completionStatus: 'completed' });
    expect(completeFu.status).toBe(200);
    expect(completeFu.body.data.followUp.completionStatus).toBe('completed');

    // Delete follow-up & cancel interview
    const delFu = await request(app)
      .delete(`/api/followups/${createdFollowUpId}`)
      .set('Authorization', `Bearer ${recruiterToken}`);
    expect(delFu.status).toBe(200);

    const cancelInt = await request(app)
      .delete(`/api/interviews/${createdInterviewId}`)
      .set('Authorization', `Bearer ${recruiterToken}`);
    expect(cancelInt.status).toBe(200);
    expect(cancelInt.body.data.interview.status).toBe('cancelled');
  });

  it('executes admin operations, logs actions, enforces inactive account block, and tests password reset', async () => {
    const dashRes = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(dashRes.status).toBe(200);
    expect(dashRes.body.data.stats.totalUsers).toBeGreaterThanOrEqual(4);
    expect(dashRes.body.data.stats.totalJobs).toBe(1);
    expect(dashRes.body.data.stats.totalApplications).toBe(1);

    // Deactivate applicant account
    const deactivateRes = await request(app)
      .patch(`/api/admin/users/${applicantId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ accountStatus: 'inactive' });
    expect(deactivateRes.status).toBe(200);

    // Inactive user cannot log in
    const blockedLogin = await request(app).post('/api/auth/login').send({
      email: 'alice@hireflow.test',
      password: 'Password123',
    });
    expect(blockedLogin.status).toBe(403);

    // Reactivate user
    await request(app)
      .patch(`/api/admin/users/${applicantId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ accountStatus: 'active' });

    // Verify AdminLog recorded both actions
    const logsRes = await request(app)
      .get('/api/admin/logs')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(logsRes.status).toBe(200);
    expect(logsRes.body.data.logs.length).toBeGreaterThanOrEqual(2);

    // Password reset single-use token flow
    const forgotRes = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: 'alice@hireflow.test' });
    expect(forgotRes.status).toBe(200);
    const resetToken = forgotRes.body.data.resetToken;
    expect(resetToken).toBeTruthy();

    const resetRes = await request(app)
      .post('/api/auth/reset-password')
      .send({ token: resetToken, password: 'NewPassword123' });
    expect(resetRes.status).toBe(200);

    // Reusing same token fails
    const reuseRes = await request(app)
      .post('/api/auth/reset-password')
      .send({ token: resetToken, password: 'AnotherPass123' });
    expect(reuseRes.status).toBe(400);

    // Login with new password succeeds
    const newLogin = await request(app).post('/api/auth/login').send({
      email: 'alice@hireflow.test',
      password: 'NewPassword123',
    });
    expect(newLogin.status).toBe(200);
  });

  it('allows applicant to withdraw application and recruiter to delete job', async () => {
    const withdrawRes = await request(app)
      .delete(`/api/applications/${createdApplicationId}`)
      .set('Authorization', `Bearer ${applicantToken}`);
    expect(withdrawRes.status).toBe(200);
    expect(withdrawRes.body.data.application.status).toBe('Withdrawn');

    const delJobRes = await request(app)
      .delete(`/api/jobs/${createdJobId}`)
      .set('Authorization', `Bearer ${recruiterToken}`);
    expect(delJobRes.status).toBe(200);
  });
});
