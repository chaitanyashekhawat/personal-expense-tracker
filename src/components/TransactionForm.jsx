import { useState, useEffect } from 'react';
import { X, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../utils/storage';
import { getTodayDateString } from '../utils/calculations';

function getInitialFormState(editingTransaction) {
  if (editingTransaction) {
    return {
      type: editingTransaction.type || 'expense',
      title: editingTransaction.title || '',
      amount: String(editingTransaction.amount ?? ''),
      category: editingTransaction.category || 'Food',
      date: editingTransaction.date || getTodayDateString(),
      description: editingTransaction.description || '',
    };
  }
  return {
    type: 'expense',
    title: '',
    amount: '',
    category: 'Food',
    date: getTodayDateString(),
    description: '',
  };
}

export default function TransactionForm({
  editingTransaction,
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState(() =>
    getInitialFormState(editingTransaction)
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleTypeChange = (nextType) => {
    setFormData((prev) => {
      let nextCategory = prev.category;
      if (!editingTransaction) {
        if (nextType === 'income' && !['Salary', 'Freelance', 'Other'].includes(prev.category)) {
          nextCategory = 'Salary';
        } else if (nextType === 'expense' && ['Salary', 'Freelance'].includes(prev.category)) {
          nextCategory = 'Food';
        }
      }
      return { ...prev, type: nextType, category: nextCategory };
    });
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedTitle = formData.title.trim();
    const numericAmount = Number(formData.amount);

    if (!trimmedTitle) {
      nextErrors.title = 'Please enter a transaction title.';
    } else if (trimmedTitle.length < 2) {
      nextErrors.title = 'Title must be at least 2 characters.';
    } else if (trimmedTitle.length > 80) {
      nextErrors.title = 'Title must be 80 characters or fewer.';
    }

    if (!formData.amount || Number.isNaN(numericAmount)) {
      nextErrors.amount = 'Please enter a valid amount.';
    } else if (numericAmount <= 0) {
      nextErrors.amount = 'Amount must be greater than 0.';
    } else if (numericAmount > 100000000) {
      nextErrors.amount = 'Amount is unreasonably large.';
    }

    if (!CATEGORIES.includes(formData.category)) {
      nextErrors.category = 'Please select a valid category.';
    }

    if (!formData.date) {
      nextErrors.date = 'Please select a transaction date.';
    }

    if (formData.description.trim().length > 200) {
      nextErrors.description = 'Description must be 200 characters or fewer.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      id: editingTransaction ? editingTransaction.id : `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: formData.type,
      title: formData.title.trim(),
      amount: Number(Number(formData.amount).toFixed(2)),
      category: formData.category,
      date: formData.date,
      description: formData.description.trim(),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close transaction modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-field">
              <span className="form-label">
                Transaction Type <span className="form-required">*</span>
              </span>
              <div className="type-selector">
                <button
                  type="button"
                  className={`type-option ${
                    formData.type === 'expense' ? 'active-expense' : ''
                  }`}
                  onClick={() => handleTypeChange('expense')}
                >
                  <ArrowUpRight size={16} />
                  <span>Expense</span>
                </button>
                <button
                  type="button"
                  className={`type-option ${
                    formData.type === 'income' ? 'active-income' : ''
                  }`}
                  onClick={() => handleTypeChange('income')}
                >
                  <ArrowDownLeft size={16} />
                  <span>Income</span>
                </button>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="tx-title" className="form-label">
                Transaction Title <span className="form-required">*</span>
              </label>
              <input
                id="tx-title"
                type="text"
                className={`form-input ${errors.title ? 'has-error' : ''}`}
                placeholder={
                  formData.type === 'income'
                    ? 'e.g., Monthly Salary, Freelance Invoice'
                    : 'e.g., Grocery Store, Metro Pass'
                }
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                autoFocus
              />
              {errors.title && <span className="form-error">{errors.title}</span>}
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="tx-amount" className="form-label">
                  Amount <span className="form-required">*</span>
                </label>
                <input
                  id="tx-amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  className={`form-input tabular-nums ${errors.amount ? 'has-error' : ''}`}
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => handleChange('amount', e.target.value)}
                />
                {errors.amount && <span className="form-error">{errors.amount}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="tx-date" className="form-label">
                  Date <span className="form-required">*</span>
                </label>
                <input
                  id="tx-date"
                  type="date"
                  className={`form-input ${errors.date ? 'has-error' : ''}`}
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                />
                {errors.date && <span className="form-error">{errors.date}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="tx-category" className="form-label">
                Category <span className="form-required">*</span>
              </label>
              <select
                id="tx-category"
                className={`form-select ${errors.category ? 'has-error' : ''}`}
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && <span className="form-error">{errors.category}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="tx-description" className="form-label">
                Description (Optional)
              </label>
              <textarea
                id="tx-description"
                rows={3}
                className="form-textarea"
                placeholder="Add notes, vendor details, or payment method..."
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
              />
              {errors.description && (
                <span className="form-error">{errors.description}</span>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTransaction ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
