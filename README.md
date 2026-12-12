# Lead Inbox Prototype

A full-stack web application built to capture customer enquiries and manage leads through three stages: **New, Contacted, and Qualified**.

**Live Demo:** https://lead-inbox-prototype.onrender.com

## Project Overview

I built this application to provide a simple way to collect and manage incoming customer enquiries.

Users can submit enquiries through a form, view them on a three-column board, and update their progress as they move through the lead pipeline.

The application also includes search, stage filtering, and input validation to make lead management easier.

## Features

- **Enquiry Form:** Allows users to submit their full name, email, company (optional), and message or requirement.
- **Three-Stage Pipeline:** Displays leads in separate columns: New, Contacted, and Qualified.
- **Stage Updates:** Leads can be moved between stages using quick-action buttons or a dropdown selector.
- **Data Persistence:** Stores lead records and stage updates in a JSON file (`backend/leads.json`).
- **Input Validation:** Checks required fields and email format on both the frontend and backend.
- **Search:** Allows users to find leads using their name, email, company, or message.
- **Stage Filtering:** Displays leads according to their current pipeline stage.
- **Empty States:** Shows appropriate messages when a stage has no leads.
- **Sample Data:** Includes fictional sample records for testing.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Frontend development server and build tool |
| CSS | Styling and responsive layout |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| JSON | Local file-based data storage |

## Project Structure

```text
lead-inbox-prototype/
│
├── backend/
│   ├── db.js
│   ├── seed.js
│   ├── server.js
│   ├── leads.json
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── IMPLEMENTATION_NOTES.md
├── README.md
└── .gitignore
```

## How to Run Locally

### Prerequisites

- Node.js
- npm

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd lead-inbox-prototype
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Start the Backend

```bash
node server.js
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 5. Run the Frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Production Build

To create a production build of the frontend:

```bash
cd frontend
npm install
npm run build
```

The backend Express server also serves the production frontend build.

## Deployment

The application is deployed on Render.

**Live Application:** https://lead-inbox-prototype.onrender.com

The deployed application uses JSON file-based storage through `backend/leads.json` instead of SQLite.

### Data Persistence Note

The application reads and writes lead information to the JSON file while the server is running. Data remains available during normal browser refreshes.

However, the Render free instance does not guarantee persistent local file storage. Server restarts, redeployments, or instance replacement may cause stored changes to be lost and the application may return to its initial seed data.

## Implementation Notes

For more details about the application architecture, database structure, API endpoints, validation, and testing, refer to [IMPLEMENTATION_NOTES.md](IMPLEMENTATION_NOTES.md).

## Author

**Divya Tokare**

BSc Information Technology Student