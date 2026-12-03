import { useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import { CATEGORIES } from '../utils/storage';
import {
  calculateSummary,
  filterTransactions,
  formatCurrency,
  transactionsToCSV,
} from '../utils/calculations';
import TransactionList from '../components/TransactionList';

export default function Transactions({
  transactions,
  searchQuery,
  selectedMonth,
  settings,
  onEdit,
  onDelete,
  onAddNew,
  onClearGlobalFilters,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');

  const filtered = filterTransactions(transactions, {
    searchQuery,
    category: selectedCategory,
    type: selectedType,
    month: selectedMonth,
    date: selectedDate,
  });

  const scopedSummary = calculateSummary(filtered, 'all');

  const hasActiveFilters = Boolean(
    searchQuery ||
      selectedMonth !== 'all' ||
      selectedCategory !== 'All' ||
      selectedType !== 'all' ||
      selectedDate
  );

  const handleClearAllFilters = () => {
    setSelectedCategory('All');
    setSelectedType('all');
    setSelectedDate('');
    onClearGlobalFilters();
  };

  const handleExportCSV = () => {
    if (filtered.length === 0) return;
    const csv = transactionsToCSV(filtered);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ledgerly-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="filter-bar">
        <div className="filter-group">
          <div className="type-pills" role="group" aria-label="Filter by type">
            {[
              { id: 'all', label: 'All' },
              { id: 'income', label: 'Income' },
              { id: 'expense', label: 'Expense' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`type-pill-btn ${selectedType === item.id ? 'active' : ''}`}
                onClick={() => setSelectedType(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <select
            className="select-control"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="date"
            className="date-input"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            aria-label="Filter by exact date"
            title="Filter by exact date"
          />
        </div>

        <div className="filter-group">
          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleClearAllFilters}
            >
              <RotateCcw size={14} />
              <span>Reset Filters</span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleExportCSV}
            disabled={filtered.length === 0}
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              All Transactions ({filtered.length})
            </h2>
            <p className="card-subtitle tabular-nums">
              Inflow: {formatCurrency(scopedSummary.totalIncome, settings.currency)} •
              Outflow: {formatCurrency(scopedSummary.totalExpenses, settings.currency)} •
              Net: {formatCurrency(scopedSummary.balance, settings.currency)}
            </p>
          </div>
        </div>

        <TransactionList
          transactions={filtered}
          currency={settings.currency}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddNew={onAddNew}
          onClearFilters={handleClearAllFilters}
          hasActiveFilters={hasActiveFilters}
          totalStoredCount={transactions.length}
        />
      </div>
    </>
  );
}
