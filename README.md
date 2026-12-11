 
# HireFlow – Recruitment & Internship Management Platform

<p align="center">
  <strong>A Full-Stack MERN Recruitment and Internship Management Platform</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-blue?logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-API-black?logo=express" alt="Express"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Testing-Vitest-purple" alt="Vitest"/>
  <img src="https://img.shields.io/badge/AI%20Assistance-Code0-blueviolet" alt="Code0"/>
</p>

<p align="center">
  <a href="https://hireflow-frontend-kappa.vercel.app/">Live Application</a> •
  <a href="https://hireflow-w14f.onrender.com/">Backend API</a> •
  <a href="https://github.com/90vamshikarthik-star/HireFlow">GitHub Repository</a>
</p>

---

## 1. Project Overview

**HireFlow** is a full-stack MERN (MongoDB, Express.js, React.js, and Node.js) recruitment and internship management platform designed to simplify the hiring process for applicants, recruiters, and administrators.

The platform provides a centralized environment where applicants can discover job opportunities and track applications, recruiters can manage job postings and candidate pipelines, and administrators can monitor and manage the overall system.

HireFlow follows a strict **three-tier client–server–database architecture**, separating the frontend interface, backend business logic, and database persistence.

### Problem Statement

Campus placements, internships, and early-career recruitment processes often depend on scattered forms, spreadsheets, and manual email communication.

These disconnected processes can lead to:

- Difficulty tracking application progress.
- Duplicate job applications.
- Missed interview schedules and follow-ups.
- Poor communication between applicants and recruiters.
- Lack of centralized recruitment records.
- Limited administrative visibility.
- Inconsistent access control and data ownership.

### Project Objectives

HireFlow addresses these challenges by:

1. Providing dedicated portals for Applicants, Recruiters, and Administrators.
2. Centralizing recruitment activities through a RESTful Express API.
3. Implementing authentication and role-based access control.
4. Managing job postings, applications, interviews, and follow-up tasks.
5. Maintaining recruitment records using MongoDB Atlas.
6. Enforcing server-side validation, authorization, and ownership checks.
7. Providing dashboards and analytics for different user roles.
8. Supporting automated testing and maintainable application architecture.

---

## 2. Live Application

HireFlow is deployed using Vercel for the frontend and Render for the backend.

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://hireflow-frontend-kappa.vercel.app/ |
| Backend | Render | https://hireflow-w14f.onrender.com/ |
| Source Code | GitHub | https://github.com/90vamshikarthik-star/HireFlow |
| Database | MongoDB Atlas | Cloud-hosted MongoDB database |

**Deployment Architecture**

- React frontend is hosted on Vercel.
- Node.js and Express backend is hosted on Render.
- MongoDB Atlas stores application data.
- The frontend communicates with the backend through HTTP requests using Axios.
- Backend API access is configured to allow requests from the deployed frontend origin.

**Note:** The backend service may take some time to respond after an inactive period, depending on the hosting plan.

---

## 3. User Roles and Main Features

HireFlow supports three primary user roles, each with its own permissions and dashboard.

### 3.1 Public Portal

The public portal allows visitors to explore the platform and discover job opportunities.

Features:

- Landing page with featured job openings.
- Live job data retrieved from the backend.
- Job browsing and search.
- Filtering by job type.
- Filtering by work mode.
- Location-based job filtering.
- Job detail pages.
- About page.
- Contact page.
- Applicant and recruiter registration.
- User login.

### 3.2 Applicant Dashboard

Applicants can manage their profiles and recruitment activities.

Features:

- Dashboard with application statistics.
- Profile management.
- Skills and professional information management.
- Job discovery and application submission.
- Duplicate application prevention.
- Application status tracking.
- Application timeline.
- Permitted application editing.
- Application withdrawal.
- Saved jobs and bookmarks.
- Interview schedule viewer.
- Notifications.
- Application history.

### 3.3 Recruiter Dashboard

Recruiters can manage job postings and monitor candidates throughout the hiring process.

Features:

- Recruiter dashboard and analytics.
- Create new job postings.
- Edit existing job postings.
- Close and delete job postings.
- Manage job posting statuses.
- Search candidates.
- Filter candidates by skills.
- View candidate profiles.
- Review applications.
- Update candidate hiring stages.
- Add recruiter notes.
- Schedule interviews.
- Manage interview information.
- Track follow-up tasks.
- Mark follow-ups as pending or completed.
- Identify overdue follow-up tasks.
- Send notifications to candidates.

