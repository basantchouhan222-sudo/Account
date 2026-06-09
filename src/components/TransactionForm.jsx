import React, { useState, useEffect } from 'react';
import { PlusCircle, FileText, DollarSign, Calendar, Tag } from 'lucide-react';

const EXPENSE_CATEGORIES = [
  { value: 'food', label: 'Food & Dining' },
  { value: 'rent', label: 'Rent & Housing' },
  { value: 'utilities', label: 'Utilities' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'transport', label: 'Transportation' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'misc', label: 'Miscellaneous' },
];

const INCOME_CATEGORIES = [
  { value: 'salary', label: 'Salary' },
  { value: 'freelance', label: 'Freelance & Side Gigs' },
  { value: 'investments', label: 'Investments' },
  { value: 'gifts', label: 'Gifts & Awards' },
  { value: 'misc', label: 'Miscellaneous' },
];

export default function TransactionForm({ onAddTransaction }) {
  const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const [type, setType] = useState('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(getTodayString());
  const [errors, setErrors] = useState({});

  // Reset category when changing transaction type
  useEffect(() => {
    setCategory('');
    setErrors((prev) => ({ ...prev, category: null }));
  }, [type]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }
    if (!category) {
      newErrors.category = 'Please select a category';
    }
    if (!date) {
      newErrors.date = 'Please select a date';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAddTransaction({
      id: Date.now().toString(),
      type,
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      date,
    });

    // Reset Form
    setDescription('');
    setAmount('');
    setCategory('');
    setDate(getTodayString());
    setErrors({});
  };

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <div className="card">
      <h2 className="form-title">
        <PlusCircle size={20} strokeWidth={2.2} className="logo-icon" />
        Add Transaction
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Type Selector Toggle */}
        <div className="type-selector">
          <button
            type="button"
            className={`type-btn ${type === 'expense' ? 'active expense' : ''}`}
            onClick={() => setType('expense')}
          >
            Expense
          </button>
          <button
            type="button"
            className={`type-btn ${type === 'income' ? 'active income' : ''}`}
            onClick={() => setType('income')}
          >
            Income
          </button>
        </div>

        {/* Description Input */}
        <div className="form-group">
          <label className="form-label">Description</label>
          <div className="input-wrapper">
            <FileText size={16} className="input-icon" />
            <input
              type="text"
              placeholder="e.g. Grocery Store"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors(prev => ({ ...prev, description: null }));
              }}
              className="form-input"
              style={errors.description ? { borderColor: 'var(--expense)' } : {}}
            />
          </div>
          {errors.description && (
            <span style={{ fontSize: '11px', color: 'var(--expense)', marginTop: '4px', display: 'block' }}>
              {errors.description}
            </span>
          )}
        </div>

        {/* Amount Input */}
        <div className="form-group">
          <label className="form-label">Amount ($)</label>
          <div className="input-wrapper">
            <DollarSign size={16} className="input-icon" />
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (errors.amount) setErrors(prev => ({ ...prev, amount: null }));
              }}
              className="form-input"
              style={errors.amount ? { borderColor: 'var(--expense)' } : {}}
            />
          </div>
          {errors.amount && (
            <span style={{ fontSize: '11px', color: 'var(--expense)', marginTop: '4px', display: 'block' }}>
              {errors.amount}
            </span>
          )}
        </div>

        {/* Category Dropdown */}
        <div className="form-group">
          <label className="form-label">Category</label>
          <div className="input-wrapper">
            <Tag size={16} className="input-icon" />
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                if (errors.category) setErrors(prev => ({ ...prev, category: null }));
              }}
              className="form-input"
              style={errors.category ? { borderColor: 'var(--expense)' } : {}}
            >
              <option value="" disabled hidden>Select Category</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          {errors.category && (
            <span style={{ fontSize: '11px', color: 'var(--expense)', marginTop: '4px', display: 'block' }}>
              {errors.category}
            </span>
          )}
        </div>

        {/* Date Input */}
        <div className="form-group">
          <label className="form-label">Date</label>
          <div className="input-wrapper">
            <Calendar size={16} className="input-icon" />
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) setErrors(prev => ({ ...prev, date: null }));
              }}
              className="form-input"
              style={errors.date ? { borderColor: 'var(--expense)' } : {}}
            />
          </div>
          {errors.date && (
            <span style={{ fontSize: '11px', color: 'var(--expense)', marginTop: '4px', display: 'block' }}>
              {errors.date}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-btn">
          Add Transaction
        </button>
      </form>
    </div>
  );
}
