<<<<<<< HEAD
# HireFlow – Recruitment & Internship Management Platform

HireFlow is a full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) recruitment and internship management platform built with a strict **three-tier client–server–database architecture**.

---

## 1. Problem Statement & Objectives

Campus placements, internships, and early-career hiring often rely on scattered forms, static spreadsheets, and manual emails—causing missed status updates, duplicate applications, lost interview links, and no central oversight.

**HireFlow solves this by:**
- Providing dedicated, role-secured portals for **Applicants**, **Recruiters**, and **Administrators**.
- Enforcing business logic, ownership checks, and data integrity on a centralized **Express REST API**.
- Persisting all recruitment records, audit logs, and status timelines in **MongoDB Atlas** via Mongoose.

---

## 2. Main Features

- **Public Portal:** Landing page with live featured openings, About & Contact pages, job browsing with search/type/work-mode/location filters, and job detail pages.
- **Applicant Dashboard:** Analytics overview, profile & skills management, one-click job application with duplicate prevention, status timeline tracking, permitted application editing, withdrawal, job bookmarking, interview schedule viewer, and notifications.
- **Recruiter Dashboard:** Analytics overview, create/edit/close/delete job postings, candidate search & skill filtering, candidate profile inspection, hiring stage updates with recruiter notes, interview scheduling, follow-up task tracker (`pending`, `completed`, `overdue`), and direct candidate notifications.
- **Admin Dashboard:** Real-time system statistics, user management (activate/deactivate/suspend), job moderation, application monitoring, and immutable `AdminLog` audit trail.

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| **Client Layer** | React 18, Vite, JavaScript, Tailwind CSS, React Router DOM, Axios, Context API, Lucide React |
| **Server Layer** | Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`, Helmet, CORS, `dotenv`, `express-rate-limit` |
| **Database Layer** | MongoDB Atlas, Mongoose ODM schemas & indexes |
| **Testing** | Vitest, Supertest, `mongodb-memory-server`, React Testing Library |

---

## 4. Three-Tier Architecture & Communication

```mermaid
flowchart TB
  subgraph Client["Tier 1: Client Layer (React + Vite)"]
    UI["Pages & Role Dashboards"]
    Ctx["AuthContext & ToastContext"]
    Axios["Centralized Axios Client"]
  end

  subgraph Server["Tier 2: Server Layer (Node.js + Express)"]
    Routes["REST API Routes"]
    MW["JWT Auth, RBAC, Rate Limit & Validation Middleware"]
    Ctrl["Controllers"]
    Svc["Services (Business Logic & Ownership Checks)"]
    Models["Mongoose Models"]
  end

  subgraph DB["Tier 3: Database Layer (MongoDB Atlas)"]
    Mongo[("MongoDB Collections")]
  end

  UI --> Ctx --> Axios
  Axios -- "HTTP/JSON + Bearer JWT" --> Routes
  Routes --> MW --> Ctrl --> Svc --> Models
  Models -- "Mongoose ODM" --> Mongo
  Mongo -- "Documents" --> Models --> Svc --> Ctrl --> Axios