### 3.4 Administrator Dashboard

Administrators have system-level management privileges.

Features:

- Overall system statistics.
- User management.
- Activate and deactivate accounts.
- Suspend accounts.
- Job moderation.
- Application monitoring.
- Administrative access to relevant recruitment records.
- Dedicated administrative endpoints.
- Audit logging through the AdminLog collection.
- Monitoring of important administrative activities.

---

## 4. Technology Stack

HireFlow uses modern JavaScript technologies across the frontend, backend, database, and testing layers.

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, JavaScript |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| HTTP Communication | Axios |
| State Management | React Context API |
| Icons | Lucide React |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcryptjs |
| Validation | express-validator |
| Security Middleware | Helmet, CORS, express-rate-limit |
| Configuration | dotenv |
| Backend Testing | Vitest, Supertest, mongodb-memory-server |
| Frontend Testing | Vitest, React Testing Library |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Database Hosting | MongoDB Atlas |
| AI-Assisted Development | Code0 VS Code Extension |

---

## 5. Three-Tier System Architecture

HireFlow follows a three-tier architecture to separate presentation, application processing, and data persistence.

### 5.1 Architecture Diagram

```mermaid
flowchart TB
    subgraph Client["Tier 1: Client Layer"]
        UI["React Pages and Role Dashboards"]
        Ctx["AuthContext and ToastContext"]
        Axios["Centralized Axios Client"]
        UI --> Ctx
        Ctx --> Axios
    end

    subgraph Server["Tier 2: Application Layer"]
        Routes["Express REST API Routes"]
        MW["JWT Authentication, RBAC, Rate Limiting and Validation"]
        Ctrl["Controllers"]
        Svc["Services and Business Logic"]
        Models["Mongoose Models"]

        Routes --> MW
        MW --> Ctrl
        Ctrl --> Svc
        Svc --> Models
    end

    subgraph Database["Tier 3: Database Layer"]
        Mongo[("MongoDB Atlas Collections")]
    end

    Axios -->|"HTTP / JSON + Bearer JWT"| Routes
    Models -->|"Database Queries"| Mongo
    Mongo -->|"Query Results"| Models
    Models --> Svc
    Svc --> Ctrl
    Ctrl -->|"API Response"| Axios
```

### 5.2 Tier 1 – Client Layer

The client layer is developed using React and Vite.

Responsibilities:

- Display application pages and dashboards.
- Handle user interactions.
- Manage authentication state.
- Provide role-specific navigation.
- Validate user input before submission.
- Communicate with backend APIs through Axios.
- Display API responses, errors, and notifications.

### 5.3 Tier 2 – Application Layer

The application layer uses Node.js and Express.js.

Responsibilities:

- Handle incoming HTTP requests.
- Verify JWT authentication tokens.
- Enforce role-based permissions.
- Validate request parameters and payloads.
- Execute business logic.
- Enforce resource ownership.
- Interact with MongoDB through Mongoose.
- Handle errors consistently.
- Return structured API responses.

### 5.4 Tier 3 – Database Layer

MongoDB Atlas is used as the database.

Responsibilities:

- Store user information.
- Store job postings.
- Store applications.
- Store interview schedules.
- Store notifications.
- Store follow-up tasks.
- Store administrative audit logs.
- Maintain relationships between recruitment records.

### Why Does React Never Connect Directly to MongoDB?

The React frontend communicates only with the Express backend.

This separation is important because:

- Database credentials must remain on the server.
- JWT signing secrets must never be exposed in frontend bundles.
- Authorization must be enforced independently of frontend UI restrictions.
- Business logic and ownership checks must be performed on the server.
- Database operations should not be directly accessible to browser clients.

---

## 6. Project Folder Structure

The project is organized into separate client and server applications.

