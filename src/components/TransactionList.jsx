import {
  ArrowDownLeft,
  ArrowUpRight,
  Pencil,
  Trash2,
  Receipt,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { CATEGORY_COLORS } from '../utils/storage';
import { formatCurrency, formatDate } from '../utils/calculations';

export default function TransactionList({
  transactions,
  currency,
  onEdit,
  onDelete,
  onAddNew,
  onClearFilters,
  hasActiveFilters = false,
  totalStoredCount = 0,
  compact = false,
}) {
  if (transactions.length === 0) {
    const isCompletelyEmpty = totalStoredCount === 0;
    return (
      <div className={`empty-state ${compact ? 'empty-state-compact' : ''}`}>
        <div className="empty-state-icon">
          <Receipt size={24} />
        </div>
        <h3 className="empty-state-title">
          {isCompletelyEmpty
            ? 'No transactions recorded yet'
            : 'No matching transactions found'}
        </h3>
        <p className="empty-state-text">
          {isCompletelyEmpty
            ? 'Start tracking your income and expenses by adding your first transaction.'
            : 'Try adjusting your search query, category filter, or selected month.'}
        </p>
        <div className="empty-state-actions">
          {hasActiveFilters && onClearFilters && (
            <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
              <RotateCcw size={15} />
              <span>Clear Filters</span>
            </button>
          )}
          {onAddNew && (
            <button type="button" className="btn btn-primary" onClick={onAddNew}>
              <Plus size={16} />
              <span>Add Transaction</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="table-responsive tx-desktop-table">
        <table className="tx-table">
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Category</th>
              <th>Type</th>
              <th>Date</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => {
              const isIncome = tx.type === 'income';
              const catColor = CATEGORY_COLORS[tx.category] || '#64748b';
              return (
                <tr key={tx.id}>
                  <td>
                    <div className="tx-title-cell">
                      <div
                        className={`tx-indicator-icon ${tx.type}`}
                        aria-hidden="true"
                      >
                        {isIncome ? (
                          <ArrowDownLeft size={17} />
                        ) : (
                          <ArrowUpRight size={17} />
                        )}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div className="tx-name">{tx.title}</div>
                        {tx.description && (
                          <div className="tx-desc" title={tx.description}>
                            {tx.description}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">
                      <span
                        className="pie-dot"
                        style={{ backgroundColor: catColor }}
                      />
                      {tx.category}
                    </span>
                  </td>
                  <td>
                    <span className={`type-badge ${tx.type}`}>
                      {isIncome ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                    {formatDate(tx.date)}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <span className={`tx-amount tabular-nums ${tx.type}`}>
                      {isIncome ? '+' : '-'}
                      {formatCurrency(tx.amount, currency)}
                    </span>
                  </td>
                  <td>
                    <div className="tx-actions">
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => onEdit(tx)}
                        title={`Edit ${tx.title}`}
                        aria-label={`Edit ${tx.title}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn delete"
                        onClick={() => onDelete(tx)}
                        title={`Delete ${tx.title}`}
                        aria-label={`Delete ${tx.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="tx-mobile-list">
        {transactions.map((tx) => {
          const isIncome = tx.type === 'income';
          const catColor = CATEGORY_COLORS[tx.category] || '#64748b';
          return (
            <div key={tx.id} className="tx-mobile-card">
              <div className="tx-mobile-top">
                <div className="tx-title-cell" style={{ minWidth: 0 }}>
                  <div className={`tx-indicator-icon ${tx.type}`}>
                    {isIncome ? (
                      <ArrowDownLeft size={16} />
                    ) : (
                      <ArrowUpRight size={16} />
                    )}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="tx-name">{tx.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {formatDate(tx.date)}
                    </div>
                  </div>
                </div>
                <span className={`tx-amount tabular-nums ${tx.type}`}>
                  {isIncome ? '+' : '-'}
                  {formatCurrency(tx.amount, currency)}
                </span>
              </div>

              {tx.description && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {tx.description}
                </div>
              )}

              <div className="tx-mobile-bottom">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className="category-badge">
                    <span className="pie-dot" style={{ backgroundColor: catColor }} />
                    {tx.category}
                  </span>
                  <span className={`type-badge ${tx.type}`}>
                    {isIncome ? 'Income' : 'Expense'}
                  </span>
                </div>
                <div className="tx-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onEdit(tx)}
                    aria-label={`Edit ${tx.title}`}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn delete"
                    onClick={() => onDelete(tx)}
                    aria-label={`Delete ${tx.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
