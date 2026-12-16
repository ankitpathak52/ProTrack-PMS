# Feature Documentation — PMS Enhancement

This document describes what was implemented for the **PMS Enhancement — Technical
Assignment**, how each requirement was satisfied, and any deliberate deviations from the
assignment brief.

---

## 1. Stage 1 — Project Overview & Client Assignment

**Requirement:** Allow a client to be assigned to a project (optional), display client
info on the Project Overview.

**Implementation:**

- New `Client` model/module (`backend/src/modules/client/`) with its own repository,
  service, controller, routes and validator, following the same modular pattern as the
  existing `employee` and `project` modules.
- `Project` schema extended with an optional `client` reference
  (`backend/src/modules/project/model/project.model.js`), defaulting to `null` so a
  project can exist without a client.
- New endpoint: `PATCH /api/projects/:id/client` to assign/unassign a client.
- New endpoint: `POST /api/clients` and `GET /api/clients` to create/list clients.
- Frontend: `ProjectOverviewTab.jsx` displays the assigned client (or a prompt to assign
  one), and `AssignClientModal.jsx` lets the user pick an existing client or create a
  new one inline, matching the "Assign Client" screen from the provided screenshots.

---

## 2. Stage 2 — Team Assignment

**Requirement:** Assign a team responsible for project execution; display assigned team.

**Implementation:**

- Reused the existing `pointOfContact`, `projectManager`, and `teamMembers` fields
  already present on the `Project` model.
- New endpoint: `PATCH /api/projects/:id/team` to set/update Project Manager, POC, and
  Team Members in a single request.
- Frontend: `ProjectTeamTab.jsx` shows the POC, Project Manager, and Team Members
  (with a "Project leadership required" empty state when no PM is assigned, matching
  the provided screenshot), and `AssignTeamModal.jsx` provides the assignment UI.

---

## 3. Stage 3 — Planning Module

**Requirement:** Implement the `Project → Milestone → Sprint → Task` hierarchy, with
creation of milestones and sprints, task detail view, and persistence back into storage.

**Implementation:**

- The previous flat `milestones: [{ name, description, isCompleted }]` array on the
  `Project` model was replaced with a proper nested schema:

  ```
  Project
    └── milestones: [Milestone]
          ├── name, description, status
          └── sprints: [Sprint]
                ├── name, startDate, endDate, requirement, assignedTeam
                └── tasks: [Task]
                      ├── taskCode, title, description
                      ├── status, priority, tags
                      ├── startDate, dueDate
                      └── assignedTo
  ```

- New endpoints:
  - `POST /api/projects/:id/milestones` — create milestone
  - `POST /api/projects/:id/milestones/:milestoneId/sprints` — create sprint
  - `POST /api/projects/:id/milestones/:milestoneId/sprints/:sprintId/tasks` — create task
  - `PATCH /api/projects/:id/milestones/:milestoneId/sprints/:sprintId/tasks/:taskId/status` — update task status
- Frontend: `ProjectPlanningTab.jsx` renders milestones as columns, each containing its
  sprints and tasks (Trello-style board), with a **+ Create** action offering
  **Task** / **Sprint** creation, and a separate **+ Add Milestone** action — mirroring
  the provided Figma/screenshot flow. Clicking a task navigates to a dedicated
  **Task Overview page** (`pages/TaskOverview.jsx`, route
  `/projects/:id/milestones/:milestoneId/sprints/:sprintId/tasks/:taskId`), which shows
  the full task detail (status, priority, tags, dates, description, assignees) and
  allows changing its status — matching the brief's requirement to "open the Task
  Overview page displaying complete task details" rather than a modal.
- All milestone/sprint/task creation reuses the same `create`-style modal pattern
  (form → validate → submit) already used elsewhere in the app (e.g. `CreateProjectModal`).

---

## 4. Data Persistence — Note on "JSON-based storage"

The assignment brief mentions persisting planning data using *"the existing JSON-based
storage mechanism"* and fetching milestone data *"from the provided JSON structure."*

The existing ProTrack codebase, however, does **not** use flat JSON files for storage — it
uses **MongoDB via Mongoose**, where every document (including nested milestones,
sprints, and tasks) is itself stored and returned as JSON/BSON. To stay consistent with
the instruction *"reuse the existing architecture and codebase wherever possible"* and
*"extend the existing Project Management System without creating a new application,"*
the Planning hierarchy was implemented as a nested subdocument structure inside the
existing `Project` Mongoose model, rather than introducing a separate flat-file JSON
store that the rest of the app does not use.

If a literal JSON-file-based store is required by the evaluator, this can be swapped in
by replacing the `project.repository.js` data-access layer — the service and controller
layers are written against the repository interface, not against Mongoose directly, so
the change would be localized to that file.

---

## 5. API Summary (new/changed endpoints)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST   | `/api/clients` | Create a client |
| GET    | `/api/clients` | List clients |
| GET    | `/api/clients/:id` | Get a client |
| PATCH  | `/api/projects/:id/client` | Assign/unassign a client to a project |
| PATCH  | `/api/projects/:id/team` | Assign POC / Project Manager / Team Members |
| POST   | `/api/projects/:id/milestones` | Create a milestone |
| POST   | `/api/projects/:id/milestones/:milestoneId/sprints` | Create a sprint |
| POST   | `/api/projects/:id/milestones/:milestoneId/sprints/:sprintId/tasks` | Create a task |
| PATCH  | `/api/projects/:id/milestones/:milestoneId/sprints/:sprintId/tasks/:taskId/status` | Update task status |

All routes require authentication (`authenticate` middleware) and are role-restricted
via the existing `authorize` middleware, consistent with the rest of the API.

---

## 6. Frontend Additions

| File | Purpose |
|------|---------|
| `pages/ProjectDetail.jsx` | New project detail page with Overview / Team / Planning tabs |
| `components/project/ProjectOverviewTab.jsx` | Overview tab UI + client display |
| `components/project/ProjectTeamTab.jsx` | Team tab UI |
| `components/project/ProjectPlanningTab.jsx` | Milestone/Sprint/Task board |
| `components/modal/AssignClientModal.jsx` | Assign / create client |
| `components/modal/AssignTeamModal.jsx` | Assign PM / POC / team members |
| `components/modal/CreateMilestoneModal.jsx` | Create milestone |
| `components/modal/CreateSprintModal.jsx` | Create sprint (matches Figma "Create sprint" form) |
| `components/modal/CreateTaskModal.jsx` | Create task (matches Figma "Create task" form) |
| `pages/TaskOverview.jsx` | Dedicated Task Overview **page** (full task detail + status update) |
| `api/clientApi.js`, `services/clientService.js`, `store/slices/clientSlice.js`, `hooks/useClients.js` | Client data layer |
| `api/projectApi.js`, `services/projectService.js`, `store/slices/projectSlice.js`, `hooks/useProjects.js` | Extended with client/team/planning actions |

---

## 7. Known Limitations / Follow-ups

- UI was built to closely match the provided screenshots; it has **not** been checked
  pixel-for-pixel against the original Figma file (only the screenshots supplied were
  available).
- No automated tests were added for the new endpoints/components.
- Contract value, tickets, channels, mail, and payment tabs shown in the reference
  screenshots are out of scope for this assignment (not part of the Stage 1–3
  requirements) and were intentionally not implemented.
