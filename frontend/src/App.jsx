import { useEffect, useState } from 'react';

const API_BASE = 'http://localhost:4000/api';
const STAGES = ['New', 'Contacted', 'Qualified'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    company: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function fetchLeads() {
    setLoading(true);
    setLoadError('');
    try {
      const res = await fetch(`${API_BASE}/leads`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to load leads');
      }
      setLeads(data.leads || []);
    } catch (err) {
      setLoadError(err.message || 'Could not connect to backend API.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLeads();
  }, []);

  function validateForm() {
    const errs = {};
    if (!form.full_name.trim()) {
      errs.full_name = 'Full name is required.';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) {
      errs.message = 'Enquiry message is required.';
    }
    return errs;
  }

  async function handleCreateLead(e) {
    e.preventDefault();
    setSubmitMessage('');

    const errs = validateForm();
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          message: form.message.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setFormErrors(data.errors);
        } else {
          setFormErrors({ general: data.error || 'Could not save enquiry.' });
        }
        return;
      }

      setLeads((prev) => [data.lead, ...prev]);
      setForm({ full_name: '', email: '', company: '', message: '' });
      setFormErrors({});
      setSubmitMessage('Enquiry added to "New" stage.');
    } catch {
      setFormErrors({ general: 'Network error while saving enquiry.' });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStageChange(leadId, nextStage) {
    try {
      const res = await fetch(`${API_BASE}/leads/${leadId}/stage`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: nextStage }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to update stage');
        return;
      }
      setLeads((prev) =>
        prev.map((item) => (item.id === leadId ? data.lead : item))
      );
    } catch {
      alert('Network error while updating stage.');
    }
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: 0 }}>Lead Inbox Prototype</h1>
        <p style={{ margin: '6px 0 0', color: '#555' }}>
          Capture enquiries and move leads across three stages: New, Contacted, and Qualified.
        </p>
      </header>

      <section
        style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '28px',
          background: '#fafafa',
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: '18px' }}>New Enquiry</h2>
        <form onSubmit={handleCreateLead} noValidate>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>
                Full Name *
              </label>
              <input
                type="text"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="e.g. Priya Kulkarni"
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              />
              {formErrors.full_name && (
                <div style={{ color: '#b91c1c', fontSize: '12px', marginTop: '4px' }}>
                  {formErrors.full_name}
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>
                Email *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="e.g. priya@example.org"
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              />
              {formErrors.email && (
                <div style={{ color: '#b91c1c', fontSize: '12px', marginTop: '4px' }}>
                  {formErrors.email}
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>
                Company
              </label>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="e.g. Northstar Goods"
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          <div style={{ marginTop: '12px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '4px' }}>
              Message / Requirement *
            </label>
            <textarea
              rows={2}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Describe the enquiry..."
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            />
            {formErrors.message && (
              <div style={{ color: '#b91c1c', fontSize: '12px', marginTop: '4px' }}>
                {formErrors.message}
              </div>
            )}
          </div>

          {formErrors.general && (
            <div style={{ color: '#b91c1c', fontSize: '13px', marginTop: '8px' }}>
              {formErrors.general}
            </div>
          )}

          {submitMessage && (
            <div style={{ color: '#15803d', fontSize: '13px', marginTop: '8px' }}>
              {submitMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              marginTop: '12px',
              padding: '9px 16px',
              cursor: submitting ? 'not-allowed' : 'pointer',
            }}
          >
            {submitting ? 'Saving...' : 'Add Lead'}
          </button>
        </form>
      </section>

      {loading && <p>Loading leads...</p>}
      {loadError && <p style={{ color: '#b91c1c' }}>{loadError}</p>}

      {!loading && !loadError && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            alignItems: 'start',
          }}
        >
          {STAGES.map((stageName) => {
            const stageLeads = leads.filter((lead) => lead.stage === stageName);

            return (
              <div
                key={stageName}
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '14px',
                  background: '#fff',
                  minHeight: '240px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0, fontSize: '16px' }}>{stageName}</h3>
                  <span style={{ fontSize: '13px', color: '#666' }}>{stageLeads.length}</span>
                </div>

                {stageLeads.length === 0 ? (
                  <p style={{ color: '#777', fontSize: '14px', marginTop: '24px' }}>
                    No leads in {stageName}.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {stageLeads.map((lead) => (
                      <div
                        key={lead.id}
                        style={{
                          border: '1px solid #e5e7eb',
                          borderRadius: '6px',
                          padding: '10px',
                          background: '#fcfcfd',
                        }}
                      >
                        <div style={{ fontWeight: 600 }}>{lead.full_name}</div>
                        <div style={{ fontSize: '12px', color: '#555' }}>{lead.email}</div>
                        {lead.company && (
                          <div style={{ fontSize: '12px', color: '#444', marginTop: '2px' }}>
                            Company: {lead.company}
                          </div>
                        )}
                        <p style={{ fontSize: '13px', margin: '8px 0', color: '#222' }}>
                          {lead.message}
                        </p>

                        <label style={{ display: 'block', fontSize: '12px', color: '#555', marginBottom: '4px' }}>
                          Move to stage:
                        </label>
                        <select
                          value={lead.stage}
                          onChange={(e) => handleStageChange(lead.id, e.target.value)}
                          style={{ width: '100%', padding: '6px' }}
                        >
                          {STAGES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
