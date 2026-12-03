import { CATEGORY_COLORS } from './storage.js';

/**
 * Formats a numeric value into a localized currency string.
 */
export function formatCurrency(amount, currencyCode = 'USD') {
  const num = Number(amount) || 0;
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  } catch {
    return `$${num.toFixed(2)}`;
  }
}

/**
 * Formats YYYY-MM-DD date strings cleanly without timezone drift.
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Formats YYYY-MM month keys into readable labels like "Dec 2026".
 */
export function formatMonthLabel(monthKey, long = false) {
  if (!monthKey || monthKey === 'all') return 'All Months';
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr) - 1;
  const date = new Date(year, month, 1);
  return date.toLocaleDateString('en-US', {
    month: long ? 'long' : 'short',
    year: 'numeric',
  });
}

/**
 * Returns the YYYY-MM month key for a transaction date string.
 */
export function getMonthKey(dateStr) {
  if (!dateStr || dateStr.length < 7) return '';
  return dateStr.slice(0, 7);
}

/**
 * Returns today's date in YYYY-MM-DD local time.
 */
export function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Returns the current YYYY-MM string in local time.
 */
export function getCurrentMonthKey() {
  return getTodayDateString().slice(0, 7);
}

/**
 * Extracts unique sorted month keys (newest first) from transactions.
 */
export function getAvailableMonths(transactions) {
  const set = new Set();
  transactions.forEach((tx) => {
    const key = getMonthKey(tx.date);
    if (key) set.add(key);
  });
  return Array.from(set).sort((a, b) => b.localeCompare(a));
}

/**
 * Filters transactions by search query, category, type, and month/date.
 */
export function filterTransactions(
  transactions,
  { searchQuery = '', category = 'All', type = 'all', month = 'all', date = '' } = {}
) {
  const query = searchQuery.trim().toLowerCase();

  return transactions
    .filter((tx) => {
      if (type !== 'all' && tx.type !== type) return false;
      if (category !== 'All' && tx.category !== category) return false;
      if (month !== 'all' && getMonthKey(tx.date) !== month) return false;
      if (date && tx.date !== date) return false;
      if (query) {
        const inTitle = tx.title.toLowerCase().includes(query);
        const inCategory = tx.category.toLowerCase().includes(query);
        const inDesc = (tx.description || '').toLowerCase().includes(query);
        if (!inTitle && !inCategory && !inDesc) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const dateDiff = b.date.localeCompare(a.date);
      if (dateDiff !== 0) return dateDiff;
      return b.id.localeCompare(a.id);
    });
}

/**
 * Calculates total income, total expenses, balance, and monthly savings.
 * When selectedMonth is 'all', monthlySavings reflects the current calendar month
 * (or latest month with transactions if current month has none).
 */
export function calculateSummary(transactions, selectedMonth = 'all') {
  const scoped =
    selectedMonth && selectedMonth !== 'all'
      ? transactions.filter((tx) => getMonthKey(tx.date) === selectedMonth)
      : transactions;

  let totalIncome = 0;
  let totalExpenses = 0;

  scoped.forEach((tx) => {
    const amt = Number(tx.amount) || 0;
    if (tx.type === 'income') {
      totalIncome += amt;
    } else {
      totalExpenses += amt;
    }
  });

  const balance = totalIncome - totalExpenses;

  // Determine the month used for the "Monthly Savings" card
  let savingsMonth = selectedMonth;
  if (!savingsMonth || savingsMonth === 'all') {
    const currentMonth = getCurrentMonthKey();
    const hasCurrentMonth = transactions.some((tx) => getMonthKey(tx.date) === currentMonth);
    if (hasCurrentMonth) {
      savingsMonth = currentMonth;
    } else {
      const available = getAvailableMonths(transactions);
      savingsMonth = available[0] || currentMonth;
    }
  }

  let monthIncome = 0;
  let monthExpenses = 0;
  transactions.forEach((tx) => {
    if (getMonthKey(tx.date) === savingsMonth) {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') monthIncome += amt;
      else monthExpenses += amt;
    }
  });

  const monthlySavings = monthIncome - monthExpenses;
  const savingsRate =
    monthIncome > 0 ? Math.round((monthlySavings / monthIncome) * 100) : 0;

  return {
    totalIncome,
    totalExpenses,
    balance,
    monthlySavings,
    monthIncome,
    monthExpenses,
    savingsMonth,
    savingsRate,
    transactionCount: scoped.length,
  };
}

/**
 * Groups transactions by month (chronological ascending) for bar and trend charts.
 */
export function getMonthlySeries(transactions) {
  const monthMap = new Map();

  transactions.forEach((tx) => {
    const key = getMonthKey(tx.date);
    if (!key) return;
    if (!monthMap.has(key)) {
      monthMap.set(key, {
        monthKey: key,
        month: formatMonthLabel(key, false),
        income: 0,
        expenses: 0,
        savings: 0,
      });
    }
    const entry = monthMap.get(key);
    const amt = Number(tx.amount) || 0;
    if (tx.type === 'income') {
      entry.income += amt;
    } else {
      entry.expenses += amt;
    }
    entry.savings = entry.income - entry.expenses;
  });

  return Array.from(monthMap.values())
    .sort((a, b) => a.monthKey.localeCompare(b.monthKey))
    .map((item) => ({
      ...item,
      income: Number(item.income.toFixed(2)),
      expenses: Number(item.expenses.toFixed(2)),
      savings: Number(item.savings.toFixed(2)),
    }));
}

/**
 * Aggregates expense totals by category for pie chart and breakdown lists.
 */
export function getCategoryExpenseBreakdown(transactions) {
  const catMap = new Map();
  let totalExpense = 0;

  transactions.forEach((tx) => {
    if (tx.type !== 'expense') return;
    const amt = Number(tx.amount) || 0;
    totalExpense += amt;
    catMap.set(tx.category, (catMap.get(tx.category) || 0) + amt);
  });

  return Array.from(catMap.entries())
    .map(([name, value]) => ({
      name,
      value: Number(value.toFixed(2)),
      percentage: totalExpense > 0 ? Number(((value / totalExpense) * 100).toFixed(1)) : 0,
      color: CATEGORY_COLORS[name] || '#64748b',
    }))
    .sort((a, b) => b.value - a.value);
}

/**
 * Exports transactions array to a downloadable CSV string.
 */
export function transactionsToCSV(transactions) {
  const header = ['ID', 'Title', 'Type', 'Category', 'Amount', 'Date', 'Description'];
  const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = transactions.map((tx) => [
    escape(tx.id),
    escape(tx.title),
    escape(tx.type),
    escape(tx.category),
    Number(tx.amount).toFixed(2),
    escape(tx.date),
    escape(tx.description || ''),
  ]);
  return [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
}
