export const CATEGORIES = [
  'Food',
  'Shopping',
  'Transportation',
  'Entertainment',
  'Education',
  'Healthcare',
  'Bills',
  'Salary',
  'Freelance',
  'Other',
];

export const CATEGORY_COLORS = {
  Food: '#f97316',
  Shopping: '#ec4899',
  Transportation: '#3b82f6',
  Entertainment: '#8b5cf6',
  Education: '#06b6d4',
  Healthcare: '#14b8a6',
  Bills: '#f59e0b',
  Salary: '#10b981',
  Freelance: '#22c55e',
  Other: '#64748b',
};

export const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'US Dollar ($)' },
  { code: 'INR', symbol: '₹', label: 'Indian Rupee (₹)' },
  { code: 'EUR', symbol: '€', label: 'Euro (€)' },
  { code: 'GBP', symbol: '£', label: 'British Pound (£)' },
];

const STORAGE_KEYS = {
  TRANSACTIONS: 'expense_tracker_transactions_v1',
  INITIALIZED: 'expense_tracker_initialized_v1',
  SETTINGS: 'expense_tracker_settings_v1',
};

const DEFAULT_SETTINGS = {
  currency: 'USD',
  monthlyBudget: 3000,
};

/**
 * Generates realistic sample transactions across recent months up to Dec 2026.
 * Uses relative/current-year dates so charts and monthly savings look realistic on first load.
 */
