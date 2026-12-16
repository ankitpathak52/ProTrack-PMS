# ProTrack — Employee Project Management System

A full-stack Project Management System built with **React (Vite)** on the frontend and
**Node.js / Express / MongoDB** on the backend.

This repository includes the original ProTrack application plus the **PMS Enhancement**
assignment: Client Assignment, Team Assignment, and the Planning Module
(`Project → Milestone → Sprint → Task`).

See [`docs/FEATURES.md`](./docs/FEATURES.md) for a detailed description of what was
implemented for the assignment and how it maps to the requirements.

---

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 19, Vite, Redux Toolkit, React Router, Tailwind CSS |
| Backend  | Node.js, Express, MongoDB (Mongoose), Zod validation, JWT auth |

---

## Project Structure

```
Employee Project Management System/
├── backend/
│   └── src/
│       ├── modules/
│       │   ├── auth/
│       │   ├── client/        ← new: client management
│       │   ├── dashboard/
│       │   ├── employee/
│       │   ├── project/       ← extended: client/team/planning
│       │   └── user/
│       ├── middleware/
│       ├── routes/
│       └── ...
└── frontend/
    └── src/
        ├── api/
        ├── components/
        │   ├── modal/         ← Assign Client/Team, Create Milestone/Sprint/Task
        │   └── project/       ← Overview / Team / Planning tabs
        ├── hooks/
        ├── pages/
        │   ├── ProjectDetail.jsx  ← new project detail page
        │   └── TaskOverview.jsx   ← new Task Overview page (full task detail)
        ├── services/
        └── store/
```

---

## Prerequisites

- Node.js >= 18
- A running MongoDB instance (local or Atlas)

---

## 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (or update the existing one) with the following keys:

```env
NODE_ENV=development
PORT=5002

MONGODB_URI=mongodb://127.0.0.1:27017/protrack

JWT_ACCESS_SECRET=your_access_secret
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d

COOKIE_DOMAIN=localhost
COOKIE_SECURE=false

CLIENT_ORIGIN=http://localhost:5173

ADMIN_NAME=Admin
ADMIN_EMAIL=admin@protrack.com
ADMIN_PASSWORD=Admin@123
```

Run the backend:

```bash
npm run dev
```

The server starts on `http://localhost:5002`. On first boot it will:
- Connect to MongoDB
- Seed a default Admin user using the `ADMIN_*` values above

---

## 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` (default Vite port) and talks to the backend
at `http://localhost:5002/api` (configured in `frontend/src/api/axiosClient.js`).

---

## 3. Login

Log in using the seeded admin credentials (`ADMIN_EMAIL` / `ADMIN_PASSWORD` from your
`.env`), or create employees from the Admin dashboard and log in as them.

---

## 4. Trying the new features

1. Create a project from the Dashboard (or use an existing one).
2. Click on the project card → opens the new **Project Detail** page.
3. **Overview tab** → click *Assign Client* to link a client to the project (or add a
   new client inline).
4. **Team tab** → assign a Project Manager, Point of Contact, and Team Members.
5. **Planning tab** →
   - *Add Milestone* to create a milestone.
   - *Create → Sprint* to add a sprint under a milestone.
   - *Create → Task* to add a task under a sprint.
   - Click any task card to open its dedicated **Task Overview page** and change its
     status.

---

## Notes

- Data (projects, clients, milestones, sprints, tasks) is persisted in MongoDB as part
  of the `Project` document — see [`docs/FEATURES.md`](./docs/FEATURES.md) for the
  reasoning behind this choice.
- All new functionality was built by extending the existing modular
  controller/service/repository pattern already used in the codebase, and the existing
  UI style (Tailwind, purple accent, rounded cards) was kept consistent throughout.