```text
HireFlow/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── api/
│   │   │   └── Centralized Axios configuration
│   │   │
│   │   ├── components/
│   │   │   └── Reusable UI components
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext
│   │   │   └── ToastContext
│   │   │
│   │   ├── dashboards/
│   │   │   ├── applicant/
│   │   │   ├── recruiter/
│   │   │   └── admin/
│   │   │
│   │   ├── layouts/
│   │   │   ├── MainLayout
│   │   │   └── DashboardLayout
│   │   │
│   │   ├── pages/
│   │   │   ├── Home
│   │   │   ├── Jobs
│   │   │   ├── Login
│   │   │   ├── Register
│   │   │   ├── Profile
│   │   │   ├── About
│   │   │   └── Contact
│   │   │
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx
│   │   │
│   │   ├── services/
│   │   │   └── Frontend API service modules
│   │   │
│   │   └── tests/
│   │       ├── setup.js
│   │       └── Frontend test files
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   ├── db.js
│   │   └── env.js
│   │
│   ├── controllers/
│   │   └── Express request handlers
│   │
│   ├── middleware/
│   │   ├── Authentication
│   │   ├── Authorization
│   │   ├── Validation
│   │   ├── Rate limiting
│   │   └── Error handling
│   │
│   ├── models/
│   │   └── Mongoose schemas
│   │
│   ├── routes/
│   │   └── Express API route modules
│   │
│   ├── services/
│   │   └── Business logic and database operations
│   │
│   ├── tests/
│   │   └── API integration tests
│   │
│   ├── utils/
│   │   ├── AppError
│   │   ├── apiResponse
│   │   ├── asyncHandler
│   │   └── seed.js
│   │
│   ├── validators/
│   │   └── Request validation schemas
│   │
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── architecture.md
│   ├── api-documentation.md
│   ├── database-design.md
│   └── screenshots/
│
├── .gitignore
└── README.md
```

---

## 7. Database Design

HireFlow uses MongoDB Atlas with Mongoose ODM to manage application data.

The database is organized into collections representing the main entities of the recruitment platform.

Core entities include:

| Entity | Purpose |
|---|---|
| User | Stores applicant, recruiter, and administrator account information |
| Job | Stores job descriptions, requirements, locations, and posting status |
| Application | Stores applicant submissions and recruitment progress |
| Interview | Stores interview schedules and related information |
| Notification | Stores system and recruitment notifications |
| Follow-up | Stores recruiter follow-up tasks and their statuses |
| AdminLog | Stores administrative audit records |

The Mongoose models define the data structure, validation rules, references, and database indexes used by the application.

### Database Documentation

Detailed database design and relationships:

- [Database Design](./docs/database-design.md)
- [Architecture Documentation](./docs/architecture.md)

---

## 8. Authentication and Authorization

HireFlow uses JWT-based authentication and role-based authorization.

### 8.1 User Registration

- Users can register as applicants or recruiters.
- Public registration does not allow users to create administrator accounts.
- Passwords are hashed using bcryptjs before storage.
- Registration inputs are validated on the backend.

### 8.2 User Login

- Users authenticate using their registered credentials.
- The server verifies the password hash.
- A JWT is issued after successful authentication.
- Authenticated requests include the token in the Authorization header.

### 8.3 JWT Authentication

Protected backend routes use authentication middleware to verify the supplied token.

Example:

```http
Authorization: Bearer <JWT_TOKEN>
```

The server verifies the token and checks whether the associated account is active.

### 8.4 Role-Based Access Control

HireFlow supports three roles:

```text
applicant
recruiter
admin
```

Each role has access only to the resources and operations permitted for that role.

### 8.5 Resource Ownership

The backend performs ownership checks before allowing access to protected resources.

Examples:

- Recruiters can manage their own job postings.
- Applicants can manage their own applications.
- Users cannot modify another user's private information without permission.
- Administrative operations use dedicated administrator authorization.

### 8.6 Password Security

- Passwords are hashed using bcryptjs.
- Password hashes are excluded from default database queries where configured.
- Password reset tokens are generated using cryptographically secure randomness.
- Reset tokens are stored as SHA-256 hashes.
- Reset tokens expire after 30 minutes.
- Tokens are invalidated after successful use.
- Production password reset requires an SMTP/email provider to deliver reset links.

---

## 9. Backend Security and Validation

Security and data integrity are important parts of HireFlow.

The backend uses multiple layers of protection.

