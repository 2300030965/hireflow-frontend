# HireFlow Database Design (MongoDB + Mongoose)

HireFlow stores application data across 9 Mongoose collections in MongoDB Atlas.

## Entity-Relationship Overview

```mermaid
erDiagram
  USER ||--o{ JOB : "posts (recruiterId)"
  USER ||--o{ APPLICATION : "submits (applicantId)"
  JOB ||--o{ APPLICATION : "receives (jobId)"
  USER ||--o{ SAVED_JOB : "bookmarks (applicantId)"
  JOB ||--o{ SAVED_JOB : "saved in (jobId)"
  APPLICATION ||--o{ INTERVIEW : "schedules (applicationId)"
  APPLICATION ||--o{ FOLLOW_UP : "tracks (applicationId)"
  USER ||--o{ NOTIFICATION : "receives (recipientId)"
  USER ||--o{ ADMIN_LOG : "performs (adminId)"
  USER ||--o{ PASSWORD_RESET_TOKEN : "owns (userId)"
```

## Collections & Key Constraints

1. **Users (`users`)**
   - Fields: `fullName`, `email` (unique), `passwordHash` (`select: false`), `phone`, `role` (`applicant | recruiter | admin`), `profile` (nested subdocument for applicant skills/links and recruiter company details), `accountStatus` (`active | inactive | suspended`), `createdAt`, `updatedAt`.
   - Indexes: unique `email`, `role`, `accountStatus`, text index on `fullName`, `profile.skills`, `profile.companyName`.

2. **Jobs (`jobs`)**
   - Fields: `title`, `company`, `description`, `requirements[]`, `skills[]`, `location`, `workMode`, `jobType`, `salaryOrStipend`, `experience`, `applicationDeadline`, `recruiterId` (ref `User`), `status` (`open | closed | draft`), `applicantsCount`, timestamps.
   - Indexes: `recruiterId`, `jobType`, `workMode`, `status`, `skills`, `location`, text index on title/company/description/skills/location.

3. **Applications (`applications`)**
   - Fields: `applicantId` (ref `User`), `jobId` (ref `Job`), `recruiterId` (ref `User`), `resumeInfo` (`resumeUrl`, `resumeName`, `portfolioUrl`), `coverLetter`, `status` (7 lifecycle stages), `recruiterNotes`, `statusHistory[]`, timestamps.
   - Unique Compound Index: `{ applicantId: 1, jobId: 1 }` prevents duplicate applications for the same job by the same applicant.

4. **SavedJobs (`savedjobs`)**
   - Fields: `applicantId` (ref `User`), `jobId` (ref `Job`), `savedAt`.
   - Unique Compound Index: `{ applicantId: 1, jobId: 1 }`.

5. **Interviews (`interviews`)**
   - Fields: `applicationId` (ref `Application`), `jobId` (ref `Job`), `applicantId` (ref `User`), `recruiterId` (ref `User`), `interviewDate`, `interviewTime`, `interviewMode` (`video | phone | in-person`), `meetingDetails`, `notes`, `status` (`scheduled | completed | cancelled | rescheduled`), timestamps.

6. **FollowUps (`followups`)**
   - Fields: `recruiterId` (ref `User`), `applicantId` (ref `User`), `applicationId` (ref `Application`), `title`, `description`, `dueDate`, `reminderStatus`, `completionStatus` (`pending | completed`), `completedAt`, timestamps.

7. **Notifications (`notifications`)**
   - Fields: `recipientId` (ref `User`), `senderId` (ref `User`), `title`, `message`, `type`, `relatedId`, `isRead`, timestamps.
   - Compound Index: `{ recipientId: 1, createdAt: -1 }`.

8. **AdminLogs (`adminlogs`)**
   - Fields: `adminId` (ref `User`), `action`, `targetType`, `targetId`, `description`, `metadata`, timestamps.

9. **PasswordResetTokens (`passwordresettokens`)**
   - Fields: `userId` (ref `User`), `hashedToken`, `expiresAt` (TTL index `{ expireAfterSeconds: 0 }`), `used`, timestamps.
