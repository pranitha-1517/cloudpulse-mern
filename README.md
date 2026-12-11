# CloudPulse — Cloud Cost & Resource Tracker

Full-stack MERN (MongoDB, Express.js, React.js, Node.js) FinOps and cloud resource inventory dashboard built with assistance from the CodeZero VS Code extension (`frigga.code0`).

## Features and Functionality
- Track cloud resources across AWS, Azure, GCP, and DigitalOcean.
- View real-time total resources, monthly spend, idle resource count, and potential savings.
- Set a monthly budget threshold with over-budget warnings.
- Filter by environment, provider, status, or search keyword, and cycle status with one click.
- Validate inputs with Mongoose schemas, ObjectId checks, centralized Express error handling, and Axios error handling.

## Technologies Used
- **Frontend:** React.js, Vite, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **AI Development Tool:** Code0 / CodeZero VS Code Extension (`frigga.code0`)

## Application Architecture
CloudPulse follows a three-tier client–server MERN architecture:
- **Frontend (`frontend/`):** React.js user interface running on `http://localhost:5173` that renders summary cards, budget alerts, filters, status toggles, and error states, communicating via Axios.
- **Backend (`backend/`):** Node.js and Express.js REST API running on `http://localhost:5000` that handles CRUD operations, ObjectId/input checks, CORS, and centralized error handling.
- **Database (MongoDB & Mongoose):** Stores cloud resource records with Mongoose schema validation.

## Setup and Installation Instructions
1. Clone the repository and enter the project directory:
   git clone https://github.com/pranitha-1517/cloudpulse-mern.git
   cd cloudpulse-mern
2. Install backend dependencies and create the environment file:
   cd backend
   npm install
   cp .env.example .env
   Set `MONGO_URI` in `backend/.env`.
3. Install frontend dependencies and create the environment file (in a new terminal from the project root):
   cd frontend
   npm install
   cp .env.example .env

## Instructions to Run the Application
1. From `backend/`, seed sample data and start the backend server (`http://localhost:5000`):
   npm run seed
   npm run dev
2. From `frontend/`, start the frontend development server (`http://localhost:5173`):
   npm run dev

## Screenshots or a Short Demonstration
- **Dashboard Baseline:** ![CloudPulse Dashboard](docs/dashboard-baseline.png)
- **Task 1 (Validation & Resource Creation):** ![Task 1 Validation & Resource Creation](docs/task1-validation.png)
- **Task 2 (Budget & Threshold Check):** ![Task 2 Budget & Threshold Check](docs/task2-budget.png)
- **Task 3 (Security & Git Ignore Check):** ![Task 3 Security & Git Ignore Check](docs/task3-security.png)
- **Task 4 (Search, Filter & Status Check):** ![Task 4 Search, Filter & Status Check](docs/task4-filters.png)
- **Task 4 (CodeZero Test Plan):** ![Task 4 CodeZero Test Plan](docs/task4-test-plan-overview.png)
- **README Task 1 Log:** ![README Task 1 Development Log](docs/readme-task1-log.png)
- **README Tasks 2–4 Log:** ![README Tasks 2 to 4 Development Log](docs/readme-tasks2-to-4-log.png)

## AI Development Experience
Used the Code0 / CodeZero VS Code extension (`frigga.code0`) across multiple development modes to inspect backend controller and error handling, review frontend budget and form edge cases, audit API/CORS/secret hygiene and `.gitignore` rules, and generate a test plan matching the project's ESM, async/await, and Mongoose patterns. Each suggestion was independently verified against the running application on `http://localhost:5173` and the local environment.

## Specific Code0 Tasks
- **Task 1: Backend Controller, Validation & Error Handling Review (Code-Zero mode)**
  - **How Code0 helped:** Inspected the backend resource controller and error-handling flow and outlined improvements for search query sanitization, `monthlyCost` bounds, explicit required-field checks in `createResource`, allowed-field whitelisting in `updateResource`/`deleteResource`, structured `400` validation responses in `errorHandler`, and negative/invalid payload test cases.
  - **What I independently verified:** Checked the running application on `http://localhost:5173` and verified that existing resource creation, updates, filtering, and dashboard metrics continued working cleanly without backend errors.
  - **Final outcome:** Confirmed core CRUD and filter workflows operate reliably and documented concrete defensive validation and test improvements for follow-up hardening.
- **Task 2: Frontend Budget, Summary & Form Edge-Case Review (Bug Hunter mode)**
  - **How Code0 helped:** Inspected frontend budget and UI edge cases in Bug Hunter mode, highlighting zero-budget handling behavior and form/input edge cases before the free routing model entered a repetitive output loop.
  - **What I independently verified:** Checked the live dashboard at `http://localhost:5173` and verified budget/filter controls and form behavior directly in the browser.
  - **Final outcome:** Captured findings on budget threshold edge cases and UI interactions, then started a fresh session to continue remaining tasks cleanly.
- **Task 3: API Validation, CORS, Error & Secret/Gitignore Review (Security Reviewer mode)**
  - **How Code0 helped:** Reviewed security posture in Security Reviewer mode (`NVIDIA: Nemotron 3.5 Lightning · free`), flagging internal error-message leakage, overly permissive CORS when `CLIENT_URL` is unset/wildcard, missing explicit request-body validation in `createResource`, and missing auth headers in the Axios client, while confirming `.gitignore` excludes `node_modules/` and `.env`.
  - **What I independently verified:** Checked ignore status on `.env` and `backend/.env` in the terminal to confirm environment files are properly ignored by Git and will not be committed.
  - **Final outcome:** Confirmed environment secrets stay excluded from Git and documented the security findings and hardening steps.
- **Task 4: API & UI Test Plan Generation (Test Writer mode)**
  - **How Code0 helped:** Generated a 372-line test plan (`cloudpulse-test-plan.md`) in Test Writer mode (`NVIDIA: Nemotron 3 Ultra · free`) matching the project's ESM, async/await, and Mongoose patterns across backend API endpoints and frontend workflows.
  - **What I independently verified:** Tested filtering, resource creation/validation, and dashboard interactions directly against the running app at `http://localhost:5173`.
  - **Final outcome:** Completed all four Code0 review modes and documented test coverage and manual verification steps.

## Known Limitations & Demo
Single-tenant without auth or live cloud billing SDK sync. Verified end-to-end locally on `http://localhost:5173` and `http://localhost:5000`.
