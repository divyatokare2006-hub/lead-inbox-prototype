# Implementation Notes – Lead Inbox Prototype (FS-001)

**Live Prototype:** https://lead-inbox-prototype.onrender.com

**GitHub Repository:** https://github.com/divyatokare2006-hub/lead-inbox-prototype

## 1. Architecture and Approach

I developed this application using React (Vite) for the frontend and Node.js with Express for the backend.

I kept the application structure simple by separating the frontend interface, API handling, and data storage.

- **Frontend:** React handles the enquiry form, lead cards, search, filtering, and stage updates.
- **Backend:** Express handles API requests, validates incoming data, and manages lead records.
- **Storage:** I used a JSON file (`backend/leads.json`) to store lead information instead of SQLite.
- **Single-Origin Setup:** Express handles both the REST API requests and the compiled React frontend (`frontend/dist`). This allows the deployed application to serve the frontend and backend from the same origin.

Every new enquiry starts in the `New` stage. Users can move leads to `Contacted` or `Qualified` using the available action buttons or stage selector.

## 2. Lead Data Structure

Each lead is stored as an object in `backend/leads.json`.

The records contain the following fields:

| Field | Description |
|---|---|
| `id` | Unique numeric identifier for each lead |
| `full_name` | Name of the person submitting the enquiry |
| `email` | Validated email address |
| `company` | Company name (optional) |
| `message` | Enquiry or requirement details |
| `stage` | Current lead stage |
| `created_at` | Timestamp when the lead was created |

The application uses three allowed stage values: `New`, `Contacted`, and `Qualified`.

The `id` is used to identify individual records when updating their stages.

## 3. API Routes and Validation

I created three main API endpoints using Express.

### GET /api/leads

This endpoint retrieves lead records from the JSON storage.

- Returns saved leads in newest-first order.
- Supports an optional `stage` query parameter.
- Returns `400 Bad Request` if an unsupported stage is provided.

Example:

```http
GET /api/leads
GET /api/leads?stage=New
```

### POST /api/leads

This endpoint handles new enquiry submissions.

- Trims unnecessary spaces from input values.
- Checks that Full Name and Message are not empty.
- Validates the email format.
- Saves valid enquiries with the default `New` stage.
- Returns `201 Created` when a new lead is successfully added.
- Returns `400 Bad Request` with validation errors when the submitted data is invalid.

### PATCH /api/leads/:id/stage

This endpoint updates the stage of an existing lead.

- Checks whether the lead ID is valid.
- Accepts only `New`, `Contacted`, or `Qualified`.
- Updates the corresponding record in JSON storage.
- Returns `200 OK` when the update is successful.
- Returns `404 Not Found` if the requested lead does not exist.

## 4. Frontend and Backend Validation

I implemented validation on both sides of the application.

**Frontend validation:**

The React form checks required fields and email format before sending the request. Field-level error messages help users identify incorrect or missing information.

**Backend validation:**

The Express API checks the submitted data again before saving it. This is important because API requests can also be sent without using the frontend form.

The backend also checks stage values before allowing updates.

## 5. Data Storage and Deployment

During development, I initially used SQLite for local data storage. However, while deploying the application on Render, I faced a `GLIBC_2.38` compatibility issue with the `sqlite3` package.

To avoid this native dependency issue, I changed the storage implementation to a JSON file.

The current application uses:

`backend/leads.json`

The backend reads and writes lead records through the JSON storage implementation in `backend/db.js`.

### Render Deployment

The application is deployed on Render:

https://lead-inbox-prototype.onrender.com

The deployed version supports creating enquiries, viewing leads, and updating their stages.

**Persistence limitation:** The current deployment uses the local file system on Render's free instance. Although records remain available during normal browser refreshes, changes stored in the JSON file are not guaranteed to survive instance replacement, restarts, or redeployments. The application may return to its initial seed data in such cases.

A persistent disk or managed database would be a better option for permanent data storage.

## 6. Verification and Testing

I checked the main application workflows to verify that the features work as expected.

- **Enquiry Submission:** Submitted new enquiries and checked whether they appeared in the New stage.
- **Stage Updates:** Moved leads between New, Contacted, and Qualified.
- **Search:** Checked whether leads could be found using name, email, company, and message.
- **Filtering:** Tested filtering leads by their current stage.
- **Form Validation:** Checked blank required fields and invalid email formats.
- **Backend Validation:** Checked whether invalid API requests were rejected.
- **Reload Persistence:** Refreshed the browser after creating leads and updating stages to check whether the saved data remained available.
- **Empty States:** Checked how the application behaves when a pipeline stage has no leads.
- **Sample Data:** Used fictional records with `@example.org` email addresses for testing.

## 7. What I Learned

While developing this project, I got practical experience working with different parts of a full-stack application.

I learned how to connect a React frontend with an Express backend, create REST API endpoints, handle form validation, and store application data using JSON.

I also faced a deployment compatibility issue while using SQLite, which required me to change the storage approach before deploying the application on Render.

This helped me understand that choosing a technology is not just about making it work locally; it also needs to work in the deployment environment.

## 8. Conclusion

The Lead Inbox Prototype gave me an opportunity to build and deploy a full-stack application from frontend development to backend integration and data storage.

I focused on implementing the main lead management workflow, handling invalid