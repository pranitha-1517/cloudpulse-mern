import React, { useState, useEffect, useCallback } from 'react';
import { Cloud, Plus, Search, RefreshCw } from 'lucide-react';
import {
  fetchResources,
  createResource,
  updateResource,
  deleteResource,
} from './api/resourceApi';
import SummaryCards from './components/SummaryCards';
import ResourceTable from './components/ResourceTable';
import ResourceFormModal from './components/ResourceFormModal';

const STATUS_CYCLE = {
  running: 'idle',
  idle: 'stopped',
  stopped: 'running',
};

function App() {
  const [resources, setResources] = useState([]);
  const [summary, setSummary] = useState({
    totalResources: 0,
    totalMonthlyCost: 0,
    idleResources: 0,
    potentialSavings: 0,
  });
  const [filters, setFilters] = useState({
    search: '',
    environment: 'all',
    provider: 'all',
    status: 'all',
  });
  const [budgetLimit, setBudgetLimit] = useState(500);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchResources(filters);
      setResources(response.data);
      setSummary(response.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSaveResource = async (payload) => {
    setSubmitting(true);
    setError('');
    try {
      if (editingResource) {
        await updateResource(editingResource._id, payload);
        showToast('Resource updated successfully');
      } else {
        await createResource(payload);
        showToast('New cloud resource registered');
      }
      setModalOpen(false);
      setEditingResource(null);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Decommission "${name}" from tracking?`)) return;
    try {
      await deleteResource(id);
      showToast(`Removed ${name}`);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleQuickStatusToggle = async (item) => {
    const nextStatus = STATUS_CYCLE[item.status] || 'running';
    try {
      await updateResource(item._id, { status: nextStatus });
      showToast(`${item.name} marked as ${nextStatus}`);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo">
            <Cloud size={22} />
          </div>
          <div>
            <h1>CloudPulse</h1>
            <p>Infrastructure Inventory & FinOps Cost Tracker</p>
          </div>
        </div>

        <div className="topbar-actions">
          <div className="budget-control">
            <label htmlFor="budgetInput">Monthly Budget ($):</label>
            <input
              id="budgetInput"
              type="number"
              min="0"
              value={budgetLimit}
              onChange={(e) => setBudgetLimit(Number(e.target.value))}
            />
          </div>
          <button
            type="button"
            className="btn primary"
            onClick={() => {
              setEditingResource(null);
              setModalOpen(true);
            }}
          >
            <Plus size={18} /> Add Resource
          </button>
        </div>
      </header>

      <main className="container">
        {toast && <div className="alert success">{toast}</div>}
        {error && <div className="alert error">{error}</div>}

        <SummaryCards summary={summary} budgetLimit={budgetLimit} />

        <section className="panel">
          <div className="filter-bar">
            <div className="search-box">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search by resource, owner, or region..."
                value={filters.search}
                onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
              />
            </div>

            <div className="filter-selects">
              <select
                value={filters.environment}
                onChange={(e) => setFilters((f) => ({ ...f, environment: e.target.value }))}
              >
                <option value="all">All Environments</option>
                <option value="development">Development</option>
                <option value="staging">Staging</option>
                <option value="production">Production</option>
              </select>

              <select
                value={filters.provider}
                onChange={(e) => setFilters((f) => ({ ...f, provider: e.target.value }))}
              >
                <option value="all">All Providers</option>
                <option value="AWS">AWS</option>
                <option value="Azure">Azure</option>
                <option value="GCP">GCP</option>
                <option value="DigitalOcean">DigitalOcean</option>
              </select>

              <select
                value={filters.status}
                onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
              >
                <option value="all">All Statuses</option>
                <option value="running">Running</option>
                <option value="idle">Idle</option>
                <option value="stopped">Stopped</option>
              </select>

              <button type="button" className="icon-btn" title="Refresh" onClick={loadData}>
                <RefreshCw size={16} />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="loading-state">Loading infrastructure telemetry...</div>
          ) : (
            <ResourceTable
              resources={resources}
              onEdit={(item) => {
                setEditingResource(item);
                setModalOpen(true);
              }}
              onDelete={handleDelete}
              onQuickStatusToggle={handleQuickStatusToggle}
            />
          )}
        </section>
      </main>

      <ResourceFormModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingResource(null);
        }}
        onSubmit={handleSaveResource}
        editingResource={editingResource}
        submitting={submitting}
      />
    </div>
  );
}

export default App;
