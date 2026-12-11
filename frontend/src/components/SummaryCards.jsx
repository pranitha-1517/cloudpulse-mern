import React from 'react';
import { Server, DollarSign, AlertTriangle, TrendingDown } from 'lucide-react';

const SummaryCards = ({ summary, budgetLimit }) => {
  const isOverBudget = budgetLimit > 0 && summary.totalMonthlyCost > budgetLimit;

  const cards = [
    {
      label: 'Active Inventory',
      value: summary.totalResources,
      sub: 'Tracked cloud assets',
      icon: <Server size={20} />,
      accent: 'blue',
    },
    {
      label: 'Est. Monthly Spend',
      value: `$${summary.totalMonthlyCost.toFixed(2)}`,
      sub: isOverBudget
        ? `Exceeds $${budgetLimit} budget!`
        : `Budget cap: $${budgetLimit}/mo`,
      icon: <DollarSign size={20} />,
      accent: isOverBudget ? 'red' : 'emerald',
    },
    {
      label: 'Idle Resources',
      value: summary.idleResources,
      sub: 'Candidates for shutdown',
      icon: <AlertTriangle size={20} />,
      accent: 'amber',
    },
    {
      label: 'Potential Savings',
      value: `$${summary.potentialSavings.toFixed(2)}`,
      sub: 'Recoverable from idle nodes',
      icon: <TrendingDown size={20} />,
      accent: 'purple',
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div key={card.label} className={`summary-card accent-${card.accent}`}>
          <div className="card-header">
            <span className="card-label">{card.label}</span>
            <div className="card-icon">{card.icon}</div>
          </div>
          <div className="card-value">{card.value}</div>
          <div className="card-sub">{card.sub}</div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
