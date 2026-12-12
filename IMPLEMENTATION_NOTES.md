# Implementation Notes – Lead Inbox Prototype

**Assessment ID:** FS-001

## 1. Project Overview

I developed this Lead Inbox application to provide a simple way to collect and manage customer enquiries.

The application allows users to submit enquiries through a form and manage them using a three-stage pipeline: **New, Contacted, and Qualified**.

While building this project, I separated the frontend, backend, and database responsibilities to keep the application organized and easier to maintain.

The main objective was to build a working full-stack application where users can create leads, view existing records, search for specific enquiries, and update their progress.

All sample records used in this project are fictional.

## 2. Technology Stack

I used the following technologies to build the application:

| Technology | How I Used It |
|---|---|
| React | Built the frontend interface and managed component state. |
| Vite | Set up and ran the React development environment. |
| CSS | Designed the layout, lead cards, and responsive interface. |
| Node.js | Ran the backend application. |
| Express.js | Created API endpoints and handled HTTP requests. |
| CORS | Enabled communication between the frontend and backend. |
| SQLite | Stored lead information locally. |
| sqlite3 | Connected the Express backend to the SQLite database. |

I chose SQLite because the application needed local data storage without requiring a separate database server.

## 3. Application Architecture

I divided the application into two main parts: frontend and backend, with SQLite handling data storage.

**Frontend – React**

The frontend handles the user interface and interactions. It includes the enquiry form, input validation, search functionality, stage filtering, and lead management board.

**Backend – Node.js and Express**

The backend receives requests from the frontend, validates the submitted data, performs database operations, and sends responses through REST API endpoints.

**Database – SQLite**

SQLite stores the lead records. Whenever a new enquiry is submitted or a lead's stage is changed, the corresponding information is saved in the database.

### Application Flow

```text
       User
        |
        v
  React Frontend
        |
        | HTTP Requests
        v
  Express Backend
        |
        | Database Queries
        v
    SQLite Database
        |
        | Response
        v
  React Frontend
        |
        v
   Updated UI
```

## 4. Project Structure

I organized the project into separate frontend and backend directories.

```text
lead-inbox-prototype/
│
├── backend/
│   ├── db.js
│   ├── seed.js
│   ├── server.js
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

### Important Files

- `db.js` – Handles the SQLite database connection and creates the leads table.
- `seed.js` – Inserts four fictional sample leads when the database is empty.
- `server.js` – Handles API routes, request validation, and database operations.
- `App.jsx` – Contains the enquiry form, frontend validation, API integration, search, filtering, and lead board.
- `index.css` – Contains