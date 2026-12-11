import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';

const ResourceTable = ({ resources, onEdit, onDelete, onQuickStatusToggle }) => {
  if (resources.length === 0) {
    return (
      <div className="empty-state">
        <h3>No cloud resources match your filters</h3>
        <p>Add a new instance, bucket, or database to start tracking infrastructure spend.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="resource-table">
        <thead>
          <tr>
            <th>Resource</th>
            <th>Provider & Service</th>
            <th>Environment</th>
            <th>Region</th>
            <th>Status</th>
            <th>Monthly Cost</th>
            <th>Owner</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {resources.map((item) => (
            <tr key={item._id}>
              <td>
                <div className="resource-name">{item.name}</div>
                {item.notes && <div className="resource-notes">{item.notes}</div>}
              </td>
              <td>
                <span className="provider-tag">{item.provider}</span>{' '}
                <span className="service-text">{item.serviceType}</span>
              </td>
              <td>
                <span className={`badge env-${item.environment}`}>{item.environment}</span>
              </td>
              <td className="mono">{item.region}</td>
              <td>
                <button
                  type="button"
                  title="Click to cycle status"
                  onClick={() => onQuickStatusToggle(item)}
                  className={`status-pill status-${item.status}`}
                >
                  <span className="dot" />
                  {item.status}
                </button>
              </td>
              <td className="mono bold">${Number(item.monthlyCost).toFixed(2)}</td>
              <td>{item.owner}</td>
              <td className="actions-cell">
                <button
                  type="button"
                  className="icon-btn"
                  title="Edit resource"
                  onClick={() => onEdit(item)}
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  className="icon-btn danger"
                  title="Delete resource"
                  onClick={() => onDelete(item._id, item.name)}
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResourceTable;
