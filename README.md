# Lead Inbox Prototype – Full Stack Web Application

**Assessment ID:** FS-001

## 📌 Project Overview

Lead Inbox Prototype is a standalone full-stack web application designed to capture, organize, search, and manage incoming customer enquiries.

The application provides a simple lead management system where users can submit enquiries and track their progress through three pipeline stages: **New, Contacted, and Qualified**.

It is built using React, Node.js, Express, and SQLite, with a focus on data persistence, input validation, and a clean, responsive user interface.

## ✨ Key Features

### 1. Enquiry Capture Form
- Submit new leads with Full Name, Email, Company, and Message / Requirement.
- Company field is optional.
- Required fields are validated before submission.

### 2. Three-Stage Lead Pipeline
- Organize leads into three stages:
  - **New** – Newly submitted enquiries.
  - **Contacted** – Leads that have been contacted.
  - **Qualified** – Leads that meet the qualification criteria.
- Update lead stages using quick-action buttons or a dropdown selector.

### 3. SQLite Database Persistence
- Stores all lead records in a local SQLite database.
- Saves lead information and stage updates.
- Data remains available after browser reloads and server restarts.

### 4. Dual-Layer Input Validation
- **Client-side validation:** Implemented in `App.jsx` to prevent empty required fields and invalid email formats.
- **Server-side validation:** Implemented in `server.js` to validate incoming API requests and return appropriate HTTP 400 responses for invalid data.
- Enforces an allow-list of valid lead stages.

### 5. Search and Stage Filtering
- Search leads by name, email, company, or message.
- Filter leads based on their current pipeline stage.

### 6. Empty States and Sample Data
- Displays appropriate empty-state messages when no leads are available.
- Includes fictional sample records for testing.
- Uses `@example.org` email addresses for synthetic data.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| Custom CSS | Styling and responsive layout |
| Node.js | Backend runtime |
| Express.js | REST API development |
| CORS | Cross-origin resource sharing |
| SQLite | Local database |
| sqlite3 | SQLite database integration |

## 📁 Project Structure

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

# Lead Inbox Prototype – Full Stack Web Application

**Assessment ID:** FS-001

## 📌 Project Overview

Lead Inbox Prototype is a standalone full-stack web application designed to capture, organize, search, and manage incoming customer enquiries.

The application provides a simple lead management system where users can submit enquiries and track their progress through three pipeline stages: **New, Contacted, and Qualified**.

It is built using React, Node.js, Express, and SQLite, with a focus on data persistence, input validation, and a clean, responsive user interface.

## ✨ Key Features

### 1. Enquiry Capture Form
- Submit new leads with Full Name, Email, Company, and Message / Requirement.
- Company field is optional.
- Required fields are validated before submission.

### 2. Three-Stage Lead Pipeline
- Organize leads into three stages:
  - **New** – Newly submitted enquiries.
  - **Contacted** – Leads that have been contacted.
  - **Qualified** – Leads that meet the qualification criteria.
- Update lead stages using quick-action buttons or a dropdown selector.

### 3. SQLite Database Persistence
- Stores all lead records in a local SQLite database.
- Saves lead information and stage updates.
- Data remains available after browser reloads and server restarts.

### 4. Dual-Layer Input Validation
- **Client-side validation:** Implemented in `App.jsx` to prevent empty required fields and invalid email formats.
- **Server-side validation:** Implemented in `server.js` to validate incoming API requests and return appropriate HTTP 400 responses for invalid data.
- Enforces an allow-list of valid lead stages.

### 5. Search and Stage Filtering
- Search leads by name, email, company, or message.
- Filter leads based on their current pipeline stage.

### 6. Empty States and Sample Data
- Displays appropriate empty-state messages when no leads are available.
- Includes fictional sample records for testing.
- Uses `@example.org` email addresses for synthetic data.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| Custom CSS | Styling and responsive layout |
| Node.js | Backend runtime |
| Express.js | REST API development |
| CORS | Cross-origin resource sharing |
| SQLite | Local database |
| sqlite3 | SQLite database integration |

## 📁 Project Structure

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

## ⚙️ Installation and Setup

### Prerequisites
Make sure you have the following installed:
- Node.js
- npm

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd lead-inbox-prototype
```

### Step 2: Start the Backend

```bash
cd backend
npm install
```

Start the backend server using:

```bash
node server.js
```

### Step 3: Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 💾 Database

The application uses SQLite for local data storage.

- Database location: `backend/leads.db`
- Lead records and pipeline stage updates are stored persistently.
- The database is initialized through `db.js`.

## 🧪 Validation and Testing

The application includes the following validation and testing scenarios:

- Submitting a lead with all required fields.
- Preventing submission when required fields are empty.
- Validating email formats.
- Rejecting invalid lead stages through the backend API.
- Searching leads using different fields.
- Filtering leads by pipeline stage.
- Verifying database persistence after browser reloads and server restarts.
- Testing empty states when no leads are available.

## 🎯 Project Objective

The main objective of this project is to demonstrate full-stack web development concepts, including:

- Building interactive user interfaces with React.
- Developing REST APIs using Node.js and Express.
- Integrating a SQLite database.
- Implementing client-side and server-side validation.
- Managing application state and lead workflows.
- Organizing a project using a structured frontend and backend architecture.

## 👩‍💻 Author

**Divya Tokare**

BSc Information Technology Student

---

Lead Inbox Prototype – Full Stack Development Assessment (FS-001).