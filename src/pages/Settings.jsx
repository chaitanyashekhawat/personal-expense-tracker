import { useState } from 'react';
import {
  RotateCcw,
  Trash2,
  Download,
  Database,
  SlidersHorizontal,
  Check,
} from 'lucide-react';
import { CURRENCIES } from '../utils/storage';
import { transactionsToCSV } from '../utils/calculations';

export default function Settings({
  transactions,
  settings,
  onUpdateSettings,
  onRequestResetDemo,
  onRequestDeleteAll,
  onNotify,
}) {
  const [budgetInput, setBudgetInput] = useState(() =>
    String(settings.monthlyBudget ?? 3000)
  );
  const [budgetError, setBudgetError] = useState('');

  const handleCurrencyChange = (e) => {
    onUpdateSettings({
      ...settings,
      currency: e.target.value,
    });
    onNotify(`Currency updated to ${e.target.value}`);
  };

  const handleSaveBudget = (e) => {
    e.preventDefault();
    const numeric = Number(budgetInput);
    if (Number.isNaN(numeric) || numeric < 0) {
      setBudgetError('Please enter a valid non-negative budget amount.');
      return;
    }
    setBudgetError('');
    onUpdateSettings({
      ...settings,
      monthlyBudget: Number(numeric.toFixed(2)),
    });
    onNotify('Monthly budget target saved');
  };

  const handleExportCSV = () => {
    if (transactions.length === 0) return;
    const csv = transactionsToCSV(transactions);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ledgerly-backup-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify('Exported transactions to CSV');
  };

  return (
    <div className="settings-grid">
      {/* Preferences */}
      <section className="card settings-section">
        <div className="card-header" style={{ marginBottom: 4 }}>
          <div>
            <h2 className="card-title">Preferences</h2>
            <p className="card-subtitle">
              Customize display currency and monthly spending target
            </p>
          </div>
          <div className="summary-icon-badge balance">
            <SlidersHorizontal size={18} />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="settings-currency" className="form-label">
            Display Currency
          </label>
          <select
            id="settings-currency"
            className="form-select"
            value={settings.currency}
            onChange={handleCurrencyChange}
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <form onSubmit={handleSaveBudget} className="form-field">
          <label htmlFor="settings-budget" className="form-label">
            Monthly Expense Budget Target (0 to hide bar)
          </label>
          <div style={{ display: 'flex', gap: 10 }}>
            <input
              id="settings-budget"
              type="number"
              min="0"
              step="50"
              className={`form-input tabular-nums ${budgetError ? 'has-error' : ''}`}
              value={budgetInput}
              onChange={(e) => {
                setBudgetInput(e.target.value);
                if (budgetError) setBudgetError('');
              }}
            />
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>Save</span>
            </button>
          </div>
          {budgetError && <span className="form-error">{budgetError}</span>}
        </form>
      </section>

      {/* Data Management */}
      <section className="card settings-section">
        <div className="card-header" style={{ marginBottom: 4 }}>
          <div>
            <h2 className="card-title">Data & LocalStorage</h2>
            <p className="card-subtitle">
              Currently storing {transactions.length} transaction(s) locally in your browser
            </p>
          </div>
          <div className="summary-icon-badge income">
            <Database size={18} />
          </div>
        </div>

        <div className="settings-action-card">
          <div>
            <div className="settings-action-title">Export All Transactions</div>
            <div className="settings-action-desc">
              Download your full ledger as a CSV spreadsheet
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleExportCSV}
            disabled={transactions.length === 0}
          >
            <Download size={14} />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="settings-action-card">
          <div>
            <div className="settings-action-title">Reset to Sample Demo Data</div>
            <div className="settings-action-desc">
              Restore realistic sample salary, food, bills, and education transactions
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onRequestResetDemo}
          >
            <RotateCcw size={14} />
            <span>Reset Demo</span>
          </button>
        </div>

        <div className="settings-action-card">
          <div>
            <div className="settings-action-title">Delete All Transactions</div>
            <div className="settings-action-desc">
              Permanently clear all stored transactions from LocalStorage
            </div>
          </div>
          <button
            type="button"
            className="btn btn-danger-outline btn-sm"
            onClick={onRequestDeleteAll}
            disabled={transactions.length === 0}
          >
            <Trash2 size={14} />
            <span>Delete All</span>
          </button>
        </div>
      </section>
    </div>
  );
}
