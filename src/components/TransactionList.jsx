import React, { useState } from 'react';
import { 
  Search, Trash2, Utensils, Home, Zap, Tv, Car, 
  ShoppingBag, HeartPulse, Briefcase, Laptop, TrendingUp, 
  Gift, HelpCircle, ArrowUpRight, ArrowDownLeft, Inbox
} from 'lucide-react';

const CATEGORY_MAP = {
  food: { label: 'Food & Dining', icon: Utensils, color: 'hsl(30, 95%, 55%)', bg: 'rgba(255, 159, 64, 0.12)', border: 'rgba(255, 159, 64, 0.3)' },
  rent: { label: 'Rent & Housing', icon: Home, color: 'hsl(200, 95%, 45%)', bg: 'rgba(54, 162, 235, 0.12)', border: 'rgba(54, 162, 235, 0.3)' },
  utilities: { label: 'Utilities', icon: Zap, color: 'hsl(45, 95%, 50%)', bg: 'rgba(255, 205, 86, 0.12)', border: 'rgba(255, 205, 86, 0.3)' },
  entertainment: { label: 'Entertainment', icon: Tv, color: 'hsl(280, 90%, 60%)', bg: 'rgba(153, 102, 255, 0.12)', border: 'rgba(153, 102, 255, 0.3)' },
  transport: { label: 'Transportation', icon: Car, color: 'hsl(180, 80%, 40%)', bg: 'rgba(75, 192, 192, 0.12)', border: 'rgba(75, 192, 192, 0.3)' },
  shopping: { label: 'Shopping', icon: ShoppingBag, color: 'hsl(320, 85%, 55%)', bg: 'rgba(255, 99, 132, 0.12)', border: 'rgba(255, 99, 132, 0.3)' },
  healthcare: { label: 'Healthcare', icon: HeartPulse, color: 'hsl(0, 85%, 60%)', bg: 'rgba(255, 99, 132, 0.12)', border: 'rgba(255, 99, 132, 0.3)' },
  salary: { label: 'Salary', icon: Briefcase, color: 'hsl(145, 80%, 42%)', bg: 'rgba(75, 192, 192, 0.12)', border: 'rgba(75, 192, 192, 0.3)' },
  freelance: { label: 'Freelance & Side Gigs', icon: Laptop, color: 'hsl(165, 75%, 40%)', bg: 'rgba(75, 192, 192, 0.12)', border: 'rgba(75, 192, 192, 0.3)' },
  investments: { label: 'Investments', icon: TrendingUp, color: 'hsl(215, 85%, 50%)', bg: 'rgba(54, 162, 235, 0.12)', border: 'rgba(54, 162, 235, 0.3)' },
  gifts: { label: 'Gifts & Awards', icon: Gift, color: 'hsl(295, 85%, 55%)', bg: 'rgba(153, 102, 255, 0.12)', border: 'rgba(153, 102, 255, 0.3)' },
  misc: { label: 'Miscellaneous', icon: HelpCircle, color: 'hsl(240, 8%, 55%)', bg: 'rgba(201, 203, 207, 0.15)', border: 'rgba(201, 203, 207, 0.3)' },
};

export default function TransactionList({ transactions, onDeleteTransaction }) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [deletingId, setDeletingId] = useState(null);

  const formatCurrency = (amount, type) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
    return type === 'income' ? `+${formatted}` : `-${formatted}`;
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getCategoryDetails = (catKey) => {
    return CATEGORY_MAP[catKey] || CATEGORY_MAP.misc;
  };

  const handleDeleteClick = (id) => {
    setDeletingId(id);
    setTimeout(() => {
      onDeleteTransaction(id);
      setDeletingId(null);
    }, 250); // Match index.css fade-out keyframe duration
  };

  // Filter Logic
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
    return matchesSearch && matchesType && matchesCategory;
  });

  // Get unique categories present in the current transactions to populate filter list dynamically
  const availableCategories = Array.from(
    new Set(transactions.map((t) => t.category))
  );

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header and Filter Bar */}
      <div className="list-header">
        <h2 className="list-title">
          <Inbox size={20} strokeWidth={2.2} className="logo-icon" />
          History
        </h2>
        
        <div className="filters-bar">
          {/* Search Box */}
          <div className="search-input-wrapper">
            <Search size={14} className="input-icon" />
            <input
              type="text"
              placeholder="Search history..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Types</option>
            <option value="income">Income Only</option>
            <option value="expense">Expense Only</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {availableCategories.map((catKey) => (
              <option key={catKey} value={catKey}>
                {getCategoryDetails(catKey).label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Transaction Items */}
      <div className="transaction-items-list">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <Inbox size={48} strokeWidth={1} className="empty-state-icon" />
            <p>No transactions found.</p>
          </div>
        ) : (
          filteredTransactions.map((t) => {
            const cat = getCategoryDetails(t.category);
            const IconComponent = cat.icon;
            const isDeleting = deletingId === t.id;

            return (
              <div 
                key={t.id} 
                className={`transaction-item ${isDeleting ? 'fade-out' : ''}`}
                style={isDeleting ? {} : { borderLeft: `4px solid ${cat.color}` }}
              >
                <div className="item-left">
                  <div 
                    className="category-badge-icon" 
                    style={{ 
                      backgroundColor: cat.bg, 
                      border: `1px solid ${cat.border}`,
                      color: cat.color 
                    }}
                  >
                    <IconComponent size={18} strokeWidth={2.2} />
                  </div>
                  <div className="item-info">
                    <span className="item-desc">{t.description}</span>
                    <div className="item-meta">
                      <span className="meta-category" style={{ color: cat.color }}>
                        {cat.label}
                      </span>
                      <span>•</span>
                      <span>{formatDate(t.date)}</span>
                    </div>
                  </div>
                </div>

                <div className="item-right">
                  <span className={`item-amount ${t.type}`}>
                    {formatCurrency(t.amount, t.type)}
                  </span>
                  <button 
                    onClick={() => handleDeleteClick(t.id)} 
                    className="delete-btn"
                    title="Delete transaction"
                  >
                    <Trash2 size={16} strokeWidth={2} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
