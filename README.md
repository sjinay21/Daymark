# Daymark — Task & Daily Work Tracker

Daymark is a full-stack Task & Daily Work Tracker built with **Next.js (App Router)**, **Tailwind CSS**, **Express.js**, and **MongoDB**. It provides personal user accounts secured with HTTP-only JWT cookies, task CRUD with search and filtering, and live dashboard statistics.

---

## Features

- **Authentication & Account Management**
  - User registration, login, and logout backed by MongoDB, `bcryptjs`, and JWT in HTTP-only cookies.
  - Protected routes (`/dashboard`, `/settings`) verified through `/api/auth/me`.
  - Authenticated users are redirected away from `/` to `/dashboard` until they log out.
  - Account settings to update display name, email address, and password.
  - Logout confirmation dialog before ending the session.
- **Task Management & Dashboard**
  - Summary cards for **Total**, **Pending**, **In Progress**, and **Completed** tasks from MongoDB.
  - Create, edit, and delete tasks with confirmation (`title`, `description`, `priority`: `Low` / `Medium` / `High`, `status`: `Pending` / `In Progress` / `Completed`, and `dueDate`).
  - Debounced title search combined with backend `status` and `priority` filtering.
  - Toast notifications (`react-hot-toast`), Material UI loaders (`CircularProgress` & `Skeleton`), and scroll transitions (`Fade` & `Grow`).
  - Custom `404` page with **Go to Dashboard** (when logged in) or **Go to Home Page** (when logged out).

---

## Tech Stack

### Frontend (`client/`)
- Next.js 16 (App Router, JavaScript)
- React 19
- Tailwind CSS 4
- Material UI (`@mui/material`, `@mui/icons-material`)
- Yup (client-side validation)
- `react-hot-toast` (notifications)

### Backend (`server/`)
- Node.js & Express 5 (ES Modules)
- MongoDB & Mongoose
- `jsonwebtoken` & `cookie-parser` (HTTP-only cookie auth)
- `bcryptjs` (password hashing)
- Joi (request validation)
- `cors` & `dotenv`

---

## Project Structure

```text
Daymark/
├── client/                     # Next.js frontend
│   ├── public/                 # Static assets (logo.png, image.png)
│   └── src/
│       ├── app/                # App Router pages (/, /login, /register, /dashboard, /settings, not-found)
│       ├── components/         # Reusable UI, layout, home, dashboard, task components & Yup schemas
│       ├── constants/          # Task priorities and statuses
│       ├── hooks/              # useNavigation, useTaskFilters
│       ├── lib/                # Date formatting helpers
│       └── services/           # apiClient, authService, taskService
├── server/                     # Express + MongoDB backend (MVC + Service Layer)
│   ├── config/                 # MongoDB connection
│   ├── controllers/            # Auth, Task, Dashboard request handlers
│   ├── middleware/             # JWT auth and Joi validation middleware
│   ├── models/                 # User and Task Mongoose schemas
│   ├── routes/                 # /api/auth, /api/tasks, /api/dashboard
│   ├── schema/                 # Joi validation schemas
│   ├── services/               # Auth, Task, Dashboard business logic
│   └── server.js               # Express entry point
└── README.md
```

---

## Local Setup

### Prerequisites
- Node.js installed
- Local MongoDB running (`mongodb://127.0.0.1:27017`) or MongoDB Atlas URI

### 1. Backend Setup (`server/`)

```powershell
cd server
npm install
```

Create `server/.env` using `server/.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/daymark
CLIENT_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Start the backend server:

```powershell
npm run dev
```

### 2. Frontend Setup (`client/`)

```powershell
cd client
npm install
```

Create `client/.env` using `client/.env.example`:

```env
BACKEND_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```powershell
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## API Endpoints

### Auth (`/api/auth`)
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Authenticate user and set HTTP-only JWT cookie
- `POST /api/auth/logout` — Clear authentication cookie
- `GET /api/auth/me` — Get current authenticated user
- `PUT /api/auth/profile` — Update user name and/or email
- `PUT /api/auth/password` — Update user password

### Tasks (`/api/tasks`) *(Protected)*
- `GET /api/tasks` — List user's tasks (supports `search`, `status`, `priority` query parameters)
- `POST /api/tasks` — Create a new task
- `PUT /api/tasks/:id` — Update an existing task belonging to the user
- `DELETE /api/tasks/:id` — Delete a task belonging to the user

### Dashboard (`/api/dashboard`) *(Protected)*
- `GET /api/dashboard/stats` — Get user's `total`, `pending`, `inProgress`, and `completed` task counts
