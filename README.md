HireFlow – Recruitment & Internship Management Platform
<p align="center">
  <strong>A Full-Stack MERN Recruitment and Internship Management Platform</strong>
</p><p align="center">
  <img src="https://img.shields.io/badge/React-18-blue?logo=react" alt="React 18">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-API-black?logo=express" alt="Express.js">
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" alt="MongoDB">
  <img src="https://img.shields.io/badge/Testing-Vitest-purple" alt="Vitest">
  <img src="https://img.shields.io/badge/AI%20Assistance-Code0-blueviolet" alt="Code0">
</p><p align="center">
  <a href="https://hireflow-frontend-kappa.vercel.app/">Live Application</a> ·
  <a href="https://hireflow-w14f.onrender.com/">Backend Service</a> ·
  <a href="https://github.com/2300030965/hireflow-frontend">GitHub Repository</a>
</p>Table of Contents
1. Project Overview
2. Live Application
3. Features and User Roles
4. Technology Stack
5. Three-Tier Architecture
6. Project Structure
7. Database Design
8. Authentication and Authorization
9. Backend Security and Validation
10. API Documentation
11. Installation and Environment Setup
12. Environment Variables
13. Running the Application
14. Testing
15. Deployment
16. Code0 AI-Assisted Development Experience
17. Screenshots and Demonstration
18. Known Limitations
19. Future Enhancements
20. Security Best Practices
21. Learning Outcomes
22. Author and Project Information
23. Conclusion
1. Project Overview
HireFlow is a full-stack MERN (MongoDB, Express.js, React.js, and Node.js) recruitment and internship management platform designed to simplify hiring activities for applicants, recruiters, and administrators.

The platform provides a centralized environment where applicants can discover job opportunities and track applications, recruiters can manage job postings and candidate pipelines, and administrators can monitor and manage the system.

HireFlow follows a three-tier client–server–database architecture, separating the frontend interface, backend business logic, and database persistence.
Problem Statement
Campus placements, internships, and early-career recruitment often depend on scattered forms, spreadsheets, and manual email communication. These disconnected processes can cause:
- Difficulty tracking application progress.
- Duplicate job applications.
- Missed interview schedules and follow-ups.
- Poor communication between applicants and recruiters.
- Lack of centralized recruitment records.
- Limited administrative visibility.
- Inconsistent access control and data ownership.
Project Objectives
HireFlow addresses these challenges by:
1. Providing dedicated portals for Applicants, Recruiters, and Administrators.
2. Centralizing recruitment activities through a RESTful Express API.
3. Implementing authentication and role-based access control.
4. Managing job postings, applications, interviews, and follow-up tasks.
5. Maintaining recruitment records using MongoDB Atlas.
6. Enforcing server-side validation, authorization, and ownership checks.
7. Providing dashboards and analytics for different user roles.
8. Supporting automated testing and maintainable application architecture.
2. Live Application
HireFlow is deployed using Vercel for the frontend and Render for the backend.
Component	Platform	Link
Frontend	Vercel	Open HireFlow
Backend	Render	Backend service
Source code	GitHub	2300030965/hireflow-frontend
Database	MongoDB Atlas	Cloud-hosted MongoDB database


Deployment overview
- The React frontend is hosted on Vercel.
- The Node.js and Express backend is hosted on Render.
- MongoDB Atlas stores application data.
- The frontend communicates with the backend through HTTP requests using Axios.
- The backend CORS configuration must allow the deployed frontend origin.
Note: A hosted backend may take some time to respond after an inactive period, depending on the hosting plan.