| Security Measure | Purpose |
|---|---|
| JWT Authentication | Verifies authenticated users |
| Role-Based Authorization | Restricts operations by user role |
| Ownership Checks | Prevents unauthorized access to another user's resources |
| bcryptjs | Secure password hashing |
| express-validator | Validates incoming request data |
| Helmet | Adds security-related HTTP headers |
| CORS | Controls permitted cross-origin requests |
| express-rate-limit | Helps limit repeated requests |
| Centralized Error Handling | Provides consistent error responses |
| Mongoose Validation | Enforces database-level model rules |

### Additional Security Improvements

The backend security review and subsequent fixes addressed important access-control scenarios:

- Public users cannot access draft job details.
- Public job listings do not expose draft postings.
- Recruiters cannot use another recruiter's identity to access private job records.
- Administrator access is separated from recruiter-scoped operations.
- Password reset functionality uses hashed, time-limited tokens.
- Regression tests cover important authorization scenarios.

---

## 10. API Documentation

HireFlow uses RESTful APIs for communication between the frontend and backend.

The backend follows a modular structure:

```text
Client Request
      |
      v
Express Router
      |
      v
Middleware
      |
      v
Controller
      |
      v
Service Layer
      |
      v
Mongoose Model
      |
      v
MongoDB Atlas
```

The API layer handles:

- Authentication and registration.
- User and profile management.
- Job creation and discovery.
- Job application management.
- Interview scheduling.
- Follow-up management.
- Notifications.
- Administrative operations.
- Analytics.

Detailed API documentation:

[View API Documentation](./docs/api-documentation.md)

---

## 11. Installation and Environment Setup

Follow these steps to run HireFlow locally.

### Prerequisites

Install the following:

- Node.js 18 or later.
- npm.
- Git.
- MongoDB Atlas account or a local MongoDB instance.
- Visual Studio Code or another code editor.

### Step 1 – Clone the Repository

```bash
git clone https://github.com/90vamshikarthik-star/HireFlow.git

cd HireFlow
```

### Step 2 – Configure MongoDB Atlas

1. Create a MongoDB Atlas account.
2. Create a cluster.
3. Create a database user.
4. Configure Network Access.
5. Copy your MongoDB connection string.
6. Use the connection string in the backend environment configuration.

Example connection string:

```text
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hireflow
```

Replace the placeholders with your actual database credentials.

### Step 3 – Configure the Backend

Open a terminal:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env
```

Configure the following backend environment variables:

```env
PORT=5000

MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hireflow?retryWrites=true&w=majority

JWT_SECRET=your_long_random_secret_at_least_32_characters

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173

NODE_ENV=development
```

**Important:** Use your own strong JWT secret and MongoDB credentials. Never commit `.env` files or publish credentials in GitHub.

### Step 4 – Configure the Frontend

Open another terminal:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create the frontend environment file:

```bash
cp .env.example .env
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

This variable tells the React frontend where to send API requests.

### Step 5 – Start the Backend

From the `server` directory:

```bash
npm run dev
```

The backend should run on:

```text
http://localhost:5000
```

### Step 6 – Start the Frontend

From the `client` directory:

```bash
npm run dev
```

The Vite development server should run on:

```text
http://localhost:5173
```

### Step 7 – Open the Application

Visit:

```text
http://localhost:5173
```

The frontend will communicate with the backend, which connects to MongoDB Atlas.

---

## 12. Environment Variables Reference

Environment variables are used to configure application behavior without hardcoding sensitive information.

### Backend Variables

| Variable | Description |
|---|---|
| PORT | Express server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign and verify JWTs |
| JWT_EXPIRES_IN | JWT expiration duration |
| CLIENT_URL | Allowed frontend origin |
| NODE_ENV | Application environment |
| PASSWORD_RESET_URL | Frontend password-reset page URL |
| SMTP_HOST | SMTP server hostname |
| SMTP_PORT | SMTP server port |
| SMTP_SECURE | SMTP secure connection setting |
| SMTP_USER | SMTP authentication username |
| SMTP_PASSWORD | SMTP authentication password |
| SMTP_FROM | Sender email address |

The SMTP variables are required when production password-reset emails are enabled. Configure them using a valid email provider.

### Frontend Variables

| Variable | Description |
|---|---|
| VITE_API_BASE_URL | Base URL of the backend API |