export function getSampleTransactions() {
  return [
    // December 2026 (Current Month)
    {
      id: 'tx-dec-1',
      title: 'Monthly Tech Salary',
      amount: 5200,
      type: 'income',
      category: 'Salary',
      date: '2026-12-01',
      description: 'December base salary direct deposit',
    },
    {
      id: 'tx-dec-2',
      title: 'Apartment Rent & Utilities',
      amount: 1350,
      type: 'expense',
      category: 'Bills',
      date: '2026-12-01',
      description: 'Monthly rent, water, and high-speed fiber internet',
    },
    {
      id: 'tx-dec-3',
      title: 'Whole Foods Groceries',
      amount: 142.8,
      type: 'expense',
      category: 'Food',
      date: '2026-12-02',
      description: 'Weekly organic produce and pantry essentials',
    },
    {
      id: 'tx-dec-4',
      title: 'Metro Transit Monthly Pass',
      amount: 68.5,
      type: 'expense',
      category: 'Transportation',
      date: '2026-12-02',
      description: 'Unlimited city rail and bus commuter pass',
    },
    {
      id: 'tx-dec-5',
      title: 'System Design Course & Books',
      amount: 119.0,
      type: 'expense',
      category: 'Education',
      date: '2026-12-03',
      description: 'Online engineering interview prep & reference book',
    },
    {
      id: 'tx-dec-6',
      title: 'UI/UX Freelance Consultation',
      amount: 650,
      type: 'income',
      category: 'Freelance',
      date: '2026-12-03',
      description: 'Landing page audit and prototype review',
    },
    {
      id: 'tx-dec-7',
      title: 'Winter Jacket & Sneakers',
      amount: 185.0,
      type: 'expense',
      category: 'Shopping',
      date: '2026-12-03',
      description: 'Seasonal apparel order',
    },
    {
      id: 'tx-dec-8',
      title: 'IMAX Cinema & Dinner',
      amount: 64.0,
      type: 'expense',
      category: 'Entertainment',
      date: '2026-12-02',
      description: 'Weekend movie tickets and snacks',
    },

    // November 2026
    {
      id: 'tx-nov-1',
      title: 'Monthly Tech Salary',
      amount: 5200,
      type: 'income',
      category: 'Salary',
      date: '2026-11-01',
      description: 'November salary deposit',
    },
    {
      id: 'tx-nov-2',
      title: 'Apartment Rent & Utilities',
      amount: 1350,
      type: 'expense',
      category: 'Bills',
      date: '2026-11-02',
      description: 'Monthly rent and electricity bill',
    },
    {
      id: 'tx-nov-3',
      title: 'React & Cloud Certification',
      amount: 199.0,
      type: 'expense',
      category: 'Education',
      date: '2026-11-07',
      description: 'Cloud practitioner exam voucher and study guide',
    },
    {
      id: 'tx-nov-4',
      title: 'Trader Joe’s & Cafe',
      amount: 215.4,
      type: 'expense',
      category: 'Food',
      date: '2026-11-12',
      description: 'Groceries and coffee shop lunches',
    },
    {
      id: 'tx-nov-5',
      title: 'Dental Checkup & Pharmacy',
      amount: 135.0,
      type: 'expense',
      category: 'Healthcare',
      date: '2026-11-15',
      description: 'Routine dental cleaning and vitamins',
    },
    {
      id: 'tx-nov-6',
      title: 'Black Friday Desk Gear',
      amount: 289.99,
      type: 'expense',
      category: 'Shopping',
      date: '2026-11-24',
      description: 'Mechanical keyboard and ergonomic mouse pad',
    },
    {
      id: 'tx-nov-7',
      title: 'Uber & Airport Shuttle',
      amount: 94.2,
      type: 'expense',
      category: 'Transportation',
      date: '2026-11-26',
      description: 'Holiday travel rideshare',
    },
    {
      id: 'tx-nov-8',
      title: 'Streaming & Concert Ticket',
      amount: 112.0,
      type: 'expense',
      category: 'Entertainment',
      date: '2026-11-28',
      description: 'Music festival pass and monthly subscriptions',
    },

    // October 2026
    {
      id: 'tx-oct-1',
      title: 'Monthly Tech Salary',
      amount: 5000,
      type: 'income',
      category: 'Salary',
      date: '2026-10-01',
      description: 'October salary deposit',
    },
    {
      id: 'tx-oct-2',
      title: 'Freelance Web App Build',
      amount: 900,
      type: 'income',
      category: 'Freelance',
      date: '2026-10-18',
      description: 'Portfolio dashboard for local client',
    },
    {
      id: 'tx-oct-3',
      title: 'Apartment Rent & Utilities',
      amount: 1340,
      type: 'expense',
      category: 'Bills',
      date: '2026-10-02',
      description: 'Monthly rent and utilities',
    },
    {
      id: 'tx-oct-4',
      title: 'Dining & Groceries',
      amount: 340.5,
      type: 'expense',
      category: 'Food',
      date: '2026-10-14',
      description: 'Weekly groceries and team dinner',
    },
    {
      id: 'tx-oct-5',
      title: 'Running Shoes',
      amount: 145.0,
      type: 'expense',
      category: 'Shopping',
      date: '2026-10-20',
      description: 'Athletic footwear',
    },
    {
      id: 'tx-oct-6',
      title: 'Fuel & Car Maintenance',
      amount: 128.0,
      type: 'expense',
      category: 'Transportation',
      date: '2026-10-23',
      description: 'Gasoline and oil change',
    },

    // September 2026
    {
      id: 'tx-sep-1',
      title: 'Monthly Tech Salary',
      amount: 5000,
      type: 'income',
      category: 'Salary',
      date: '2026-09-01',
      description: 'September salary deposit',
    },
    {
      id: 'tx-sep-2',
      title: 'Apartment Rent & Utilities',
      amount: 1340,
      type: 'expense',
      category: 'Bills',
      date: '2026-09-02',
      description: 'Monthly rent and utilities',
    },
    {
      id: 'tx-sep-3',
      title: 'University Semester Textbooks',
      amount: 245.0,
      type: 'expense',
      category: 'Education',
      date: '2026-09-08',
      description: 'Algorithms and distributed systems textbooks',
    },
    {
      id: 'tx-sep-4',
      title: 'Groceries & Meal Prep',
      amount: 295.0,
      type: 'expense',
      category: 'Food',
      date: '2026-09-16',
      description: 'Monthly grocery runs',
    },
    {
      id: 'tx-sep-5',
      title: 'Indie Gaming & Music',
      amount: 58.0,
      type: 'expense',
      category: 'Entertainment',
      date: '2026-09-22',
      description: 'Game purchase and Spotify',
    },

    // August 2026
    {
      id: 'tx-aug-1',
      title: 'Monthly Tech Salary',
      amount: 5000,
      type: 'income',
      category: 'Salary',
      date: '2026-08-01',
      description: 'August salary deposit',
    },
    {
      id: 'tx-aug-2',
      title: 'Apartment Rent & Utilities',
      amount: 1340,
      type: 'expense',
      category: 'Bills',
      date: '2026-08-02',
      description: 'Monthly rent and summer AC bill',
    },
    {
      id: 'tx-aug-3',
      title: 'Summer Groceries & Dining',
      amount: 310.0,
      type: 'expense',
      category: 'Food',
      date: '2026-08-14',
      description: 'Supermarket and weekend brunch',
    },
    {
      id: 'tx-aug-4',
      title: 'Train Tickets & Commute',
      amount: 112.0,
      type: 'expense',
      category: 'Transportation',
      date: '2026-08-19',
      description: 'Intercity rail pass',
    },
    {
      id: 'tx-aug-5',
      title: 'Annual Vision Exam',
      amount: 160.0,
      type: 'expense',
      category: 'Healthcare',
      date: '2026-08-25',
      description: 'Eye exam and contact lenses',
    },
  ];
}

/**
 * Loads transactions from LocalStorage. Seeds realistic demo data only on first launch.
 */
export function loadTransactions() {
  try {
    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    const raw = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);

    if (!initialized) {
      const sample = getSampleTransactions();
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(sample));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
      return sample;
    }

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load transactions from LocalStorage:', error);
    return [];
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  } catch (error) {
    console.error('Failed to save transactions to LocalStorage:', error);
  }
}

export function resetToSampleData() {
  const sample = getSampleTransactions();
  saveTransactions(sample);
  return sample;
}

export function clearAllTransactions() {
  saveTransactions([]);
  return [];
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch (error) {
    console.error('Failed to load settings from LocalStorage:', error);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings to LocalStorage:', error);
  }
}
