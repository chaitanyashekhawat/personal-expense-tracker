import { Menu, Search, Calendar, Plus, X } from 'lucide-react';
import { formatMonthLabel } from '../utils/calculations';

const PAGE_META = {
  dashboard: {
    title: 'Financial Dashboard',
    subtitle: 'Track your cash flow, monthly savings, and spending breakdown',
  },
  transactions: {
    title: 'Transactions',
    subtitle: 'Search, filter, add, edit, and manage all your records',
  },
  analytics: {
    title: 'Expense Analytics',
    subtitle: 'Deep insights into category spending and monthly trends',
  },
  settings: {
    title: 'Settings & Data',
    subtitle: 'Configure currency, monthly budget, and LocalStorage data',
  },
};

export default function Header({
  activePage,
  searchQuery,
  onSearchChange,
  selectedMonth,
  onMonthChange,
  availableMonths,
  onAddTransaction,
  onOpenMobileMenu,
}) {
  const meta = PAGE_META[activePage] || PAGE_META.dashboard;

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="header-title">{meta.title}</h1>
          <p className="header-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search transactions"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="month-select-wrap">
          <Calendar size={15} className="month-select-icon" />
          <select
            className="select-control with-icon"
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            aria-label="Filter by month"
          >
            <option value="all">All Months</option>
            {availableMonths.map((monthKey) => (
              <option key={monthKey} value={monthKey}>
                {formatMonthLabel(monthKey, true)}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="btn btn-primary" onClick={onAddTransaction}>
          <Plus size={17} />
          <span>Add Transaction</span>
        </button>
      </div>
    </header>
  );
}