**Security note:** Frontend variables prefixed with `VITE_` are exposed to browser code. Never put database credentials, JWT signing secrets, or SMTP passwords in frontend environment variables.

---

## 13. Running Tests

HireFlow includes backend integration tests and frontend component/integration tests.

### 13.1 Backend Tests

Technologies:

- Vitest
- Supertest
- mongodb-memory-server

Run:

```bash
cd server
npm test
```

The backend tests cover important API workflows, including:

- User registration.
- Login and authentication.
- Duplicate email prevention.
- Role-based access control.
- Job creation and management.
- Job ownership.
- Application submission.
- Duplicate application prevention.
- Application status updates.
- Interview scheduling.
- Follow-up tasks.
- Notifications.
- Administrative operations.
- Job visibility and authorization.
- Password reset token behavior.

### 13.2 Frontend Tests

Technologies:

- Vitest
- React Testing Library
- jsdom

Run:

```bash
cd client
npm test
```

The frontend test suite covers:

- HomePage rendering and featured job loading.
- Protected route redirects.
- Login validation and authentication.
- Registration validation.
- Job search and filtering.
- About and Contact page rendering.

### 13.3 Latest Test Results

The latest recorded test execution reported:

| Test Suite | Passed | Failed |
|---|---:|---:|
| Backend | 8 | 0 |
| Frontend | 6 | 0 |
| **Total** | **14** | **0** |

These are the recorded test counts from the development verification. Run both commands again after any subsequent code changes to confirm the current state.

### 13.4 Production Build Verification

To verify that the frontend can be built:

```bash
cd client
npm run build
```

A successful build confirms that Vite can compile the frontend for production.

---

## 14. Deployment Architecture

HireFlow is deployed using separate hosting services for the frontend and backend.

### Frontend Deployment – Vercel

The React application is hosted on Vercel.

Deployment configuration:

- Connect the GitHub repository.
- Select the frontend project/root directory.
- Configure the frontend build command.
- Configure the output directory.
- Set the `VITE_API_BASE_URL` environment variable to the deployed backend API URL.
- Deploy the application.

Frontend environment variable:

```env
VITE_API_BASE_URL=https://hireflow-w14f.onrender.com/api
```

Live frontend:

https://hireflow-frontend-kappa.vercel.app/

### Backend Deployment – Render

The Express application is hosted on Render.

Deployment configuration:

- Connect the GitHub repository.
- Select the backend root directory.
- Configure the Node runtime.
- Configure the install and start commands.
- Add backend environment variables.
- Deploy the web service.

Example backend environment configuration:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=<your_mongodb_atlas_connection_string>
JWT_SECRET=<your_strong_random_secret>
JWT_EXPIRES_IN=7d
CLIENT_URL=https://hireflow-frontend-kappa.vercel.app
```

Configure SMTP and password-reset variables if production email functionality is enabled.

Live backend:

https://hireflow-w14f.onrender.com/

### Database Deployment – MongoDB Atlas

MongoDB Atlas provides the cloud-hosted database.

The backend connects to Atlas using the `MONGODB_URI` environment variable.

### Deployment Communication

```mermaid
flowchart TB
    User["User Browser"]
    Vercel["Vercel - React Frontend"]
    Render["Render - Node.js and Express API"]
    Atlas[("MongoDB Atlas")]

    User --> Vercel
    Vercel -->|"HTTPS API Requests"| Render
    Render -->|"Mongoose Database Operations"| Atlas
    Atlas -->|"Query Results"| Render
    Render -->|"JSON Responses"| Vercel
    Vercel --> User