3. Features and User Roles
HireFlow supports three primary user roles, each with its own permissions and dashboard.
3.1 Public Portal
- Landing page with featured job openings.
- Live job data retrieved from the backend.
- Job browsing and search.
- Filtering by job type, work mode, and location.
- Job detail pages.
- About and Contact pages.
- Applicant and recruiter registration.
- User login.
3.2 Applicant Dashboard
- Dashboard with application statistics.
- Profile management.
- Skills and professional information management.
- Job discovery and application submission.
- Duplicate application prevention.
- Application status tracking and timeline.
- Permitted application editing and withdrawal.
- Saved jobs and bookmarks.
- Interview schedule viewer.
- Notifications and application history.
3.3 Recruiter Dashboard
- Recruiter dashboard and analytics.
- Create, edit, close, and delete job postings.
- Manage job posting statuses.
- Search candidates and filter by skills.
- View candidate profiles and review applications.
- Update candidate hiring stages.
- Add recruiter notes.
- Schedule and manage interviews.
- Track follow-up tasks.
- Mark follow-ups as pending or completed.
- Identify overdue follow-up tasks.
- Send notifications to candidates.
3.4 Administrator Dashboard
- Overall system statistics.
- User management.
- Activate, deactivate, and suspend accounts.
- Job moderation.
- Application monitoring.
- Administrative access to permitted recruitment records.
- Dedicated administrator endpoints.
- Audit logging through the AdminLog collection.
4. Technology Stack
Layer	Technologies
Frontend	React 18, Vite, JavaScript
Styling	Tailwind CSS
Routing	React Router DOM
HTTP communication	Axios
State management	React Context API
Icons	Lucide React
Backend runtime	Node.js
Backend framework	Express.js
Database	MongoDB Atlas
ODM	Mongoose
Authentication	JSON Web Tokens (JWT)
Password security	bcryptjs
Validation	express-validator
Security middleware	Helmet, CORS, express-rate-limit
Configuration	dotenv
Backend testing	Vitest, Supertest, mongodb-memory-server
Frontend testing	Vitest, React Testing Library
Frontend deployment	Vercel
Backend deployment	Render
Database hosting	MongoDB Atlas
AI-assisted development	Code0 VS Code extension


5. Three-Tier Architecture
HireFlow separates presentation, application processing, and data persistence into three layers.
5.1 Architecture Diagram
```mermaid
flowchart TB
    subgraph Client["Tier 1: Client Layer - React + Vite"]
        UI["Pages and Role Dashboards"]
        Context["AuthContext and ToastContext"]
        Axios["Centralized Axios Client"]
        UI --> Context
        Context --> Axios
    end

    subgraph Server["Tier 2: Application Layer - Node.js + Express"]
        Routes["REST API Routes"]
        Middleware["JWT Authentication, RBAC, Rate Limiting and Validation"]
        Controllers["Controllers"]
        Services["Services and Business Logic"]
        Models["Mongoose Models"]
        Routes --> Middleware
        Middleware --> Controllers
        Controllers --> Services
        Services --> Models
    end

    subgraph Database["Tier 3: Database Layer"]
        Mongo[("MongoDB Atlas Collections")]
    end

    Axios -->|"HTTP / JSON + Bearer JWT"| Routes
    Models -->|"Mongoose ODM"| Mongo
    Mongo -->|"Query Results"| Models
    Models --> Services
    Services --> Controllers
    Controllers -->|"JSON API Response"| Axios
```
5.2 Tier 1 – Client Layer
The client layer is developed using React and Vite.

Responsibilities:
- Display application pages and dashboards.
- Handle user interactions.
- Manage authentication state.
- Provide role-specific navigation.
- Perform client-side input checks.
- Communicate with backend APIs through Axios.
- Display API responses, errors, and notifications.
5.3 Tier 2 – Application Layer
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
5.4 Tier 3 – Database Layer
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
Why Does React Not Connect Directly to MongoDB?
The React frontend communicates with the Express backend rather than connecting directly to MongoDB. This ensures that:
- Database credentials remain on the server.
- JWT signing secrets are not exposed in frontend bundles.
- Authorization is enforced independently of frontend UI restrictions.
- Business logic and ownership checks are performed on the server.
- Database operations are not directly exposed to browser clients.
6. Project Structure
The repository separates the frontend and backend applications.
hireflow-frontend/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/             # Centralized Axios configuration
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # AuthContext and ToastContext
│   │   ├── dashboards/
│   │   │   ├── applicant/
│   │   │   ├── recruiter/
│   │   │   └── admin/
│   │   ├── layouts/         # Main and dashboard layouts
│   │   ├── pages/           # Public and shared pages
│   │   ├── routes/          # Application routes
│   │   ├── services/        # Frontend API service modules
│   │   └── tests/           # Frontend tests
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/              # Database and environment config
│   ├── controllers/         # Express request handlers
│   ├── middleware/          # Auth, validation and error handling
│   ├── models/              # Mongoose schemas
│   ├── routes/              # Express route modules
│   ├── services/            # Business logic and database queries
│   ├── tests/               # API integration tests
│   ├── utils/               # Shared utilities
│   ├── validators/          # Request validation schemas
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── HireFlow.postman_collection.json
│   ├── architecture.md
│   ├── api-documentation.md
│   ├── database-design.md
│   └── Screenshot 2026-12-11 075125.png
│       ... additional application screenshots
│
├── .gitignore
└── README.md
7. Database Design
HireFlow uses MongoDB Atlas with Mongoose ODM to manage application data.

