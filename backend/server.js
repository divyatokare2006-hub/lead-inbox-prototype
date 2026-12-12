const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

const ALLOWED_STAGES = ['New', 'Contacted', 'Qualified'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use(cors());
app.use(express.json());

function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function runSingle(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function runExec(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

// GET /api/leads (optional ?stage=New|Contacted|Qualified)
app.get('/api/leads', async (req, res) => {
  try {
    const { stage } = req.query;

    if (stage && !ALLOWED_STAGES.includes(stage)) {
      return res.status(400).json({
        error: `Invalid stage filter. Allowed stages: ${ALLOWED_STAGES.join(', ')}`,
      });
    }

    const leads = stage
      ? await runQuery('SELECT * FROM leads WHERE stage = ? ORDER BY id DESC', [stage])
      : await runQuery('SELECT * FROM leads ORDER BY id DESC');

    res.json({ leads });
  } catch (err) {
    console.error('GET /api/leads error:', err);
    res.status(500).json({ error: 'Failed to load leads from database.' });
  }
});

// POST /api/leads
app.post('/api/leads', async (req, res) => {
  try {
    const full_name = typeof req.body.full_name === 'string' ? req.body.full_name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
    const company = typeof req.body.company === 'string' ? req.body.company.trim() : '';
    const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

    const errors = {};
    if (!full_name) {
      errors.full_name = 'Full name is required.';
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!message) {
      errors.message = 'Enquiry message is required.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        error: 'Validation failed.',
        errors,
      });
    }

    const result = await runExec(
      `INSERT INTO leads (full_name, email, company, message, stage)
       VALUES (?, ?, ?, ?, 'New')`,
      [full_name, email, company, message]
    );

    const createdLead = await runSingle('SELECT * FROM leads WHERE id = ?', [result.lastID]);
    res.status(201).json({ lead: createdLead });
  } catch (err) {
    console.error('POST /api/leads error:', err);
    res.status(500).json({ error: 'Failed to save new lead.' });
  }
});

// PATCH /api/leads/:id/stage
app.patch('/api/leads/:id/stage', async (req, res) => {
  try {
    const leadId = Number(req.params.id);
    const stage = typeof req.body.stage === 'string' ? req.body.stage.trim() : '';

    if (!Number.isInteger(leadId) || leadId <= 0) {
      return res.status(400).json({ error: 'Invalid lead ID.' });
    }

    if (!ALLOWED_STAGES.includes(stage)) {
      return res.status(400).json({
        error: `Invalid stage. Allowed stages: ${ALLOWED_STAGES.join(', ')}`,
      });
    }

    const existing = await runSingle('SELECT * FROM leads WHERE id = ?', [leadId]);
    if (!existing) {
      return res.status(404).json({ error: 'Lead not found.' });
    }

    await runExec('UPDATE leads SET stage = ? WHERE id = ?', [stage, leadId]);
    const updatedLead = await runSingle('SELECT * FROM leads WHERE id = ?', [leadId]);

    res.json({ lead: updatedLead });
  } catch (err) {
    console.error('PATCH /api/leads/:id/stage error:', err);
    res.status(500).json({ error: 'Failed to update lead stage.' });
  }
});

// Serve built frontend in production / single-origin mode
const distPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(distPath));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API route not found' });
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Lead Inbox API running on http://localhost:${PORT}`);
});