```

---

## 15. Code0 AI-Assisted Development Experience

Code0, a VS Code extension, was used during the assessment to assist with reviewing, analyzing, improving, and verifying selected parts of the existing HireFlow project.

The application was initially developed independently. Code0 was subsequently used for targeted code reviews, debugging, and improvements.

The developer reviewed the recommendations, examined the affected source code, and used test execution to verify the relevant changes.

### Activity 1 – Application Architecture Review

**Tool:** Code0 – Code-Zero Agent

**Task:** Reviewed the existing HireFlow application architecture and examined the separation between frontend, backend, routes, controllers, services, middleware, and database models.

**How Code0 helped:**

- Analyzed the project folder structure.
- Reviewed the three-tier architecture.
- Examined the separation of responsibilities.
- Identified areas where maintainability could be improved.
- Suggested improvements to the organization of application logic.

**Independent verification:**

Reviewed the existing source files and compared the suggestions with the actual project structure.

**Outcome:**

Obtained a clearer understanding of the architecture and identified areas for maintainability improvements.

**Modification:** Review activity; no application files were changed during this review.

### Activity 2 – Frontend Code Review

**Tool:** Code0 – Code-Zero Agent

**Task:** Reviewed the React frontend, routing, authentication context, API communication, page components, and protected routes.

**How Code0 helped:**

- Examined React component organization.
- Reviewed frontend routing.
- Checked authentication state handling.
- Analyzed API service organization.
- Reviewed protected route behavior.
- Identified opportunities to improve validation and error handling.

**Independent verification:**

Inspected the affected frontend components and verified the relevant application flows.

**Outcome:**

Identified frontend improvements and clarified how authentication and API communication work across the application.

**Modification:** Review activity; no application files were changed during this review.

### Activity 3 – Backend Security Review and Improvements

**Tool:** Code0 – Code-Zero Agent

**Task:** Reviewed the Node.js and Express backend, including routes, controllers, middleware, authentication, authorization, request validation, and error handling.

**How Code0 helped:**

- Analyzed authentication and authorization middleware.
- Reviewed role-based access restrictions.
- Examined resource ownership checks.
- Identified access-control issues involving draft job visibility.
- Reviewed recruiter-scoped and administrator operations.
- Assisted with backend security improvements.

**Independent verification:**

Reviewed the updated backend service logic and API tests, including access-control scenarios.

**Outcome:**

Improved authorization behavior and strengthened protection for job records and role-specific operations.

**Modification:** Backend security-related code and regression tests were updated.

### Activity 4 – MongoDB and Mongoose Review

**Tool:** Code0 – Code-Zero Agent

**Task:** Reviewed the MongoDB and Mongoose database layer, including schemas, references, queries, validation, and data-handling operations.

**How Code0 helped:**

- Examined Mongoose models and relationships.
- Reviewed database query patterns.
- Identified potential data-integrity concerns.
- Reviewed how backend services interact with models.
- Suggested improvements to database access and validation.

**Independent verification:**

Inspected the relevant models and service methods to understand how the database operations were implemented.

**Outcome:**

Improved understanding of database relationships, data validation, and the responsibilities of the Mongoose layer.

**Modification:** Review activity; changes were made only where separately implemented and verified.

### Activity 5 – Testing and Debugging Review

**Tool:** Code0 – Code-Zero Agent

**Task:** Reviewed existing HireFlow frontend and backend testing infrastructure, authentication workflows, API endpoints, MongoDB operations, and error-handling coverage.

**How Code0 helped:**

- Identified frontend and backend testing frameworks.
- Reviewed authentication and authorization test coverage.
- Analyzed job, application, saved-job, interview, and follow-up workflows.
- Identified missing validation and error-handling tests.
- Investigated the frontend Vitest `localStorage` setup failure.
- Recommended additional unit, integration, and end-to-end tests.

**Independent verification:**

Ran the frontend and backend test suites after correcting the frontend test setup.

**Outcome:**

- Backend: 8 tests passed.
- Frontend: 6 tests passed.
- Total: 14 tests passed, 0 failed.

**Modification:** Updated the frontend test setup to expose jsdom localStorage through the test global. No application functionality was changed.

**Test execution:** Both test suites completed successfully.

### Overall Code0 Experience

Code0 was used as a development assistant rather than as a replacement for independent development and verification.

The experience helped with:

- Understanding a multi-layer MERN application.
- Reviewing backend security and access control.
- Identifying frontend testing issues.
- Improving selected backend logic.
- Reviewing database operations.
- Adding or checking regression tests.
- Understanding how to verify AI-assisted code changes.

All changes were reviewed against the existing project, and test execution was used to validate the relevant behavior.

---

## 16. Known Limitations

The current version of HireFlow has some limitations that can be addressed in future development.

1. **Resume Storage:** Resumes and portfolios are submitted as external URLs rather than uploaded as binary files to dedicated object storage.
2. **Production Email Configuration:** Password reset email delivery requires a configured SMTP/email provider.
3. **Real-Time Communication:** Notifications are currently handled through the existing application workflow rather than a full real-time messaging system.
4. **Automated Reminders:** Automated email reminders for interviews and overdue follow-ups can be added.
5. **Expanded Test Coverage:** Additional end-to-end tests and broader edge-case coverage can further strengthen the application.

---

## 17. Future Enhancements

Potential improvements for future versions include:

- Direct PDF resume uploads using Multer and AWS S3 or Cloudinary.
- Real-time notifications using Socket.IO.
- Automated interview reminder emails.
- Automated follow-up reminder emails.
- Advanced candidate filtering and search.
- Resume parsing and skill extraction.
- Recruitment analytics and reporting.
- More comprehensive end-to-end testing.
- Enhanced administrative reporting.
- Improved accessibility and mobile responsiveness.

---

## 18. Security Best Practices

When running or deploying HireFlow:

- Never commit `.env` files.
- Never expose MongoDB credentials in frontend code.
- Never expose JWT signing secrets.
- Use a strong and unique JWT secret.
- Configure the production frontend origin in the backend CORS settings.
- Use HTTPS for production communication.
- Keep dependencies updated.
- Review dependency security advisories.
- Use separate development and production credentials.
- Configure MongoDB Atlas network access appropriately.
- Avoid publishing real user data in screenshots or demo accounts.

---

## 19. Screenshots and Demonstration

Screenshots can be added to the `docs/screenshots/` directory to demonstrate the main application workflows.

Suggested screenshots:

| Screenshot | Description |
|---|---|
| `home-page.png` | Public landing page and featured jobs |
| `jobs-page.png` | Job browsing and filtering |
| `applicant-dashboard.png` | Applicant dashboard |
| `recruiter-dashboard.png` | Recruiter dashboard |
| `candidate-pipeline.png` | Candidate management and hiring stages |
| `admin-dashboard.png` | Administrator overview |
| `login-page.png` | User login |
| `application-tracking.png` | Applicant application tracking |

Example Markdown:

```markdown
![HireFlow Home Page](./docs/screenshots/home-page.png)