Core entities include:
Entity	Purpose
User	Applicant, recruiter, and administrator account information
Job	Job descriptions, requirements, locations, and posting status
Application	Applicant submissions and recruitment progress
Interview	Interview schedules and related information
Notification	System and recruitment notifications
Follow-up	Recruiter follow-up tasks and statuses
AdminLog	Administrative audit records


Mongoose models define data structures, validation rules, references, and database indexes used by the application.
Database Documentation
- [Database Design](./docs/database-design.md)
- [Architecture Documentation](./docs/architecture.md)
8. Authentication and Authorization
HireFlow uses JWT-based authentication and role-based authorization.
8.1 User Registration
- Users can register as applicants or recruiters.
- Public registration does not allow users to create administrator accounts.
- Passwords are hashed using bcryptjs before storage.
- Registration inputs are validated on the backend.
8.2 User Login
- Users authenticate using their registered credentials.
- The server verifies the password hash.
- A JWT is issued after successful authentication.
- Authenticated requests include the token in the Authorization header.
8.3 JWT Authentication
Protected backend routes use authentication middleware to verify the supplied token.

Example request header:
Authorization: Bearer <JWT_TOKEN>
The server verifies the token and checks whether the associated account is active.
8.4 Role-Based Access Control
HireFlow supports three roles:
- applicant
- recruiter
- admin
Each role has access only to the resources and operations permitted for that role.
8.5 Resource Ownership
The backend performs ownership checks before allowing access to protected resources.

Examples:
- Recruiters can manage their own job postings.
- Applicants can manage their own applications.
- Users cannot modify another user's private information without permission.
- Administrative operations use dedicated administrator authorization.
8.6 Password Security
- Passwords are hashed using bcryptjs.
- Password hashes are excluded from default database queries where configured.
- Password reset tokens are generated using cryptographically secure randomness.
- Reset tokens are stored as SHA-256 hashes.
- Reset tokens expire after 30 minutes.
- Tokens are invalidated after successful use.
- Production password reset requires an SMTP/email provider to deliver reset links.
9. Backend Security and Validation
The backend uses multiple layers of protection.
Security measure	Purpose
JWT authentication	Verifies authenticated users
Role-based authorization	Restricts operations by user role
Ownership checks	Prevents unauthorized access to another user's resources
bcryptjs	Secure password hashing
express-validator	Validates incoming request data
Helmet	Adds security-related HTTP headers
CORS	Controls permitted cross-origin requests
express-rate-limit	Helps limit repeated requests
Centralized error handling	Provides consistent error responses
Mongoose validation	Enforces model-level data rules


Additional Security Improvements
The backend review and subsequent fixes addressed access-control scenarios including:
- Public users cannot access draft job details.
- Public job listings do not expose draft postings.
- Recruiters cannot use another recruiter's identity to access private job records.
- Administrator access is separated from recruiter-scoped operations.
- Password reset functionality uses hashed, time-limited tokens.
- Regression tests cover important authorization scenarios.
10. API Documentation
HireFlow uses RESTful APIs for communication between the frontend and backend.

The backend follows this request flow:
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
API Reference
- [Complete API Documentation](./docs/api-documentation.md)
- [Postman Collection](./docs/HireFlow.postman_collection.json)
The Postman collection can be imported into Postman to explore and test the documented API requests.
11. Installation and Environment Setup
Follow these steps to run HireFlow locally.
Prerequisites
Install:
- Node.js 18 or later.
- npm.
- Git.
- MongoDB Atlas account or a local MongoDB instance.
- Visual Studio Code or another code editor.
Step 1 – Clone the Repository
git clone https://github.com/2300030965/hireflow-frontend.git
cd hireflow-frontend
Step 2 – Configure MongoDB Atlas
1. Create a MongoDB Atlas account.
2. Create a cluster.
3. Create a database user.
4. Configure Network Access.
5. Copy your MongoDB connection string.
6. Use the connection string in the backend environment configuration.
Example connection string:
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hireflow
Replace the placeholders with your actual database credentials.
Step 3 – Configure the Backend
Open a terminal:
cd server
npm install
Create the environment file:
cp .env.example .env
On Windows PowerShell:
Copy-Item .env.example .env
Configure the backend environment variables in server/.env:
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/hireflow?retryWrites=true&w=majority
JWT_SECRET=your_long_random_secret_at_least_32_characters
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
Use your own strong JWT secret and MongoDB credentials. Never commit .env files or publish credentials in GitHub.
Step 4 – Configure the Frontend
Open another terminal:
cd client
npm install
Create the frontend environment file:
cp .env.example .env
On Windows PowerShell:
Copy-Item .env.example .env
Configure client/.env:
VITE_API_BASE_URL=http://localhost:5000/api
This variable tells the React frontend where to send API requests.
12. Environment Variables
Environment variables configure application behavior without hardcoding sensitive information.
Backend Variables
Variable	Description
PORT	Express server port
MONGODB_URI	MongoDB connection string
JWT_SECRET	Secret used to sign and verify JWTs
JWT_EXPIRES_IN	JWT expiration duration
CLIENT_URL	Allowed frontend origin
NODE_ENV	Application environment
PASSWORD_RESET_URL	Frontend password-reset page URL
SMTP_HOST	SMTP server hostname
SMTP_PORT	SMTP server port
SMTP_SECURE	SMTP secure connection setting
SMTP_USER	SMTP authentication username
SMTP_PASSWORD	SMTP authentication password
SMTP_FROM	Sender email address


