const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

const ALLOWED_STAGES = ['New', 'Contacted', 'Qualified'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 1. Get all leads
app.get('/api/leads', (req, res) => {
  const { stage } = req.query;

  let query = 'SELECT * FROM leads';
  const params = [];

  if (stage) {
    if (!ALLOWED_STAGES.includes(stage)) {
      return res.status(400).json({ error: 'Invalid stage filter.' });
    }
    query += ' WHERE stage = ?';
    params.push(stage);
  }

  query += ' ORDER BY id DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to fetch leads.' });
    }
    res.json({ leads: rows });
  });
});

// 2. Capture a new lead enquiry (with server-side validation)
app.post('/api/leads', (req, res) => {
  const fullName = typeof req.body.full_name === 'string' ? req.body.full_name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  const company = typeof req.body.company === 'string' ? req.body.company.trim() : '';
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

  const errors = {};
  if (!fullName) {
    errors.full_name = 'Full name is required.';
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'A valid email address is required.';
  }
  if (!message) {
    errors.message = 'Enquiry message is required.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      error: 'Validation failed.',
      errors
    });
  }

  const sql = `
    INSERT INTO leads (full_name, email, company, message, stage)
    VALUES (?, ?, ?, ?, 'New')
  `;

  db.run(sql, [fullName, email, company || null, message], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to save lead.' });
    }

    db.get('SELECT * FROM leads WHERE id = ?', [this.lastID], (getErr, createdLead) => {
      if (getErr || !createdLead) {
        return res.status(201).json({ id: this.lastID, stage: 'New' });
      }
      res.status(201).json({ lead: createdLead });
    });
  });
});

// 3. Move a lead across the 3 stages
app.patch('/api/leads/:id/stage', (req, res) => {
  const leadId = Number(req.params.id);
  const nextStage = typeof req.body.stage === 'string' ? req.body.stage.trim() : '';

  if (!Number.isInteger(leadId) || leadId <= 0) {
    return res.status(400).json({ error: 'Invalid lead ID.' });
  }

  if (!ALLOWED_STAGES.includes(nextStage)) {
    return res.status(400).json({
      error: `Stage must be one of: ${ALLOWED_STAGES.join(', ')}.`
    });
  }

  db.run('UPDATE leads SET stage = ? WHERE id = ?', [nextStage, leadId], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to update lead stage.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Lead not found.' });
    }

    db.get('SELECT * FROM leads WHERE id = ?', [leadId], (getErr, updatedLead) => {
      if (getErr) {
        return res.status(500).json({ error: 'Stage updated, but failed to fetch lead.' });
      }
      res.json({ lead: updatedLead });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Lead Inbox API running on http://localhost:${PORT}`);
});