![Applicant Dashboard](./docs/screenshots/applicant-dashboard.png)

![Recruiter Dashboard](./docs/screenshots/recruiter-dashboard.png)

![Admin Dashboard](./docs/screenshots/admin-dashboard.png)
```

Add the actual screenshot files before enabling these image references.

---

## 20. Project Learning Outcomes

Developing and improving HireFlow provided practical experience in full-stack web development.

Key learning outcomes:

- Building a complete MERN application.
- Designing a three-tier architecture.
- Developing RESTful APIs using Express.js.
- Building reusable React components.
- Managing frontend authentication and routing.
- Implementing JWT-based authentication.
- Implementing role-based access control.
- Designing MongoDB schemas using Mongoose.
- Writing backend integration tests.
- Writing frontend component and integration tests.
- Debugging frontend and backend issues.
- Managing environment variables.
- Deploying a full-stack application.
- Reviewing security and authorization behavior.
- Using AI-assisted development tools responsibly.

---

## 21. Author and Project Information

**Project:** HireFlow – Recruitment & Internship Management Platform

**Developer:** Pasupuleti Vamshi Karthik

**Institution:** Koneru Lakshmaiah Education Foundation (KLU)

**Branch:** Computer Science and Engineering

**Project Type:** Full-Stack Web Application

**Technology:** MERN Stack

**Development Tools:** Visual Studio Code, Git, GitHub, Code0

**Deployment:** Vercel, Render, MongoDB Atlas

---

## 22. Conclusion

HireFlow demonstrates a complete full-stack recruitment and internship management workflow using the MERN stack.

It brings applicants, recruiters, and administrators into a centralized platform with role-specific functionality, authentication, authorization, job management, application tracking, interview scheduling, notifications, and administrative oversight.

The project emphasizes modular architecture, backend validation, data integrity, security, testing, and cloud deployment.

Through the development and improvement process, practical experience was gained in building, testing, debugging, reviewing, and deploying a full-stack web application.

**Live Application:** https://hireflow-frontend-kappa.vercel.app/

**GitHub Repository:** https://github.com/90vamshikarthik-star/HireFlow

---

<p align="center">
  <strong>HireFlow – Simplifying Recruitment, Connecting Opportunities.</strong>
</p>
