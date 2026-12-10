# HireFlow Three-Tier Architecture

HireFlow separates presentation, business logic, and data persistence into three independent layers:

1. **Client Layer (`client/`)** — React 18, Vite, Tailwind CSS, React Router DOM, Axios, Context API, and Lucide React.
2. **Server Layer (`server/`)** — Node.js, Express.js, JWT authentication, bcryptjs hashing, express-validator, Helmet, CORS, and rate limiting.
3. **Database Layer (`MongoDB Atlas`)** — Managed MongoDB database accessed exclusively through Mongoose ODM schemas and indexes on the server.

## Why the Client Never Connects Directly to MongoDB

- **Credential Protection:** Database connection strings (`MONGODB_URI`) and signing keys (`JWT_SECRET`) must never be bundled into browser JavaScript where any user can inspect them.
- **Authorization & Ownership:** Role-based access control (`applicant`, `recruiter`, `admin`) and record ownership checks (e.g., ensuring a recruiter can only edit their own jobs or applications) cannot be enforced securely in client-side code.
- **Validation & Integrity:** The Express server validates payloads with `express-validator`, hashes passwords with `bcryptjs`, prevents duplicate applications, and writes immutable `AdminLog` audit entries.

## Communication Flow

```mermaid
flowchart LR
  User["User Action (Browser)"] --> React["React Component + Context"]
  React --> Axios["Axios Client (JWT Bearer Header)"]
  Axios --> Express["Express Router"]
  Express --> Auth["Auth & RBAC Middleware"]
  Auth --> Valid["express-validator Middleware"]
  Valid --> Ctrl["Controller"]
  Ctrl --> Svc["Service Layer"]
  Svc --> Model["Mongoose ODM Model"]
  Model --> Mongo[("MongoDB Atlas")]
  Mongo --> Model --> Svc --> Ctrl --> Express --> Axios --> React
```

## Backend Layering

- `routes/`: Maps HTTP endpoints to middleware chains and controller handlers.
- `middleware/`: Authentication (`protect`, `optionalAuth`, `authorize`), validation (`validateRequest`), rate limiting, and centralized error handling.
- `validators/`: `express-validator` rules for every request body and route parameter.
- `controllers/`: Extracts validated inputs, calls services, and formats standard JSON responses (`{ success, message, data, meta }`).
- `services/`: Executes business rules, ownership checks, cross-collection updates (e.g., triggering notifications when interviews are scheduled), and database queries.
- `models/`: Mongoose schemas, validation rules, indexes, and unique compound constraints.
