import {
  LayoutDashboard,
  ArrowLeftRight,
  PieChart,
  Settings,
  Wallet,
  X,
} from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'analytics', label: 'Analytics', icon: PieChart },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({
  activePage,
  onNavigate,
  transactionCount,
  totalBalance,
  currency,
  isOpen,
  onClose,
}) {
  const handleSelect = (pageId) => {
    onNavigate(pageId);
    onClose();
  };

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div>
          <div className="sidebar-brand">
            <div className="brand-logo" aria-hidden="true">
              <Wallet size={20} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="brand-title">Ledgerly</div>
              <div className="brand-subtitle">Expense Tracker</div>
            </div>
            <button
              type="button"
              className="sidebar-close-btn"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="sidebar-nav">
            <div className="nav-section-label">Menu</div>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="nav-item-left">
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </span>
                  {item.id === 'transactions' && (
                    <span className="nav-badge tabular-nums">{transactionCount}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-summary-box">
            <div className="sidebar-summary-label">Net Worth Balance</div>
            <div className="sidebar-summary-value tabular-nums">
              {formatCurrency(totalBalance, currency)}
            </div>
            <div className="sidebar-summary-hint">
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: totalBalance >= 0 ? '#10b981' : '#ef4444',
                  display: 'inline-block',
                }}
              />
              Stored locally in browser
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
