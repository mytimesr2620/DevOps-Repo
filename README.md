# Employee Service Portal

A complete first-version full-stack Employee Service Portal for employees and admins. Employees can manage leave, IT tickets, HR requests, profile update requests, documents, announcements, holidays, and request tracking. Admins can manage employees, requests, announcements, document records, and holidays.

## Features

- JWT login with bcrypt password hashing
- Employee and admin role-based access
- Employee dashboard with profile summary, leave balance, announcements, holidays, and recent requests
- Employee profile with profile update request workflow
- Leave request system with admin approve/reject comments
- IT support ticket system with status, priority, and admin comments
- HR service request system with admin approval/completion
- Company announcements
- Policies and documents with search and placeholder download URLs
- Holiday calendar in table and calendar-style layout
- Unified My Requests page
- Admin panel for all core modules
- MongoDB through Mongoose
- Mongo Express for database management UI only
- Docker, Docker Compose, GitHub Actions, and GitLab CI support

## Tech Stack

- Frontend: React JS, Vite, Axios, React Router
- Backend: Node.js, Express.js
- Database: MongoDB
- ODM: Mongoose
- Auth: JWT, bcrypt
- DB UI: Mongo Express
- Deployment readiness: Docker, Docker Compose, GitHub Actions, GitLab CI

## Folder Structure

```text
employee-service-portal/
  backend/
    config/ controllers/ middleware/ models/ routes/ seed/
  frontend/
    src/api/ src/components/ src/context/ src/pages/ src/styles/
  .github/workflows/ci-cd.yml
  .gitlab-ci.yml
  docker-compose.yml
```

## Environment Variables

Backend `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employee_service_portal
JWT_SECRET=replace_with_secure_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

Frontend `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Root `.env` can be copied from `.env.example` for Docker Compose values.

## Run Locally Without Docker

Start MongoDB locally first, then:

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the frontend at `http://localhost:5173`. The backend API runs at `http://localhost:5000`.

## Run With Docker Compose

```bash
cp .env.example .env
docker compose up --build
```

URLs:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5001`
- Mongo Express: `http://localhost:8081`

Docker publishes the backend on host port `5001` by default to avoid common conflicts with local services already using `5000`. The backend container still listens internally on port `5000`. To use another host port, set `BACKEND_PORT` in the root `.env`.

To seed the Docker MongoDB database:

```bash
docker compose exec backend npm run seed
```

## Sample Login Credentials

Employee:

- Email: `employee@company.com`
- Password: `employee123`

Admin:

- Email: `admin@company.com`
- Password: `admin123`

## API Overview

Authentication:

- `POST /api/auth/login`
- `GET /api/auth/me`

Employees:

- `GET /api/employees`
- `GET /api/employees/:id`
- `POST /api/employees`
- `PUT /api/employees/:id`
- `PATCH /api/employees/:id/deactivate`

Requests:

- `POST /api/leaves`, `GET /api/leaves/my`, `GET /api/leaves`, `PATCH /api/leaves/:id/status`
- `POST /api/it-tickets`, `GET /api/it-tickets/my`, `GET /api/it-tickets`, `PATCH /api/it-tickets/:id/status`
- `POST /api/hr-requests`, `GET /api/hr-requests/my`, `GET /api/hr-requests`, `PATCH /api/hr-requests/:id/status`
- `POST /api/profile-updates`, `GET /api/profile-updates/my`, `GET /api/profile-updates`, `PATCH /api/profile-updates/:id/status`
- `GET /api/my-requests`

Content:

- `GET/POST/PUT/DELETE /api/announcements`
- `GET/POST/PUT/DELETE /api/documents`
- `GET/POST/PUT/DELETE /api/holidays`

Dashboards:

- `GET /api/dashboard/employee`
- `GET /api/dashboard/admin`

## CI/CD

GitHub Actions is defined in `.github/workflows/ci-cd.yml`. It installs dependencies, checks the backend, builds the frontend, and builds Docker images on pushes or pull requests to `main`.

GitLab CI is defined in `.gitlab-ci.yml` with simple install, build, check, and Docker build stages.

## Push Instructions

```bash
git init
git add .
git commit -m "Initial Employee Service Portal"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

## Future Improvements

- Real file upload and secure object storage for attachments and documents
- Email notifications for request status changes
- Admin handling for profile update requests in a dedicated page
- Pagination and advanced filters for large data sets
- Automated backend integration tests
- Cloud deployment scripts for AWS, Azure, Render, Railway, or a VM
