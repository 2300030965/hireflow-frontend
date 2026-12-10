const bcrypt = require('bcryptjs');
const config = require('../config/env');
const { connectDB, disconnectDB } = require('../config/db');
const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Interview = require('../models/Interview');
const FollowUp = require('../models/FollowUp');
const Notification = require('../models/Notification');

const seedDatabase = async () => {
  try {
    await connectDB(config.mongodbUri);
    console.log('Connected to MongoDB for seeding...');

    const passwordHash = await bcrypt.hash('HireFlow@123', 12);

    const [admin, recruiter, applicant] = await Promise.all([
      User.findOneAndUpdate(
        { email: 'admin@hireflow.dev' },
        {
          fullName: 'HireFlow Administrator',
          email: 'admin@hireflow.dev',
          passwordHash,
          phone: '+1-555-0100',
          role: 'admin',
          accountStatus: 'active',
          profile: {
            headline: 'Platform Operations Administrator',
            location: 'San Francisco, CA',
          },
        },
        { upsert: true, new: true }
      ),
      User.findOneAndUpdate(
        { email: 'recruiter@hireflow.dev' },
        {
          fullName: 'Maya Lin',
          email: 'recruiter@hireflow.dev',
          passwordHash,
          phone: '+1-555-0142',
          role: 'recruiter',
          accountStatus: 'active',
          profile: {
            headline: 'Senior Technical Recruiter',
            location: 'Austin, TX',
            companyName: 'CloudScale Labs',
            companyWebsite: 'https://cloudscalelabs.example.com',
            companyDescription: 'Building developer tooling and scalable cloud infrastructure.',
            designation: 'Lead Talent Partner',
          },
        },
        { upsert: true, new: true }
      ),
      User.findOneAndUpdate(
        { email: 'applicant@hireflow.dev' },
        {
          fullName: 'Alex Rivera',
          email: 'applicant@hireflow.dev',
          passwordHash,
          phone: '+1-555-0198',
          role: 'applicant',
          accountStatus: 'active',
          profile: {
            headline: 'Full-Stack MERN & Cloud Engineering Intern',
            bio: 'Computer Science senior passionate about React, Node.js, and distributed systems.',
            location: 'Seattle, WA',
            skills: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'TypeScript'],
            experienceYears: 1,
            education: 'B.S. Computer Science, University of Washington',
            portfolioUrl: 'https://alexrivera.dev',
            githubUrl: 'https://github.com/alexrivera',
            resumeUrl: 'https://drive.google.com/example-resume',
          },
        },
        { upsert: true, new: true }
      ),
    ]);

    const existingJobs = await Job.countDocuments({ recruiterId: recruiter._id });
    if (existingJobs === 0) {
      const nextMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      const jobs = await Job.insertMany([
        {
          title: 'Full-Stack Software Engineer Intern',
          company: 'CloudScale Labs',
          description:
            'Join our core product engineering team to build high-throughput REST APIs in Node.js/Express and interactive dashboards in React + Tailwind CSS.',
          requirements: [
            'Strong foundation in JavaScript (ES6+), React, and Node.js',
            'Familiarity with MongoDB or relational databases',
            'Understanding of REST APIs and Git workflows',
          ],
          skills: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
          location: 'Austin, TX (Hybrid)',
          workMode: 'hybrid',
          jobType: 'internship',
          salaryOrStipend: '$35/hr',
          experience: '0-1 years',
          applicationDeadline: nextMonth,
          recruiterId: recruiter._id,
          status: 'open',
        },
        {
          title: 'Frontend React Developer',
          company: 'CloudScale Labs',
          description:
            'Design and ship accessible, responsive UI components and workflows for our recruitment analytics suite.',
          requirements: [
            '1+ years building production React applications',
            'Proficiency with Tailwind CSS and modern state management',
            'Experience writing unit and integration tests',
          ],
          skills: ['React', 'Vite', 'Tailwind CSS', 'Axios', 'Vitest'],
          location: 'Remote',
          workMode: 'remote',
          jobType: 'full-time',
          salaryOrStipend: '$95,000 - $115,000 / yr',
          experience: '1-3 years',
          applicationDeadline: nextMonth,
          recruiterId: recruiter._id,
          status: 'open',
        },
        {
          title: 'Backend Node.js & MongoDB Engineer',
          company: 'CloudScale Labs',
          description:
            'Architect scalable microservices, authentication pipelines, and aggregation queries powering thousands of daily candidates.',
          requirements: [
            'Experience with Express.js, Mongoose, and JWT authentication',
            'Knowledge of API security best practices and indexing',
          ],
          skills: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
          location: 'San Francisco, CA',
          workMode: 'onsite',
          jobType: 'full-time',
          salaryOrStipend: '$120,000 - $145,000 / yr',
          experience: '2-4 years',
          applicationDeadline: nextMonth,
          recruiterId: recruiter._id,
          status: 'open',
        },
      ]);

      const appDoc = await Application.create({
        applicantId: applicant._id,
        jobId: jobs[0]._id,
        recruiterId: recruiter._id,
        resumeInfo: {
          resumeUrl: 'https://drive.google.com/example-resume',
          resumeName: 'Alex_Rivera_Resume_2026.pdf',
          portfolioUrl: 'https://alexrivera.dev',
        },
        coverLetter: 'Excited to contribute to CloudScale Labs with my MERN stack experience.',
        status: 'Interview Scheduled',
        statusHistory: [
          { status: 'Submitted', changedBy: applicant._id, note: 'Initial application' },
          { status: 'Interview Scheduled', changedBy: recruiter._id, note: 'Technical screening scheduled' },
        ],
      });

      await Job.findByIdAndUpdate(jobs[0]._id, { applicantsCount: 1 });

      await Interview.create({
        applicationId: appDoc._id,
        jobId: jobs[0]._id,
        applicantId: applicant._id,
        recruiterId: recruiter._id,
        interviewDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        interviewTime: '11:00 AM EST',
        interviewMode: 'video',
        meetingDetails: 'https://meet.example.com/hireflow-tech-screen',
        notes: '30-minute technical discussion covering React and Express.',
        status: 'scheduled',
      });

      await FollowUp.create({
        recruiterId: recruiter._id,
        applicantId: applicant._id,
        applicationId: appDoc._id,
        title: 'Send coding challenge feedback',
        description: 'Review system design notes after technical screen.',
        dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        completionStatus: 'pending',
      });

      await Notification.create({
        recipientId: applicant._id,
        senderId: recruiter._id,
        title: 'Welcome to HireFlow!',
        message: 'Your interview for Full-Stack Software Engineer Intern is scheduled.',
        type: 'interview',
      });
    }

    const additionalJobPositions = [
      {
        title: 'QA Automation Engineer',
        company: 'Northstar Software',
        description:
          'Help improve product quality by designing automated checks for customer-facing web applications and backend services.',
        requirements: [
          'Experience with JavaScript or TypeScript testing tools',
          'Understanding of API testing and quality workflows',
          'Strong attention to detail and clear communication',
        ],
        skills: ['Playwright', 'JavaScript', 'API Testing', 'Git'],
        location: 'Remote',
        workMode: 'remote',
        jobType: 'full-time',
        salaryOrStipend: '$85,000 - $105,000 / yr',
        experience: '1-3 years',
      },
      {
        title: 'Product Design Intern',
        company: 'BrightPath Studio',
        description:
          'Work with designers and engineers to research user needs and create clear, accessible product experiences.',
        requirements: [
          'Portfolio showing interface or interaction design work',
          'Familiarity with Figma or a similar design tool',
          'Interest in usability and accessible design',
        ],
        skills: ['Figma', 'UI Design', 'Prototyping', 'Accessibility'],
        location: 'Austin, TX',
        workMode: 'hybrid',
        jobType: 'internship',
        salaryOrStipend: '$28/hr',
        experience: '0-1 years',
      },
      {
        title: 'Data Analyst',
        company: 'Greenline Analytics',
        description:
          'Turn operational data into useful reports and explain trends that help teams make informed decisions.',
        requirements: [
          'Comfortable querying and cleaning structured data',
          'Experience building reports or dashboards',
          'Able to communicate findings to non-technical partners',
        ],
        skills: ['SQL', 'Excel', 'Power BI', 'Data Visualization'],
        location: 'Chicago, IL',
        workMode: 'hybrid',
        jobType: 'full-time',
        salaryOrStipend: '$78,000 - $96,000 / yr',
        experience: '1-3 years',
      },
      {
        title: 'Customer Success Associate',
        company: 'CloudScale Labs',
        description:
          'Help customers get value from our software through onboarding, responsive support, and thoughtful follow-up.',
        requirements: [
          'Clear written and verbal communication',
          'Experience supporting customers or clients',
          'Organized approach to follow-up and issue tracking',
        ],
        skills: ['Customer Support', 'Communication', 'CRM', 'Problem Solving'],
        location: 'Austin, TX',
        workMode: 'onsite',
        jobType: 'part-time',
        salaryOrStipend: '$26/hr',
        experience: '0-2 years',
      },
      {
        title: 'Digital Marketing Coordinator',
        company: 'Maple & Main',
        description:
          'Coordinate campaign schedules, prepare digital content, and report on engagement across marketing channels.',
        requirements: [
          'Experience creating or coordinating digital content',
          'Basic understanding of campaign analytics',
          'Strong writing and organizational skills',
        ],
        skills: ['Content Marketing', 'Analytics', 'SEO', 'Copywriting'],
        location: 'Remote',
        workMode: 'remote',
        jobType: 'contract',
        salaryOrStipend: '$35 - $45 / hr',
        experience: '1-3 years',
      },
      {
        title: 'Junior DevOps Engineer',
        company: 'Redwood Systems',
        description:
          'Support reliable application delivery by improving build pipelines, cloud environments, and service monitoring.',
        requirements: [
          'Familiarity with Linux and command-line tools',
          'Understanding of CI/CD concepts',
          'Curiosity about cloud infrastructure and automation',
        ],
        skills: ['Linux', 'Docker', 'CI/CD', 'AWS'],
        location: 'Seattle, WA',
        workMode: 'hybrid',
        jobType: 'full-time',
        salaryOrStipend: '$90,000 - $112,000 / yr',
        experience: '0-2 years',
      },
    ];
    const applicationDeadline = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000);
    const jobSeedResults = await Promise.all(
      additionalJobPositions.map((job) =>
        Job.updateOne(
          { title: job.title, recruiterId: recruiter._id },
          {
            $setOnInsert: {
              ...job,
              applicationDeadline,
              recruiterId: recruiter._id,
              status: 'open',
            },
          },
          { upsert: true }
        )
      )
    );
    const addedPositions = jobSeedResults.filter((result) => result.upsertedCount > 0).length;

    console.log('Seed completed successfully!');
    console.log(`Added ${addedPositions} new sample job positions.`);
    console.log('Demo credentials (password for all: HireFlow@123):');
    console.log(`  Admin:     ${admin.email}`);
    console.log(`  Recruiter: ${recruiter.email}`);
    console.log(`  Applicant: ${applicant.email}`);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
};

seedDatabase();
