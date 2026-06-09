import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Analytics from './components/Analytics';

// Helper to calculate relative dates so mock data remains current
const getRelativeDateString = (daysOffset) => {
  const date = new Date();
  date.setDate(date.getDate() - daysOffset);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const INITIAL_TRANSACTIONS = [
  { id: '1', type: 'income', description: 'Monthly Salary', amount: 4800.00, category: 'salary', date: getRelativeDateString(10) },
  { id: '2', type: 'expense', description: 'Apartment Rent', amount: 1400.00, category: 'rent', date: getRelativeDateString(9) },
  { id: '3', type: 'income', description: 'Freelance Design Project', amount: 850.00, category: 'freelance', date: getRelativeDateString(7) },
  { id: '4', type: 'expense', description: 'Whole Foods Grocery', amount: 184.20, category: 'food', date: getRelativeDateString(5) },
  { id: '5', type: 'expense', description: 'Internet & Gas Bills', amount: 95.50, category: 'utilities', date: getRelativeDateString(4) },
  { id: '6', type: 'expense', description: 'Cinema & Dinner Date', amount: 68.00, category: 'entertainment', date: getRelativeDateString(2) },
  { id: '7', type: 'expense', description: 'Gas Station Refuel', amount: 45.00, category: 'transport', date: getRelativeDateString(1) },
  { id: '8', type: 'expense', description: 'Sneaker Shopping', amount: 120.00, category: 'shopping', date: getRelativeDateString(0) }
];

export default function App() {
  // Theme State (initialized from localStorage or preferences)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('apexspend-theme');
    if (savedTheme) return savedTheme;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  // Transactions State (initialized from localStorage or initial mock data)
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('apexspend-transactions');
    if (savedTransactions) {
      try {
        return JSON.parse(savedTransactions);
      } catch (e) {
        console.error("Error parsing transactions from localStorage", e);
      }
    }
    return INITIAL_TRANSACTIONS;
  });

  // Synchronize Theme with Document Attribute & localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('apexspend-theme', theme);
  }, [theme]);

  // Synchronize Transactions with localStorage
  useEffect(() => {
    localStorage.setItem('apexspend-transactions', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-container">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <SummaryCards transactions={transactions} />
      
      <div className="dashboard-grid">
        {/* Main Dashboard Panel (Charts + History) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Analytics transactions={transactions} theme={theme} />
          <TransactionList transactions={transactions} onDeleteTransaction={handleDeleteTransaction} />
        </div>

        {/* Sidebar Panel (Add Transaction Form) */}
        <div>
          <TransactionForm onAddTransaction={handleAddTransaction} />
        </div>
      </div>
    </div>
  );
}
