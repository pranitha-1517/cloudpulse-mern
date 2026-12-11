import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const INITIAL_STATE = {
  name: '',
  provider: 'AWS',
  serviceType: 'Compute',
  environment: 'development',
  region: 'ap-south-1',
  monthlyCost: '',
  status: 'running',
  owner: '',
  notes: '',
};

const ResourceFormModal = ({ isOpen, onClose, onSubmit, editingResource, submitting }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (editingResource) {
      setFormData({
        name: editingResource.name,
        provider: editingResource.provider,
        serviceType: editingResource.serviceType,
        environment: editingResource.environment,
        region: editingResource.region,
        monthlyCost: editingResource.monthlyCost,
        status: editingResource.status,
        owner: editingResource.owner,
        notes: editingResource.notes || '',
      });
    } else {
      setFormData(INITIAL_STATE);
    }
    setValidationError('');
  }, [editingResource, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim().length < 2) {
      setValidationError('Resource name must be at least 2 characters.');
      return;
    }
    if (Number(formData.monthlyCost) < 0 || formData.monthlyCost === '') {
      setValidationError('Please enter a valid non-negative monthly cost.');
      return;
    }
    if (!formData.owner.trim()) {
      setValidationError('Owner or team name is required.');
      return;
    }

    onSubmit({
      ...formData,
      monthlyCost: Number(formData.monthlyCost),
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="modal-header">
          <h2>{editingResource ? 'Edit Cloud Resource' : 'Register Cloud Resource'}</h2>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {validationError && <div className="alert error">{validationError}</div>}

        <form onSubmit={handleSubmit} className="resource-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Resource Name *</label>
              <input
                type="text"
                name="name"
                placeholder="e.g., prod-auth-ec2-01"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Cloud Provider *</label>
              <select name="provider" value={formData.provider} onChange={handleChange}>
                <option value="AWS">AWS</option>
                <option value="Azure">Azure</option>
                <option value="GCP">GCP</option>
                <option value="DigitalOcean">DigitalOcean</option>
              </select>
            </div>

            <div className="form-group">
              <label>Service Type *</label>
              <select name="serviceType" value={formData.serviceType} onChange={handleChange}>
                <option value="Compute">Compute</option>
                <option value="Storage">Storage</option>
                <option value="Database">Database</option>
                <option value="Networking">Networking</option>
                <option value="Kubernetes">Kubernetes</option>
              </select>
            </div>

            <div className="form-group">
              <label>Environment *</label>
              <select name="environment" value={formData.environment} onChange={handleChange}>
                <option value="development">development</option>
                <option value="staging">staging</option>
                <option value="production">production</option>
              </select>
            </div>

            <div className="form-group">
              <label>Region *</label>
              <input
                type="text"
                name="region"
                placeholder="e.g., ap-south-1"
                value={formData.region}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Est. Monthly Cost (USD) *</label>
              <input
                type="number"
                name="monthlyCost"
                step="0.01"
                min="0"
                placeholder="45.00"
                value={formData.monthlyCost}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="running">running</option>
                <option value="idle">idle</option>
                <option value="stopped">stopped</option>
              </select>
            </div>

            <div className="form-group">
              <label>Owner / Team *</label>
              <input
                type="text"
                name="owner"
                placeholder="e.g., Platform Ops"
                value={formData.owner}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Notes (Optional)</label>
            <input
              type="text"
              name="notes"
              placeholder="Instance sizing, auto-shutdown schedule, etc."
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn primary" disabled={submitting}>
              {submitting ? 'Saving...' : editingResource ? 'Save Changes' : 'Add Resource'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResourceFormModal;
