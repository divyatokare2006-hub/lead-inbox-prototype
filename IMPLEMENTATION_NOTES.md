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
- `index.css` – Contains the application's styling and layout.
- `main.jsx` – Loads the React application.

## 5. Database Design

I used SQLite to store the enquiry records in a database file named `leads.db`.

The database contains a table called `leads`.

| Column | Description |
|---|---|
| id | Unique identifier for each lead. |
| full_name | Name of the person submitting the enquiry. |
| email | Email address of the person. |
| company | Company name (optional). |
| message | Details about the enquiry or requirement. |
| stage | Current pipeline stage of the lead. |
| created_at | Timestamp when the lead was created. |

The `id` column is the primary key and is automatically generated.

The `stage` column has a default value of `New`. The application supports three valid stages: `New`, `Contacted`, and `Qualified`.

I used a local SQLite database so that lead information remains available even after refreshing the browser or restarting the backend server.

## 6. Backend API Development

I used Express.js to create REST API endpoints that connect the frontend with the database.

The application currently uses three main endpoints.

### 6.1 GET /api/leads

This endpoint retrieves the saved lead records from SQLite.

- Fetches all leads from the database.
- Displays the latest records first using `id DESC`.
- Supports optional filtering through the `stage` query parameter.

Example:

```http
GET /api/leads
GET /api/leads?stage=New
```

### 6.2 POST /api/leads

This endpoint is used when a user submits a new enquiry.

- Receives the full name, email, company, and message.
- Checks the submitted data before inserting it.
- Saves valid enquiries in the database.
- Assigns the `New` stage to newly created leads.
- Returns `201 Created` when the lead is successfully added.

### 6.3 PATCH /api/leads/:id/stage

I used this endpoint to update the pipeline stage of an existing lead.

- Receives the lead ID and the new stage.
- Checks whether the requested stage is valid.
- Updates the corresponding database record.
- Returns `200 OK` when the update is successful.

Only `New`, `Contacted`, and `Qualified` are accepted as valid stages.

## 7. Form Validation and Error Handling

I implemented validation on both the frontend and backend to prevent invalid information from being stored.

### Frontend Validation

In `App.jsx`, I added validation before submitting the enquiry form.

The form checks:

- Full Name should not be empty.
- Email should follow a valid email format.
- Message should not be empty.
- Appropriate error messages should be displayed when validation fails.

This helps users identify and correct mistakes before submitting the form.

### Backend Validation

I also added validation in `server.js` because frontend validation alone is not sufficient.

The backend:

- Checks the required fields again.
- Trims unnecessary spaces from submitted values.
- Rejects invalid email formats if covered by the server-side validation.
- Returns a `400 Bad Request` response for invalid input.
- Rejects stage values outside the allowed list.

This provides an additional layer of validation at the API level.

## 8. Search and Lead Management

I added search and filtering functionality to make it easier to manage multiple enquiries.

**Search functionality:**

Users can search for leads using:

- Full Name
- Email
- Company
- Message

**Stage filtering:**

Users can view leads according to their current stage.

**Stage updates:**

A lead can be moved between New, Contacted, and Qualified using the available stage-action buttons or dropdown selector.

These features help users track the progress of enquiries without manually checking every record.

## 9. Empty State Handling

I also considered what should happen when a particular stage does not contain any leads.

Instead of leaving the column blank, the application displays a message such as:

`No leads in New.`

Similar messages are displayed for the other stages.

This makes the interface easier to understand, even when there are no records available.

## 10. Sample Data and Data Safety

I included four fictional sample records through `seed.js` to make it easier to test the application.

The seed script inserts records only when the leads table is empty.

For testing purposes:

- All sample names are fictional.
- Email addresses use the `@example.org` domain.
- No real customer information is included.
- No API keys or personal credentials are stored in the project.

## 11. Running the Application Locally

The frontend and backend need to run in separate terminals.

### Backend Setup

Open PowerShell or the terminal and navigate to the backend directory.

```bash
cd backend
npm install
```

Run the seed script:

```bash
node seed.js
```

Start the backend server:

```bash
node server.js
```

The backend runs at:

`http://localhost:4000`

### Frontend Setup

Open another terminal and navigate to the frontend directory.

```bash
cd frontend
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## 12. Testing and Verification

During testing, I focused on checking the main application workflows.

The following scenarios were included:

1. Submitting a new enquiry with valid information.
2. Checking that required fields cannot be left empty.
3. Checking email validation.
4. Verifying that new enquiries appear in the New stage.
5. Moving leads between all three pipeline stages.
6. Searching leads using different fields.
7. Filtering leads by their current stage.
8. Refreshing the browser to check whether saved records remain available.
9. Restarting the backend to check database persistence.
10. Checking the empty-state messages.
11. Sending invalid data to the backend and checking whether it is rejected.

## 13. What I Learned

While working on this project, I got an opportunity to understand how different parts of a full-stack application work together.

Some of the concepts I worked with include:

- Creating reusable React components and managing form state.
- Connecting a React frontend to an Express backend.
- Creating and using REST API endpoints.
- Performing database operations using SQLite.
- Implementing validation on both frontend and backend.
- Handling HTTP requests and responses.
- Managing records through different application stages.
- Understanding how data persistence works.

## 14. Conclusion

The Lead Inbox Prototype helped me work through a complete full-stack development workflow, starting from collecting user input to storing and managing records in a database.

I focused on keeping the application simple, maintaining a clear separation between frontend and backend, and handling common cases such as invalid input, empty stages, and database persistence.

This project gave me practical experience with React, Node.js, Express, and SQLite while helping me understand how these technologies work together in a real application scenario.