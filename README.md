\# Lead Inbox Prototype (Assessment FS-001)



A standalone fullstack \*\*Lead Inbox\*\* web application built for a simulated client environment to capture incoming enquiries and manage leads across three pipeline stages: \*\*New\*\*, \*\*Contacted\*\*, and \*\*Qualified\*\*.



\---



\## Key Features



\- \*\*Enquiry Capture Form:\*\* Submit new leads with `Full Name`, `Email`, `Company` (optional), and `Message / Requirement`.

\- \*\*Three-Stage Lead Pipeline:\*\* Move leads smoothly across \*\*New\*\*, \*\*Contacted\*\*, and \*\*Qualified\*\* using quick stage-action buttons or the stage dropdown selector.

\- \*\*SQLite Local Persistence:\*\* All created leads and stage updates persist across browser reloads and server restarts in `backend/leads.db`.

\- \*\*Dual-Layer Validation:\*\*

&#x20; - \*\*Client-side (`App.jsx`):\*\* Prevents empty required fields and invalid email formats with clear field-level error feedback.

&#x20; - \*\*Server-side (`server.js`):\*\* Validates payloads (`400 Bad Request` on invalid input) and enforces a strict allow-list for valid stages.

\- \*\*Search \& Stage Filtering:\*\* Filter leads by stage or search across name, email, company, and message.

\- \*\*Empty State Handling \& Synthetic Data:\*\* Displays clean empty-state placeholders per stage and uses strictly fictional seed records (`@example.org`).



\---



\## Tech Stack



\- \*\*Frontend:\*\* React (Vite), Custom CSS

\- \*\*Backend:\*\* Node.js, Express, CORS

\- \*\*Database:\*\* SQLite (`sqlite3`)



\---



\## Project Structure



```text

lead-inbox-prototype/

├── backend/

│   ├── db.js                 # SQLite database initialization \& schema setup

│   ├── seed.js               # Synthetic sample records seeder

│   ├── server.js             # Express REST API \& server-side validation

│   └── package.json

├── frontend/

│   ├── src/

│   │   ├── App.jsx           # Enquiry form, validation, search/filter \& 3-stage board

│   │   ├── index.css         # Responsive layout, stage accents \& card styling

│   │   └── main.jsx

│   ├── index.html

│   └── package.json

├── IMPLEMENTATION\_NOTES.md   # Architecture, design decisions \& acceptance checks

├── README.md

└── .gitignore



