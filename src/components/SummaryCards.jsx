import React from 'react';
import { Landmark, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function SummaryCards({ transactions }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const totals = transactions.reduce(
    (acc, current) => {
      const amt = parseFloat(current.amount) || 0;
      if (current.type === 'income') {
        acc.income += amt;
        acc.balance += amt;
      } else if (current.type === 'expense') {
        acc.expense += amt;
        acc.balance -= amt;
      }
      return acc;
    },
    { balance: 0, income: 0, expense: 0 }
  );

  return (
    <div className="summary-cards-container">
      {/* Balance Card */}
      <div className="card summary-card balance">
        <div className="summary-card-header">
          <span className="summary-card-title">Net Balance</span>
          <div className="summary-icon-wrapper">
            <Landmark size={20} strokeWidth={2.2} />
          </div>
        </div>
        <div className="summary-card-amount">
          {formatCurrency(totals.balance)}
        </div>
        <div className="summary-card-change">
          <span>Current available funds</span>
        </div>
      </div>

      {/* Income Card */}
      <div className="card summary-card income">
        <div className="summary-card-header">
          <span className="summary-card-title">Total Income</span>
          <div className="summary-icon-wrapper">
            <ArrowUpRight size={20} strokeWidth={2.5} />
          </div>
        </div>
        <div className="summary-card-amount">
          {formatCurrency(totals.income)}
        </div>
        <div className="summary-card-change">
          <span style={{ color: 'var(--income)', fontWeight: 600 }}>+ Cash flow in</span>
        </div>
      </div>

      {/* Expense Card */}
      <div className="card summary-card expense">
        <div className="summary-card-header">
          <span className="summary-card-title">Total Expenses</span>
          <div className="summary-icon-wrapper">
            <ArrowDownLeft size={20} strokeWidth={2.5} />
          </div>
        </div>
        <div className="summary-card-amount">
          {formatCurrency(totals.expense)}
        </div>
        <div className="summary-card-change">
          <span style={{ color: 'var(--expense)', fontWeight: 600 }}>- Cash flow out</span>
        </div>
      </div>
    </div>
  );
}
