import { useEffect, useState } from 'react';
import './index.css';

const API_BASE = 'http://localhost:4000/api';
const STAGES = ['New', 'Contacted', 'Qualified'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('All');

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
      setSubmitMessage('New enquiry added to "New" stage.');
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

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredLeads = leads.filter((lead) => {
    const matchesStage = stageFilter === 'All' || lead.stage === stageFilter;
    if (!matchesStage) return false;
    if (!normalizedQuery) return true;

    const hay = [
      lead.full_name,
      lead.email,
      lead.company || '',
      lead.message,
    ]
      .join(' ')
      .toLowerCase();

    return hay.includes(normalizedQuery);
  });

  const visibleStages =
    stageFilter === 'All' ? STAGES : STAGES.filter((s) => s === stageFilter);

  return (
    <div className="app-shell">
      <header className="hero-banner">
        <div>
          <span className="hero-badge">Assessment FS-001 • Fullstack Prototype</span>
          <h1 className="hero-title">Lead Inbox</h1>
          <p className="hero-subtitle">
            Capture incoming enquiries in SQLite and move leads across New, Contacted, and Qualified stages.
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-value">{leads.length}</div>
            <div className="stat-label">Total Leads</div>
          </div>
          {STAGES.map((stageName) => {
            const count = leads.filter((l) => l.stage === stageName).length;
            return (
              <div key={stageName} className="stat-box">
                <div className="stat-value">{count}</div>
                <div className="stat-label">{stageName}</div>
              </div>
            );
          })}
        </div>
      </header>

      <section className="panel">
        <div className="panel-heading">
          <h2 className="panel-title">Capture New Enquiry</h2>
          <span className="panel-hint">Saved directly to local SQLite database</span>
        </div>

        <form onSubmit={handleCreateLead} noValidate>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="full_name">Full Name *</label>
              <input
                id="full_name"
                type="text"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="e.g. Priya Kulkarni"
              />
              {formErrors.full_name && (
                <span className="field-error">{formErrors.full_name}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="e.g. priya@example.org"
              />
              {formErrors.email && (
                <span className="field-error">{formErrors.email}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="e.g. Northstar Goods"
              />
            </div>
          </div>

          <div className="field" style={{ marginTop: '14px' }}>
            <label htmlFor="message">Message / Requirement *</label>
            <textarea
              id="message"
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Describe the enquiry or project scope..."
            />
            {formErrors.message && (
              <span className="field-error">{formErrors.message}</span>
            )}
          </div>

          <div className="form-footer">
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Saving Enquiry...' : '+ Add Lead'}
            </button>

            {formErrors.general && (
              <div className="alert-error">{formErrors.general}</div>
            )}
            {submitMessage && (
              <div className="alert-success">{submitMessage}</div>
            )}
          </div>
        </form>
      </section>

      <div className="toolbar">
        <div className="toolbar-controls">
          <input
            type="search"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, company, or message..."
            aria-label="Search leads"
          />

          <select
            className="filter-select"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            aria-label="Filter by stage"
          >
            <option value="All">All Stages</option>
            {STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {(searchQuery || stageFilter !== 'All') && (
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setSearchQuery('');
              setStageFilter('All');
            }}
          >
            Reset Filters
          </button>
        )}
      </div>

      {loading && <p className="panel-hint">Loading leads...</p>}
      {loadError && <div className="alert-error">{loadError}</div>}

      {!loading && !loadError && (
        <section
          className="board-grid"
          style={{
            gridTemplateColumns:
              visibleStages.length === 1
                ? 'minmax(0, 460px)'
                : 'repeat(3, minmax(0, 1fr))',
          }}
        >
          {visibleStages.map((stageName) => {
            const stageLeads = filteredLeads.filter(
              (lead) => lead.stage === stageName
            );
            const otherStages = STAGES.filter((s) => s !== stageName);

            return (
              <div
                key={stageName}
                className={`stage-column stage-column--${stageName}`}
              >
                <div className="stage-header">
                  <span className={`stage-badge stage-badge--${stageName}`}>
                    {stageName}
                  </span>
                  <span className="stage-count">{stageLeads.length}</span>
                </div>

                {stageLeads.length === 0 ? (
                  <div className="empty-state">
                    No matching leads in {stageName}.
                  </div>
                ) : (
                  <div className="cards-stack">
                    {stageLeads.map((lead) => (
                      <article key={lead.id} className="lead-card">
                        <div className="lead-top">
                          <div className="avatar-circle">
                            {getInitials(lead.full_name)}
                          </div>
                          <div>
                            <div className="lead-name">{lead.full_name}</div>
                            <div className="lead-email">{lead.email}</div>
                          </div>
                        </div>

                        {lead.company && (
                          <div className="company-tag">{lead.company}</div>
                        )}

                        <p className="lead-message">{lead.message}</p>

                        <div className="quick-actions">
                          {otherStages.map((targetStage) => (
                            <button
                              key={targetStage}
                              type="button"
                              className="btn-quick"
                              onClick={() =>
                                handleStageChange(lead.id, targetStage)
                              }
                            >
                              Move → {targetStage}
                            </button>
                          ))}
                        </div>

                        <div className="lead-footer">
                          <label htmlFor={`stage-${lead.id}`}>
                            Stage Selector
                          </label>
                          <select
                            id={`stage-${lead.id}`}
                            className="stage-select"
                            value={lead.stage}
                            onChange={(e) =>
                              handleStageChange(lead.id, e.target.value)
                            }
                          >
                            {STAGES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
