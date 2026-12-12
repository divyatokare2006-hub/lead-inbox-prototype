const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'leads.json');

function ensureFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readLeads() {
  ensureFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLeads(leads) {
  ensureFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(leads, null, 2), 'utf8');
}

const db = {
  serialize(callback) {
    if (typeof callback === 'function') {
      callback();
    }
  },

  all(sql, params, callback) {
    try {
      let leads = readLeads().slice().sort((a, b) => b.id - a.id);
      if (sql.includes('WHERE stage = ?') && params && params[0]) {
        leads = leads.filter((item) => item.stage === params[0]);
      }
      callback(null, leads);
    } catch (err) {
      callback(err);
    }
  },

  get(sql, params, callback) {
    try {
      const leads = readLeads();
      if (sql.includes('WHERE id = ?') && params && params[0] !== undefined) {
        const found = leads.find((item) => Number(item.id) === Number(params[0])) || null;
        callback(null, found);
        return;
      }
      callback(null, leads[0] || null);
    } catch (err) {
      callback(err);
    }
  },

  run(sql, params, callback) {
    try {
      const leads = readLeads();

      if (sql.trim().toUpperCase().startsWith('INSERT')) {
        const maxId = leads.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
        const newLead = {
          id: maxId + 1,
          full_name: params[0],
          email: params[1],
          company: params[2] || '',
          message: params[3],
          stage: 'New',
          created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
        };
        leads.push(newLead);
        writeLeads(leads);
        callback.call({ lastID: newLead.id, changes: 1 }, null);
        return;
      }

      if (sql.trim().toUpperCase().startsWith('UPDATE')) {
        const newStage = params[0];
        const targetId = Number(params[1]);
        const idx = leads.findIndex((item) => Number(item.id) === targetId);
        if (idx === -1) {
          callback.call({ lastID: 0, changes: 0 }, null);
          return;
        }
        leads[idx].stage = newStage;
        writeLeads(leads);
        callback.call({ lastID: targetId, changes: 1 }, null);
        return;
      }

      callback.call({ lastID: 0, changes: 0 }, null);
    } catch (err) {
      callback(err);
    }
  },
};

module.exports = db;
