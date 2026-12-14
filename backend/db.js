const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'leads.json');

const DEFAULT_LEADS = [
  {
    id: 1,
    full_name: 'Aarav Mehta (Sample Lead)',
    email: 'aarav.mehta@example.org',
    company: 'Northstar Retail Co.',
    message: 'Looking for a custom inventory dashboard prototype for 4 regional stores.',
    stage: 'New',
    created_at: '2026-12-12 09:30:00',
  },
  {
    id: 2,
    full_name: 'Priya Nair (Sample Lead)',
    email: 'priya.nair@example.org',
    company: 'Bluewave Logistics',
    message: 'Need a quote for automating inbound shipment enquiries and status alerts.',
    stage: 'Contacted',
    created_at: '2026-12-12 11:15:00',
  },
  {
    id: 3,
    full_name: 'Rohan Kulkarni (Sample Lead)',
    email: 'rohan.kulkarni@example.org',
    company: 'Kiran EdTech Labs',
    message: 'Interested in a 6-week MVP build for our student onboarding portal.',
    stage: 'Qualified',
    created_at: '2026-12-12 14:45:00',
  },
];

function ensureFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_LEADS, null, 2), 'utf8');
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

function normalizeArgs(paramsOrCb, maybeCb) {
  if (typeof paramsOrCb === 'function') {
    return { params: [], callback: paramsOrCb };
  }
  return {
    params: Array.isArray(paramsOrCb) ? paramsOrCb : [],
    callback: typeof maybeCb === 'function' ? maybeCb : () => {},
  };
}

const db = {
  serialize(callback) {
    if (typeof callback === 'function') {
      callback();
    }
  },

  exec(sql, callback) {
    ensureFile();
    if (typeof callback === 'function') {
      callback(null);
    }
  },

  close(callback) {
    if (typeof callback === 'function') {
      callback(null);
    }
  },

  all(sql, paramsOrCb, maybeCb) {
    const { params, callback } = normalizeArgs(paramsOrCb, maybeCb);
    try {
      let leads = readLeads().slice().sort((a, b) => b.id - a.id);
      if (sql.includes('WHERE stage = ?') && params[0]) {
        leads = leads.filter((item) => item.stage === params[0]);
      }
      callback(null, leads);
    } catch (err) {
      callback(err);
    }
  },

  get(sql, paramsOrCb, maybeCb) {
    const { params, callback } = normalizeArgs(paramsOrCb, maybeCb);
    try {
      const leads = readLeads();
      if (sql.includes('WHERE id = ?') && params[0] !== undefined) {
        const found = leads.find((item) => Number(item.id) === Number(params[0])) || null;
        callback(null, found);
        return;
      }
      if (sql.toUpperCase().includes('COUNT(*)')) {
        callback(null, { count: leads.length, total: leads.length });
        return;
      }
      callback(null, leads[0] || null);
    } catch (err) {
      callback(err);
    }
  },

  run(sql, paramsOrCb, maybeCb) {
    const { params, callback } = normalizeArgs(paramsOrCb, maybeCb);
    try {
      const leads = readLeads();
      const upper = sql.trim().toUpperCase();

      if (upper.startsWith('INSERT')) {
        const maxId = leads.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
        const newLead = {
          id: maxId + 1,
          full_name: params[0],
          email: params[1],
          company: params[2] || '',
          message: params[3],
          stage: params[4] || 'New',
          created_at: new Date().toISOString().replace('T', ' ').slice(0, 19),
        };
        leads.push(newLead);
        writeLeads(leads);
        callback.call({ lastID: newLead.id, changes: 1 }, null);
        return;
      }

      if (upper.startsWith('UPDATE')) {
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