SMTP variables are needed when production password-reset emails are enabled. Configure them using a valid email provider.
Frontend Variables
Variable	Description
VITE_API_BASE_URL	Base URL of the backend API


Security note: Frontend variables prefixed with VITE_ are exposed to browser code. Never put database credentials, JWT signing secrets, or SMTP passwords in frontend environment variables.

13. Running the Application
Run the backend and frontend in separate terminals.
Start the Backend
From the server directory:
npm run dev
The backend should run on:
http://localhost:5000
Start the Frontend
From the client directory:
npm run dev
The Vite development server should run on:
http://localhost:5173
Open the Application
Visit:
http://localhost:5173
The frontend communicates with the backend, which connects to MongoDB Atlas.
14. Testing
HireFlow includes backend integration tests and frontend component/integration tests.
14.1 Backend Tests
Technologies:
- Vitest
- Supertest
- mongodb-memory-server
Run:
cd server
npm test
The backend tests cover important API workflows, including:
- User registration and login.
- Duplicate email prevention.
- Role-based access control.
- Job creation and management.
- Job ownership and visibility.
- Application submission and duplicate prevention.
- Application status updates.
- Interview scheduling.
- Follow-up tasks.
- Notifications.
- Administrative operations.
- Password reset token behavior.
14.2 Frontend Tests
Technologies:
- Vitest
- React Testing Library
- jsdom
Run:
cd client
npm test
The frontend test suite covers:
- HomePage rendering and featured job loading.
- Protected route redirects.
- Login validation and authentication.
- Registration validation.
- Job search and filtering.
- About and Contact page rendering.
14.3 Recorded Test Results
The latest recorded development verification reported:
Test suite	Passed	Failed
Backend	8	0
Frontend	6	0
Total	14	0


These are the recorded test counts from the development verification. Run both commands again after subsequent code changes to confirm the current state.
14.4 Production Build Verification
To verify that the frontend can be built:
cd client
npm run build
A successful build confirms that Vite can compile the frontend for production.
15. Deployment
HireFlow is deployed using separate hosting services for the frontend and backend.
Frontend – Vercel
The React application is hosted on Vercel.

Deployment configuration:
1. Connect the GitHub repository.
2. Select the frontend project/root directory (client, if configured as a separate project).
3. Configure the frontend build command.
4. Configure the output directory.
5. Set VITE_API_BASE_URL to the deployed backend API URL.
6. Deploy the application.
Frontend environment variable:
VITE_API_BASE_URL=https://hireflow-w14f.onrender.com/api
Live frontend: https://hireflow-frontend-kappa.vercel.app/
Backend – Render
The Express application is hosted on Render.

Deployment configuration:
1. Connect the GitHub repository.
2. Set the backend root directory to server, if using a monorepo configuration.
3. Configure the Node runtime.
4. Configure the install and start commands based on the backend package scripts.
5. Add backend environment variables.
6. Deploy the web service.
Example backend environment configuration:
NODE_ENV=production
MONGODB_URI=<your_mongodb_atlas_connection_string>
JWT_SECRET=<your_strong_random_secret>
JWT_EXPIRES_IN=7d
CLIENT_URL=https://hireflow-frontend-kappa.vercel.app
Configure SMTP and password-reset variables if production email functionality is enabled.

