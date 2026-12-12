const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database file ka path: backend/leads.db
const dbPath = path.join(__dirname, 'leads.db');
const db = new sqlite3.Database(dbPath);

// Table create karne ka logic
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      company TEXT,
      message TEXT NOT NULL,
      stage TEXT NOT NULL DEFAULT 'New',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;
