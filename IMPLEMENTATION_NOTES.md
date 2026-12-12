# Implementation Notes — Lead Inbox Prototype (Assessment FS-001)

## 1. Objective & Fictional Scenario
This standalone fullstack prototype simulates a **Lead Inbox** for an independent fictional client (such as a boutique agency or service studio) to capture incoming enquiries and move them through three pipeline stages: **New**, **Contacted**, and **Qualified**. All records used in the database and seed script are strictly synthetic.

---

## 2. Tech Stack & Architecture
- **Frontend:** React (Vite) — Single-page interface featuring an enquiry intake form and a 3-column stage board.
- **Backend:** Node.js + Express — Lightweight REST API with CORS enabled and structured JSON error responses.
- **Database:** SQLite (`backend/leads.db`) — File-based relational persistence so lead records and stage transitions survive page reloads and server restarts.

### Project Structure
- `backend/db.js` — Initializes the SQLite connection and creates the `leads` table if it does not exist.
- `backend/seed.js` — Populates 4 fictional sample leads across stages when the table is empty.
- `backend/server.js` — Exposes REST API endpoints with server-side input and stage validation.
- `frontend/src/App.jsx` — Manages form state, client-side validation, API integration, and 3-stage UI rendering.

---

## 3. Data Model & API Endpoints

### Database Schema (`leads` table)
- `id`: Integer (Primary Key, Auto-increment)
- `full_name`: Text (Required)
- `email`: Text (Required)
- `company`: Text (Optional)
- `message`: Text (Required)
- `stage`: Text (Required, default `'New'`, restricted to `'New'`, `'Contacted'`, `'Qualified'`)
- `created_at`: Timestamp (Default current timestamp)

### REST API Routes
1. `GET /api/leads` — Fetches all saved leads ordered from newest to oldest (`id DESC`). Supports optional `?stage=` filtering.
2. `POST /api/leads` — Validates and inserts a new enquiry into the `'New'` stage (`201 Created`).
3. `PATCH /api/leads/:id/stage` — Validates the target stage and updates the lead's stage in SQLite (`200 OK`).

---

## 4. Validation & Edge-Case Handling
- **Client-Side Validation (`App.jsx`):** Prevents submission and displays field-level error messages if `full_name` or `message` is blank, or if `email` does not match a valid email format.
- **Server-Side Validation (`server.js`):** Re-validates and trims incoming payloads on `POST /api/leads` (returning `400 Bad Request` on invalid input) and enforces a strict allow-list (`New`, `Contacted`, `Qualified`) on `PATCH /api/leads/:id/stage`.
- **Empty State Handling:** Each stage column displays a clear fallback message (`"No leads in <Stage>."`) when zero leads exist in that stage.
- **Privacy & Safety:** Uses only fictional names and `@example.org` email addresses; no real credentials or API keys are stored.

---

## 5. Local Setup & Run Instructions

### Backend Setup
1. Navigate to `backend`: `cd backend`
2. Install dependencies: `npm install`
3. Seed sample records: `node seed.js`
4. Start API server: `node server.js` (runs at `http://localhost:4000`)

### Frontend Setup
1. Navigate to `frontend`: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev` (runs at `http://localhost:5173`)

---

## 6. Acceptance Checks Verification
- **End-to-End Workflow:** New enquiries submitted through the form appear under `New` and can be moved to `Contacted` and `Qualified`.
- **Persistence Across Reloads:** Refreshing the browser (`F5`) preserves newly created leads and updated stages from SQLite.
- **Invalid Input Rejection:** Blank required fields and malformed emails are rejected on both frontend and backend.
- **Empty State & Clean Data:** Empty stage columns render cleanly without errors, and only synthetic test data is included.