Live backend: https://hireflow-w14f.onrender.com/
Database – MongoDB Atlas
MongoDB Atlas provides the cloud-hosted database. The backend connects to Atlas using the MONGODB_URI environment variable.
Deployment Communication Diagram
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
16. Code0 AI-Assisted Development Experience
Code0, a VS Code extension, was used during the assessment to assist with reviewing, analyzing, debugging, and improving selected parts of the existing HireFlow project.

The application was initially developed independently. Code0 was subsequently used for targeted code reviews, debugging, and improvements.

The recommendations were reviewed against the source code, and relevant changes were checked through code inspection and test execution.
Activity 1 – Application Architecture Review
Tool: Code0 – Code-Zero Agent

Task: Reviewed the existing HireFlow application architecture and examined the separation between frontend, backend, routes, controllers, services, middleware, and database models.

How Code0 helped:
- Analyzed the project folder structure.
- Reviewed the three-tier architecture.
- Examined the separation of responsibilities.
- Identified areas where maintainability could be improved.
- Suggested improvements to the organization of application logic.
Independent verification: Reviewed the existing source files and compared the suggestions with the actual project structure.

Outcome: Gained a clearer understanding of the architecture and identified areas for maintainability improvements.

Modification: Review activity; no application files were changed during this review.
Activity 2 – Frontend Code Review
Tool: Code0 – Code-Zero Agent

Task: Reviewed the React frontend, routing, authentication context, API communication, page components, and protected routes.

How Code0 helped:
- Examined React component organization.
- Reviewed frontend routing.
- Checked authentication state handling.
- Analyzed API service organization.
- Reviewed protected route behavior.
- Identified opportunities to improve validation and error handling.
Independent verification: Inspected the relevant frontend components and verified the corresponding application flows.

Outcome: Identified frontend improvements and clarified how authentication and API communication work across the application.

Modification: Review activity; no application files were changed during this review.
Activity 3 – Backend Security Review and Improvements
Tool: Code0 – Code-Zero Agent

Task: Reviewed the Node.js and Express backend, including routes, controllers, middleware, authentication, authorization, request validation, and error handling.

How Code0 helped:
- Analyzed authentication and authorization middleware.
- Reviewed role-based access restrictions.
- Examined resource ownership checks.
- Identified access-control issues involving draft job visibility.
- Reviewed recruiter-scoped and administrator operations.
- Assisted with backend security improvements.
Independent verification: Reviewed the updated backend service logic and API tests, including access-control scenarios.

Outcome: Improved authorization behavior and strengthened protection for job records and role-specific operations.

Modification: Backend security-related code and regression tests were updated.
Activity 4 – MongoDB and Mongoose Review
Tool: Code0 – Code-Zero Agent

Task: Reviewed the MongoDB and Mongoose database layer, including schemas, references, queries, validation, and data-handling operations.

How Code0 helped:
- Examined Mongoose models and relationships.
- Reviewed database query patterns.
- Identified potential data-integrity concerns.
- Reviewed how backend services interact with models.
- Suggested improvements to database access and validation.
Independent verification: Inspected the relevant models and service methods to understand how database operations were implemented.

Outcome: Improved understanding of database relationships, data validation, and the responsibilities of the Mongoose layer.

Modification: Review activity; changes were made only where separately implemented and verified.
Activity 5 – Testing and Debugging Review
Tool: Code0 – Code-Zero Agent

Task: Reviewed existing HireFlow frontend and backend testing infrastructure, authentication workflows, API endpoints, MongoDB operations, and error-handling coverage.

How Code0 helped:
- Identified frontend and backend testing frameworks.
- Reviewed authentication and authorization test coverage.
- Analyzed job, application, saved-job, interview, and follow-up workflows.
- Identified missing validation and error-handling tests.
- Investigated the frontend Vitest localStorage setup failure.
- Recommended additional unit, integration, and end-to-end tests.
Independent verification: Ran the frontend and backend test suites after correcting the frontend test setup.

Outcome:
- Backend: 8 tests passed.
- Frontend: 6 tests passed.
- Total: 14 tests passed, 0 failed.
Modification: Updated the frontend test setup to expose jsdom localStorage through the test global. No application functionality was changed.

Test execution: Both test suites completed successfully.
Overall Code0 Experience
Code0 was used as a development assistant rather than as a replacement for independent development and verification.