```

### Why React Never Connects Directly to MongoDB
- Database credentials (`MONGODB_URI`) and `JWT_SECRET` live exclusively in `server/.env` and are never exposed in client bundles.
- Role-based access control (`applicant`, `recruiter`, `admin`), password hashing (`bcryptjs`), duplicate-application checks, and ownership enforcement happen on the Express server so malicious clients cannot bypass permissions.

---

## 5. Folder Structure

```text
HireFlow/
├── client/
│   ├── src/
│   │   ├── api/            # Centralized Axios instance & interceptors
│   │   ├── components/     # Navbar, Footer, JobCard, Modals, Pagination, ProtectedRoute
│   │   ├── context/        # AuthContext, ToastContext
│   │   ├── dashboards/     # applicant/, recruiter/, admin/ views
│   │   ├── layouts/        # MainLayout, DashboardLayout
│   │   ├── pages/          # Public & shared pages (Home, Jobs, Login, Register, Profile, Notifications)
│   │   ├── routes/         # AppRoutes.jsx
│   │   ├── services/       # Frontend REST API modules
│   │   └── tests/          # React Testing Library + Vitest suite
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/             # db.js, env.js
│   ├── controllers/        # Express request handlers
│   ├── middleware/         # auth, validation, rate limiting, centralized error handler
│   ├── models/             # 9 Mongoose schemas
│   ├── routes/             # 10 Express route modules
│   ├── services/           # Business logic & DB queries
│   ├── tests/              # Supertest + Vitest + mongodb-memory-server integration tests
│   ├── utils/              # AppError, apiResponse, asyncHandler, seed.js
│   ├── validators/         # express-validator schemas
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── architecture.md
│   ├── api-documentation.md
│   └── database-design.md
├── .gitignore
└── README.md
```

---

## 6. Database & API Documentation

- Full schema design & ER diagram: [database-design.md](./docs/database-design.md)
- Complete REST API reference: [api-documentation.md](./docs/api-documentation.md)
- Architecture deep dive: [architecture.md](./docs/architecture.md)

---

## 7. Authentication & Authorization

- Passwords are salted and hashed with `bcryptjs` (12 salt rounds) and excluded from default queries (`select: false`).
- Public registration strictly accepts `applicant` or `recruiter`; attempting to register as `admin` is rejected.
- `protect` middleware verifies JWT Bearer tokens and ensures `accountStatus === 'active'`.
- `authorize(...roles)` restricts routes by role, while service methods verify resource ownership (`recruiterId` / `applicantId`).
- Password reset tokens are cryptographically random, stored as SHA-256 hashes with a 30-minute expiration, and invalidated after single use.

---

## 8. Installation & Environment Setup

### Prerequisites
- Node.js `v18+` (tested on `v20.20.0`)
- A **MongoDB Atlas** cluster (or local MongoDB URI)

### 1. Configure MongoDB Atlas
1. Create a free cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and add your IP address (or `0.0.0.0/0` for development) under **Network Access**.
3. Copy your connection string (`mongodb+srv://...`).

### 2. Configure Backend (`server/.env`)
```bash
cd server
cp .env.example .env
npm install
```
Update `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hireflow?retryWrites=true&w=majority
JWT_SECRET=your_long_random_jwt_secret_at_least_32_characters
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Optional — seed sample Admin, Recruiter, Applicant, Jobs, Application, Interview, and Follow-up data:
```bash
npm run seed
```
The seed command also adds six varied sample job openings; re-running it does not duplicate those listings.
*(Creates demo accounts `admin@hireflow.dev`, `recruiter@hireflow.dev`, and `applicant@hireflow.dev` with password `HireFlow@123`.)*

### 3. Configure Frontend (`client/.env`)
```bash
cd client
cp .env.example .env
npm install
```
Ensure `client/.env` points to the Express API:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 9. Running the Application

Start the Express backend (port `5000`):
```bash
cd server
npm run dev
```

Start the React + Vite frontend (port `5173`):
```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 10. Testing

### Backend Integration Tests (Vitest + Supertest + MongoMemoryServer)
Tests registration, login, duplicate email prevention, RBAC, job CRUD & ownership, application submission & duplicate prevention, status updates, interview scheduling, follow-ups, notifications, admin moderation & audit logs, and password reset tokens:
```bash
cd server
npm test
```

### Frontend Unit & Integration Tests (Vitest + React Testing Library)
Tests HomePage job loading, ProtectedRoute redirects, LoginPage authentication & redirect, RegisterPage validation, and JobsPage search/filter integration:
```bash
cd client
npm test
```

### Production Build Verification
```bash
cd client
npm run build
```

---

## 11. Screenshots

> Run the backend and frontend locally with your MongoDB Atlas URI configured, then capture screenshots of the Landing Page, Applicant Dashboard, Recruiter Candidate Pipeline, and Admin Overview to attach under `docs/screenshots/`.

---

## 12. Known Limitations & Future Enhancements

- **Known Limitations:**
  - Resumes and portfolios are submitted as external URLs (e.g., Google Drive / portfolio links) rather than binary file uploads to object storage.
  - Password reset tokens are returned in API responses only when `NODE_ENV !== 'production'`; an SMTP/email provider (e.g., Nodemailer + SendGrid) is required to email reset links in production.
- **Future Enhancements:**
  - Direct PDF resume upload via Multer + AWS S3 / Cloudinary.
  - Real-time notifications and messaging via Socket.IO.
  - Automated email reminders for upcoming interviews and overdue follow-up tasks.
=======
# HireFlow
>>>>>>> f083a8b21b16ef1d5d5a381dd46525a824c98aa3
