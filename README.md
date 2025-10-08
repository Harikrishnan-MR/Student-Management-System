# Student Management System

A full-stack Student Management System built with a Spring Boot backend and a Vite + React frontend.

This README documents the project's structure, how to run it locally, the environment variables required, deployment guidance (Netlify for frontend), CORS configuration, troubleshooting tips, and next steps.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Repository Structure](#repository-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
  - [Backend](#backend-env)
  - [Frontend](#frontend-env)
- [Local Development (Quick Start)](#local-development-quick-start)
  - [Start Backend (Windows PowerShell)](#start-backend-windows-powershell)
  - [Start Frontend (Windows PowerShell)](#start-frontend-windows-powershell)
- [Build & Production](#build--production)
  - [Build Backend (jar)](#build-backend-jar)
  - [Build Frontend (Vite)](#build-frontend-vite)
- [Deployment (Netlify + Hosted Backend)](#deployment-netlify--hosted-backend)
- [CORS, Cookies & Sessions](#cors-cookies--sessions)
- [API Endpoints (overview)](#api-endpoints-overview)
- [Styling & Responsiveness](#styling--responsiveness)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

This project is a Student Management System consisting of:
- Backend: Spring Boot (Java) application that exposes REST endpoints for authentication and student CRUD operations.
- Frontend: React (Vite) single-page app with client-side routing and pages for Login, Register, Dashboard, Students list, Student details and Student form.

The frontend and backend communicate via REST API. The frontend uses environment variables prefixed with `VITE_` which are compiled into the client at build time.

## Repository Structure

Top-level (important folders):

```
Backend/
  ├─ pom.xml, mvnw, Dockerfile
  └─ src/main/java/... (controllers, services, models)
  └─ src/main/resources/application.properties

Frontend/
  ├─ package.json
  ├─ netlify.toml
  ├─ public/_redirects
  └─ src/
     ├─ pages/ (Login, Register, Dashboard, Students, StudentForm, StudentDetails, ...)
     ├─ components/ (Header, Navbar, Footer, ProtectedRoute)
     ├─ services/api.js
     └─ styles/
```

## Prerequisites

- Node.js (recommended LTS, e.g. 18+)
- npm (comes with Node)
- Java 17+ (or the version your Spring Boot app targets)
- Maven (the repo includes the mvnw wrapper so Maven installed is optional)
- Git (for repo operations)

## Environment Variables

There are two groups of environment variables — backend and frontend.

### Backend env

Set these in your host (Render/Heroku/Heroku-like) or locally when running the backend.

- `DB_HOST` — JDBC URL of the MySQL database
- `DB_USER` — DB username
- `DB_PASSWORD` — DB password
- `FRONTEND_URL` — (Important) comma-separated allowed frontend origins for CORS. Example:
  - `https://studmgmtsys.netlify.app,http://localhost:5173`
  This variable is used by the backend to configure allowed CORS origins at runtime.

### Frontend env

Create a `.env` in the `Frontend` folder (not committed) or configure these variables on Netlify (Site > Build & deploy > Environment):

- `VITE_API_URL` — Base URL of the backend API (example: `https://student-management-backend-1-ijlo.onrender.com`)
- `VITE_LINKEDIN_URL`, `VITE_PHONE_NUMBER`, `VITE_EMAIL`, `VITE_GITHUB_URL`, `VITE_LEETCODE_URL` — optional social/contact links used in the `Footer`.

Example `.env` (Frontend/.env):

```
VITE_API_URL=https://student-management-backend-1-ijlo.onrender.com
VITE_LINKEDIN_URL=https://www.linkedin.com/in/harikrishnanmr/
VITE_PHONE_NUMBER=9384833346
VITE_EMAIL=mrharikrishnan1216@gmail.com
VITE_GITHUB_URL=https://github.com/Harikrishnan-MR
VITE_LEETCODE_URL=https://leetcode.com/u/MzR5ow9TVs/
```

> Note: Vite embeds `VITE_` variables at build time. When deploying a built app to Netlify, set these env vars in Netlify UI so they are included during the build step.

## Local Development (Quick Start)

Open two terminals (or use tabs): one for backend, one for frontend.

### Start Backend (Windows PowerShell)

1. Ensure backend env vars for DB and FRONTEND_URL are set. Example (PowerShell, current session):

```powershell
# from repo root
cd "E:\project\Final-student management system\Backend"
# Example (for test/local only) set FRONTEND_URL and DB values in the environment for the session
$env:FRONTEND_URL = "http://localhost:5173"
$env:DB_HOST = "jdbc:mysql://localhost:3306/yourdb"
$env:DB_USER = "dbuser"
$env:DB_PASSWORD = "dbpass"

# run with the mvnw wrapper
.\mvnw.cmd spring-boot:run
```

2. The backend runs on port `8080` by default (as configured in `application.properties`).

### Start Frontend (Windows PowerShell)

```powershell
cd "E:\project\Final-student management system\Frontend"
# Install dependencies once
npm install
# Start dev server (Vite)
npm run dev
```

- The frontend dev server typically runs on `http://localhost:5173`.
- Make sure `VITE_API_URL` is set in `Frontend/.env` during development (or the default fallback `http://localhost:8080` will be used).

## Build & Production

### Build Backend (jar)

```powershell
cd "E:\project\Final-student management system\Backend"
.\mvnw.cmd clean package
# run the jar
java -jar target/*.jar
```

### Build Frontend (Vite)

```powershell
cd "E:\project\Final-student management system\Frontend"
npm run build
# output will be in 'dist' ready to serve (Netlify, static hosting)
```

## Deployment (Netlify + Hosted Backend)

Frontend:
- Connect the repository to Netlify and set the following build settings:
  - Base directory: `Frontend`
  - Build command: `npm run build`
  - Publish directory: `dist`
- Set the `VITE_` environment variables in Netlify's Site settings (Build & deploy → Environment). Vite needs them at build time.
- Ensure `Frontend/public/_redirects` exists (it does in this repo). It contains `/* /index.html 200` which instructs Netlify to serve `index.html` for SPA routes.

Backend:
- Deploy to your chosen host (Render, Heroku, etc.). Set these environment variables on the host:
  - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `FRONTEND_URL`
  - Example for `FRONTEND_URL`: `https://studmgmtsys.netlify.app,http://localhost:5173` (comma-separated)
- After making changes to CORS config or application.properties, redeploy so the new config is active.

### Deploying the Backend to Render (Docker)

This repo includes a Dockerfile for the backend so you can deploy it on Render using Docker:

1. Push your repository to GitHub (or Git provider) if not already pushed.
2. In Render dashboard, create a new **Web Service** and choose **Docker** as the environment.
3. Connect your Git repository and select the branch to deploy.
4. Set the build command and start command if required by Render, or let Render build from the Dockerfile (recommended).
5. Add the following environment variables in Render's service settings:
   - `DB_HOST` (JDBC URL)
   - `DB_USER`
   - `DB_PASSWORD`
   - `FRONTEND_URL` — e.g. `https://studmgmtsys.netlify.app,http://localhost:5173`

Render will build the Docker image using the `Backend/Dockerfile` and run your Spring Boot app. After deployment, Render will provide a public URL. Use that URL as `VITE_API_URL` in Netlify.

Verification & troubleshooting on Render
- After deploy, check the Render service logs for any build/runtime errors.
- Confirm CORS headers by running from your machine:

```powershell
curl -i -X OPTIONS "https://<your-backend-url>/auth/register" `
  -H "Origin: https://studmgmtsys.netlify.app" `
  -H "Access-Control-Request-Method: POST"
```

You should see `Access-Control-Allow-Origin: https://studmgmtsys.netlify.app` (or the origin you configured) in the response headers.


## CORS, Cookies & Sessions

- The backend reads `cors.allowed.origins` from `application.properties`, which in turn can reference the environment variable `FRONTEND_URL`. Example in `application.properties`:

```
cors.allowed.origins=${FRONTEND_URL}
```

- If you use cookie-based sessions from the browser (`withCredentials: true` in frontend axios), the backend must:
  - Allow credentials (`Access-Control-Allow-Credentials: true`) — this repo's CORS config sets `.allowCredentials(true)`.
  - Return an `Access-Control-Allow-Origin` header that exactly matches the request's Origin (browsers reject `*` when credentials are sent).

- Troubleshooting tip for CORS: if the browser console shows `No 'Access-Control-Allow-Origin' header`, ensure `FRONTEND_URL` is set on the backend host and that the backend has been restarted/redeployed.

## API Endpoints (overview)

Here are the main endpoints used by the frontend (see `Backend/src/.../controller` for details):

- Authentication (`/auth`)
  - `POST /auth/register` — register a new user
  - `POST /auth/login` — login
  - `POST /auth/logout` — logout
  - `GET /auth/status` — check session authentication
  - `POST /auth/reset-password` — reset password

- Students (`/students`)
  - `GET /students` — list students
  - `GET /students/{id}` — get student by id
  - `POST /students` — add student
  - `PUT /students/{id}` — update student
  - `DELETE /students/{id}` — delete student

## Styling & Responsiveness

- CSS lives in `Frontend/src/styles`. The app includes responsive CSS breakpoints for most pages (login, register, students table, student form, etc.).
- Navbar supports a responsive behavior (hamburger/mobile stacking).

## Troubleshooting (common issues)

1. Frontend shows `404` on reload (Netlify):
   - Make sure `Frontend/public/_redirects` contains `/* /index.html 200` and that your Netlify build publishes the `dist` folder from the `Frontend` base directory.

2. API calls blocked by CORS:
   - Ensure `FRONTEND_URL` on the backend includes the exact origin of the frontend (e.g., `https://studmgmtsys.netlify.app`) and restart the backend.
   - Confirm `VITE_API_URL` on the frontend points to the backend URL.

3. npm dev server errors:
   - If you accidentally run `npm run dev` from the repo root, change directory to `Frontend` and run it there.
   - If node modules are missing: `npm install` in `Frontend` first.

4. Git commit/push issues:
   - If Git complains about user identity set it with:
     ```powershell
     git config --global user.email "you@example.com"
     git config --global user.name "Your Name"
     ```

## Contributing

- Fork the repo, create a feature branch, and open a pull request.
- Keep UI and UX consistent; follow existing CSS patterns. Include tests for new behavior when appropriate.

## Next steps / Improvements

- Add automated tests (Jest + React Testing Library for frontend; JUnit for backend).
- Add CI (GitHub Actions) to run tests and build both apps on push.
- Consider switching to token-based auth (JWT) if a stateless API is preferred over session cookies.
- Add stricter input validation and server-side pagination for students list.

---

If you'd like, I can:
- Add a short `DEPLOY.md` describing the exact steps for Netlify and your chosen backend host (Render/Heroku) with copy-paste commands.
- Add a checklist/prerelease script to verify required env vars are set before starting.

Would you like me to add either of those now? 

---

*Happy coding!*