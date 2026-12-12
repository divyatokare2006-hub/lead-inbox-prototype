const db = require('./db');

const sampleLeads = [
  {
    full_name: 'Rohan Kulkarni',
    email: 'rohan.kulkarni@example.org',
    company: 'Kulkarni Logistics',
    message: 'Need a customer enquiry portal for two regional offices.',
    stage: 'New'
  },
  {
    full_name: 'Meera Nair',
    email: 'meera.nair@example.org',
    company: 'Atelier Craft Studio',
    message: 'Looking for help streamlining inbound project requests.',
    stage: 'New'
  },
  {
    full_name: 'Kabir Deshmukh',
    email: 'kabir.deshmukh@example.org',
    company: 'GreenLeaf Supply',
    message: 'Want to track wholesale partner enquiries in one place.',
    stage: 'Contacted'
  },
  {
    full_name: 'Ananya Joshi',
    email: 'ananya.joshi@example.org',
    company: 'Vertex Health Labs',
    message: 'Ready to discuss scope and timeline for internal intake tool.',
    stage: 'Qualified'
  }
];

db.serialize(() => {
  db.get('SELECT COUNT(*) AS count FROM leads', (err, row) => {
    if (err) {
      console.error('Error checking leads:', err.message);
      return;
    }

    if (row.count > 0) {
      console.log(`Seed skipped: ${row.count} leads already exist.`);
      return;
    }

    const stmt = db.prepare(`
      INSERT INTO leads (full_name, email, company, message, stage)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const lead of sampleLeads) {
      stmt.run(lead.full_name, lead.email, lead.company, lead.message, lead.stage);
    }

    stmt.finalize((finalizeErr) => {
      if (finalizeErr) {
        console.error('Error inserting sample leads:', finalizeErr.message);
      } else {
        console.log('Inserted 4 synthetic sample leads.');
      }
    });
  });
});
