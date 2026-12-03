import { useState, useEffect, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TransactionForm from './components/TransactionForm';
import ConfirmModal from './components/ConfirmModal';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import {
  clearAllTransactions,
  loadSettings,
  loadTransactions,
  resetToSampleData,
  saveSettings,
  saveTransactions,
} from './utils/storage';
import { calculateSummary, getAvailableMonths } from './utils/calculations';

export default function App() {
  const [transactions, setTransactions] = useState(() => loadTransactions());
  const [settings, setSettings] = useState(() => loadSettings());
  const [activePage, setActivePage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Transaction Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Confirmation Modal state
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: 'Confirm',
    confirmVariant: 'danger',
    onConfirm: null,
  });

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState('');

  const notify = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const availableMonths = getAvailableMonths(transactions);
  const overallSummary = calculateSummary(transactions, 'all');
  const effectiveSelectedMonth =
    selectedMonth === 'all' || availableMonths.includes(selectedMonth)
      ? selectedMonth
      : 'all';

  const handleOpenAddModal = () => {
    setEditingTransaction(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (tx) => {
    setEditingTransaction(tx);
    setIsFormOpen(true);
  };

  const handleSaveTransaction = (txData) => {
    setTransactions((prev) => {
      const exists = prev.some((item) => item.id === txData.id);
      if (exists) {
        return prev.map((item) => (item.id === txData.id ? txData : item));
      }
      return [txData, ...prev];
    });
    setIsFormOpen(false);
    setEditingTransaction(null);
    notify(editingTransaction ? 'Transaction updated' : 'Transaction added');
  };

  const closeConfirm = () => {
    setConfirmState((prev) => ({ ...prev, isOpen: false, onConfirm: null }));
  };

  const handleRequestDeleteTransaction = (tx) => {
    setConfirmState({
      isOpen: true,
      title: 'Delete Transaction',
      message: `Are you sure you want to permanently delete "${tx.title}"? This action cannot be undone.`,
      confirmLabel: 'Delete',
      confirmVariant: 'danger',
      onConfirm: () => {
        setTransactions((prev) => prev.filter((item) => item.id !== tx.id));
        closeConfirm();
        notify('Transaction deleted');
      },
    });
  };

  const handleRequestResetDemo = () => {
    setConfirmState({
      isOpen: true,
      title: 'Reset to Sample Data',
      message:
        'This will replace your current transactions with the realistic sample dataset. Do you want to continue?',
      confirmLabel: 'Reset Demo Data',
      confirmVariant: 'primary',
      onConfirm: () => {
        const sample = resetToSampleData();
        setTransactions(sample);
        setSearchQuery('');
        setSelectedMonth('all');
        closeConfirm();
        notify('Sample demo data restored');
      },
    });
  };

  const handleRequestDeleteAll = () => {
    setConfirmState({
      isOpen: true,
      title: 'Delete All Transactions',
      message:
        'Are you sure you want to delete all stored transactions? Your balance and charts will be cleared.',
      confirmLabel: 'Delete All',
      confirmVariant: 'danger',
      onConfirm: () => {
        const empty = clearAllTransactions();
        setTransactions(empty);
        setSearchQuery('');
        setSelectedMonth('all');
        closeConfirm();
        notify('All transactions deleted');
      },
    });
  };

  const handleClearGlobalFilters = () => {
    setSearchQuery('');
    setSelectedMonth('all');
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        transactionCount={transactions.length}
        totalBalance={overallSummary.balance}
        currency={settings.currency}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <div className="main-wrapper">
        <Header
          activePage={activePage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedMonth={effectiveSelectedMonth}
          onMonthChange={setSelectedMonth}
          availableMonths={availableMonths}
          onAddTransaction={handleOpenAddModal}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className="page-content">
          {activePage === 'dashboard' && (
            <Dashboard
              transactions={transactions}
              searchQuery={searchQuery}
              selectedMonth={effectiveSelectedMonth}
              settings={settings}
              onEdit={handleOpenEditModal}
              onDelete={handleRequestDeleteTransaction}
              onAddNew={handleOpenAddModal}
              onNavigate={setActivePage}
              onClearGlobalFilters={handleClearGlobalFilters}
            />
          )}

          {activePage === 'transactions' && (
            <Transactions
              transactions={transactions}
              searchQuery={searchQuery}
              selectedMonth={effectiveSelectedMonth}
              settings={settings}
              onEdit={handleOpenEditModal}
              onDelete={handleRequestDeleteTransaction}
              onAddNew={handleOpenAddModal}
              onClearGlobalFilters={handleClearGlobalFilters}
            />
          )}

          {activePage === 'analytics' && (
            <Analytics
              transactions={transactions}
              searchQuery={searchQuery}
              selectedMonth={effectiveSelectedMonth}
              settings={settings}
            />
          )}

          {activePage === 'settings' && (
            <Settings
              transactions={transactions}
              settings={settings}
              onUpdateSettings={setSettings}
              onRequestResetDemo={handleRequestResetDemo}
              onRequestDeleteAll={handleRequestDeleteAll}
              onNotify={notify}
            />
          )}
        </main>
      </div>

      {isFormOpen && (
        <TransactionForm
          key={editingTransaction ? editingTransaction.id : 'new'}
          editingTransaction={editingTransaction}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTransaction(null);
          }}
          onSave={handleSaveTransaction}
        />
      )}

      <ConfirmModal
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel={confirmState.confirmLabel}
        confirmVariant={confirmState.confirmVariant}
        onConfirm={confirmState.onConfirm}
        onCancel={closeConfirm}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={17} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