The experience helped with:
- Understanding a multi-layer MERN application.
- Reviewing backend security and access control.
- Identifying frontend testing issues.
- Improving selected backend logic.
- Reviewing database operations.
- Adding or checking regression tests.
- Understanding how to verify AI-assisted code changes.
The developer reviewed the relevant changes and used test execution to verify the behavior of the affected areas.
17. Screenshots and Demonstration
The following screenshots are stored in the repository's docs/ directory. They are embedded directly below so that reviewers can view the application interface from the GitHub README without downloading the images.
Application Screenshots
<p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075125.png" alt="HireFlow application screenshot 1" width="850">
  <br>
  <em>HireFlow application – Screenshot 1</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075141.png" alt="HireFlow application screenshot 2" width="850">
  <br>
  <em>HireFlow application – Screenshot 2</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075149.png" alt="HireFlow application screenshot 3" width="850">
  <br>
  <em>HireFlow application – Screenshot 3</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075157.png" alt="HireFlow application screenshot 4" width="850">
  <br>
  <em>HireFlow application – Screenshot 4</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075204.png" alt="HireFlow application screenshot 5" width="850">
  <br>
  <em>HireFlow application – Screenshot 5</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075225.png" alt="HireFlow application screenshot 6" width="850">
  <br>
  <em>HireFlow application – Screenshot 6</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075234.png" alt="HireFlow application screenshot 7" width="850">
  <br>
  <em>HireFlow application – Screenshot 7</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075244.png" alt="HireFlow application screenshot 8" width="850">
  <br>
  <em>HireFlow application – Screenshot 8</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075254.png" alt="HireFlow application screenshot 9" width="850">
  <br>
  <em>HireFlow application – Screenshot 9</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075304.png" alt="HireFlow application screenshot 10" width="850">
  <br>
  <em>HireFlow application – Screenshot 10</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075327.png" alt="HireFlow application screenshot 11" width="850">
  <br>
  <em>HireFlow application – Screenshot 11</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075335.png" alt="HireFlow application screenshot 12" width="850">
  <br>
  <em>HireFlow application – Screenshot 12</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075343.png" alt="HireFlow application screenshot 13" width="850">
  <br>
  <em>HireFlow application – Screenshot 13</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075354.png" alt="HireFlow application screenshot 14" width="850">
  <br>
  <em>HireFlow application – Screenshot 14</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075403.png" alt="HireFlow application screenshot 15" width="850">
  <br>
  <em>HireFlow application – Screenshot 15</em>
</p><p align="center">
  <img src="./docs/Screenshot%202026-12-11%20075411.png" alt="HireFlow application screenshot 16" width="850">
  <br>
  <em>HireFlow application – Screenshot 16</em>
</p>Live Demonstration
- Live application: Open HireFlow
- GitHub repository: View source code
18. Known Limitations
The current version of HireFlow has limitations that can be addressed in future development.
1. Resume storage: Resumes and portfolios are submitted as external URLs rather than uploaded as binary files to dedicated object storage.
2. Production email configuration: Password reset email delivery requires a configured SMTP/email provider.
3. Real-time communication: Notifications are handled through the existing application workflow rather than a full real-time messaging system.
4. Automated reminders: Automated email reminders for interviews and overdue follow-ups can be added.
5. Expanded test coverage: Additional end-to-end tests and broader edge-case coverage can further strengthen the application.
19. Future Enhancements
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
20. Security Best Practices
When running or deploying HireFlow:
- Never commit .env files.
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
21. Learning Outcomes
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
22. Author and Project Information
Field	Details
Project	HireFlow – Recruitment & Internship Management Platform
Developer	Pasupuleti Vamshi Karthik
Institution	Koneru Lakshmaiah Education Foundation (KLU)
Branch	Computer Science and Engineering
Project type	Full-Stack Web Application
Technology	MERN Stack
Development tools	Visual Studio Code, Git, GitHub, Code0
Deployment	Vercel, Render, MongoDB Atlas


23. Conclusion
HireFlow demonstrates a full-stack recruitment and internship management workflow using the MERN stack.

It brings applicants, recruiters, and administrators into a centralized platform with role-specific functionality, authentication, authorization, job management, application tracking, interview scheduling, notifications, and administrative oversight.

The project emphasizes modular architecture, backend validation, data integrity, security, testing, and cloud deployment.

Through the development and improvement process, practical experience was gained in building, testing, debugging, reviewing, and deploying a full-stack web application.
<p align="center">
  <strong>HireFlow – Simplifying Recruitment, Connecting Opportunities.</strong>
</p><p align="center">
  <a href="https://hireflow-frontend-kappa.vercel.app/">Live Application</a> ·
  <a href="https://github.com/2300030965/hireflow-frontend">GitHub Repository</a>
</p>
