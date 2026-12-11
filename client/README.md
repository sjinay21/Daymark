# Daymark — Frontend (`client/`)

This directory contains the **Next.js (App Router)** frontend for the Daymark Task & Daily Work Tracker.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, JavaScript)
- **UI Library:** React 19
- **Styling:** Tailwind CSS 4 & Google Font (`Inter` via `next/font/google`)
- **Components & Icons:** Material UI (`@mui/material`, `@mui/icons-material`)
- **Form Validation:** Yup
- **Notifications:** `react-hot-toast`

---

## Application Routes

| Route | Purpose |
|---|---|
| `/` | Landing page (redirects logged-in users to `/dashboard`) |
| `/about` | Overview of Daymark and its design principles |
| `/guide` | Step-by-step usage guide for tasks, priorities, and statuses |
| `/login` | User sign-in page |
| `/register` | User registration page |
| `/dashboard` | Protected task dashboard, stats, search/filters, and task CRUD |
| `/settings` | Protected account settings (update name, email, and password) |
| `*` (`not-found.jsx`) | Custom 404 page linking to `/dashboard` (logged in) or `/` (logged out) |

---

## Folder Structure

```text
client/
├── public/
│   ├── image.png              # Hero dashboard preview image
│   └── logo.png               # Daymark brand icon
└── src/
    ├── app/                   # App Router pages, layout.jsx, globals.css, not-found.jsx
    ├── components/
    │   ├── dashboard/         # StatsCards
    │   ├── home/              # Hero, Features, TaskGuide, HowItWorks, CallToAction, ScrollReveal
    │   ├── layout/            # Navbar, DashboardNavbar, Footer, Sidebar
    │   ├── schema/            # Yup validation schemas
    │   ├── tasks/             # TaskFilters, TaskList, TaskModal
    │   └── ui/                # Badge, Button, ConfirmDialog, EmptyState, Input, Loader, Logo, Select, Textarea, Toast
    ├── constants/             # Task priorities and statuses
    ├── hooks/                 # useNavigation, useTaskFilters
    └── lib/                   # Date formatting utilities and backend API helpers (api.js)
```

---

## Environment Setup

Create `client/.env` using `client/.env.example`:

```env
BACKEND_API_URL=http://localhost:5000/api
```

Make sure the Express backend in `../server/` is running so API requests and HTTP-only cookie authentication work.

---

## Scripts

```powershell
cd client
npm install
npm run dev      # Start development server at http://localhost:3000
npm run lint     # Run ESLint
npm run build    # Create production build
npm run start    # Start production server
```
