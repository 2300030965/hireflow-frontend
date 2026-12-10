# HireFlow REST API Documentation

Base URL: `http://localhost:5000/api`

All responses follow a consistent JSON envelope:

```json
{
  "success": true,
  "message": "Descriptive status message",
  "data": {},
  "meta": { "total": 10, "page": 1, "limit": 10, "totalPages": 1 }
}
```

Protected routes require the header:
`Authorization: Bearer <jwt_token>`

## 1. Health Check
- `GET /api/health` — Returns server uptime and MongoDB connection state (`200` healthy, `503` disconnected).

## 2. Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register as `applicant` or `recruiter` (`admin` is rejected). |
| POST | `/api/auth/login` | Public | Authenticate email/password and return JWT + user profile. |
| POST | `/api/auth/logout` | Public | Logout acknowledgment (client discards token). |
| GET | `/api/auth/me` | Authenticated | Return current authenticated user profile. |
| POST | `/api/auth/forgot-password` | Public | Generate expiring single-use reset token (30 min TTL). |
| POST | `/api/auth/reset-password` | Public | Consume reset token and update password hash. |

## 3. Users (`/api/users`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/users/profile` | Authenticated | Get logged-in user's profile. |
| PUT | `/api/users/profile` | Authenticated | Update name, phone, and role-specific profile fields. |
| GET | `/api/users/:id` | Self / Recruiter (for own applicants) / Admin | Retrieve authorized user profile details. |

## 4. Jobs (`/api/jobs`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/jobs` | Public / Optional Auth | Search (`search`), filter (`jobType`, `workMode`, `location`, `skill`, `mine`), sort, and paginate. |
| GET | `/api/jobs/:id` | Public | Get full details of a job posting. |
| POST | `/api/jobs` | Recruiter / Admin | Create a new job or internship posting. |
| PUT | `/api/jobs/:id` | Owner Recruiter / Admin | Edit job details or toggle status (`open`, `closed`, `draft`). |
| DELETE | `/api/jobs/:id` | Owner Recruiter / Admin | Delete a job posting and remove related saved-job bookmarks. |

## 5. Applications (`/api/applications`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/applications` | Applicant | Submit application (enforces open job, deadline, and duplicate prevention). |
| GET | `/api/applications/my` | Applicant | List current applicant's applications with search, status filter, and pagination. |
| GET | `/api/applications/recruiter` | Recruiter / Admin | List applications to recruiter's jobs with candidate search, skill, job, and status filters. |
| GET | `/api/applications/:id` | Owner Applicant / Owner Recruiter / Admin | View single application details. |
| PUT | `/api/applications/:id` | Owner Applicant | Update resume info or cover letter while status is `Submitted` or `Under Review`. |
| PATCH | `/api/applications/:id/status` | Owner Recruiter / Admin | Update status (`Submitted`, `Under Review`, `Shortlisted`, `Interview Scheduled`, `Selected`, `Rejected`) and notify applicant. |
| DELETE | `/api/applications/:id` | Owner Applicant / Admin | Withdraw application (`Withdrawn`) and notify recruiter. |

## 6. Saved Jobs (`/api/saved-jobs`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/saved-jobs` | Applicant | List bookmarked jobs. |
| POST | `/api/saved-jobs/:jobId` | Applicant | Bookmark a job. |
| DELETE | `/api/saved-jobs/:jobId` | Applicant | Remove bookmark. |

## 7. Interviews (`/api/interviews`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/interviews` | Authenticated (role-scoped) | View interviews for applicant, recruiter, or all (admin). |
| POST | `/api/interviews` | Recruiter / Admin | Schedule interview, update application status, and notify applicant. |
| PUT | `/api/interviews/:id` | Owner Recruiter / Admin | Reschedule or update interview status and notify applicant. |
| DELETE | `/api/interviews/:id` | Owner Recruiter / Admin | Cancel interview and notify applicant. |

## 8. Follow-ups (`/api/followups`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/followups` | Recruiter / Admin | List tasks with filter (`all`, `pending`, `completed`, `overdue`). |
| POST | `/api/followups` | Recruiter / Admin | Create follow-up task linked to an application. |
| PUT | `/api/followups/:id` | Owner Recruiter / Admin | Update task or mark `completed` / `pending`. |
| DELETE | `/api/followups/:id` | Owner Recruiter / Admin | Delete follow-up task. |

## 9. Notifications (`/api/notifications`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/notifications` | Authenticated | Get recipient notifications and `unreadCount`. |
| PATCH | `/api/notifications/:id/read` | Recipient | Mark one notification as read. |
| PATCH | `/api/notifications/read-all` | Authenticated | Mark all notifications as read. |
| POST | `/api/notifications` | Recruiter / Admin | Send direct notification to an applicant (recruiter scoped to own applicants). |

## 10. Admin & Analytics (`/api/admin`, `/api/analytics`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/admin/dashboard` | Admin | System totals and recent `AdminLog` entries. |
| GET | `/api/admin/users` | Admin | Search, filter, and paginate users. |
| PATCH | `/api/admin/users/:id/status` | Admin | Activate, deactivate, or suspend user (logged to `AdminLog`). |
| GET | `/api/admin/jobs` | Admin | List all platform jobs. |
| PATCH | `/api/admin/jobs/:id/status` | Admin | Moderate job status (logged to `AdminLog`). |
| GET | `/api/admin/applications` | Admin | Monitor all applications. |
| GET | `/api/admin/logs` | Admin | Paginated administrative audit logs. |
| GET | `/api/analytics/applicant` | Applicant | Live application, interview, saved job, and alert metrics. |
| GET | `/api/analytics/recruiter` | Recruiter / Admin | Live jobs, applicants, pipeline, interviews, and follow-up metrics. |
| GET | `/api/analytics/admin` | Admin | Platform-wide distributions across roles, job types, and statuses. |
