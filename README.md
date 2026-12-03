# Ledgerly — Personal Expense Tracker Dashboard

A modern, responsive SaaS-style Personal Expense Tracker web application built with **React**, **Vite**, **Recharts**, **Lucide React**, and **CSS3**. Designed to run completely locally in the browser with zero backend dependencies or API keys, persisting all financial records and user preferences in `localStorage`.

---

## Features

- **Financial Summary Dashboard**
  - Real-time calculation of **Total Balance**, **Total Income**, **Total Expenses**, and **Monthly Savings** (with savings rate percentage).
  - **Monthly Budget Tracker** comparing active month expenses against a configurable target.
  - **Recent Transactions** overview with quick edit and delete actions.

- **Interactive Analytics & Charts (Recharts)**
  - **Monthly Income vs Expenses** grouped bar chart for side-by-side cash flow comparison.
  - **Expenses by Category** donut pie chart with percentage breakdown and centered total.
  - **Monthly Spending Trend** area chart tracking monthly spending alongside net savings over time.
  - Ranked **Category Breakdown** progress bars and key financial KPIs (Savings Rate, Average Monthly Expense, Top Expense Category).

- **Complete Transaction Management (CRUD)**
  - Clean modal form to **add** and **edit** income or expense transactions with inline validation.
  - Supports 10 categories: `Food`, `Shopping`, `Transportation`, `Entertainment`, `Education`, `Healthcare`, `Bills`, `Salary`, `Freelance`, and `Other`.
  - Custom confirmation dialog before deleting transactions.

- **Search, Filtering & Export**
  - Global **search bar** filtering by transaction title, category, or description.
  - **Month filter** across all views plus **type** (`All` / `Income` / `Expense`), **category**, and **exact date** filters on the Transactions page.
  - One-click **CSV Export** for spreadsheets and backups.

- **Persistence & Settings**
  - Automatic persistence via browser `localStorage` (retains user edits, additions, and deletions across page reloads).
  - Pre-seeded realistic sample transactions spanning multiple months (fully editable and deletable).
  - Settings page for **Display Currency** (`USD`, `INR`, `EUR`, `GBP`), **Monthly Budget Target**, **Reset to Sample Data**, and **Delete All Transactions** (with confirmation).

- **Responsive Design**
  - Desktop sidebar navigation, tablet two-column layouts, and mobile drawer menu + card-based transaction list.

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend Framework | React 19 (ES6+ Hooks) |
| Build Tool | Vite 8 |
| Styling | Pure CSS3 (Custom Properties, Grid, Flexbox — no CSS frameworks) |
| Charts & Visualizations | Recharts |
| Icons | Lucide React |
| Persistence | Browser `localStorage` |

---

## Project Structure

```text
Personal Expense Tracker/
├── docs/
│   ├── analytics.png
│   ├── dashboard.png
│   └── transactions.png
├── index.html
├── package.json
├── README.md
└── src/
    ├── components/
    │   ├── ConfirmModal.jsx
    │   ├── ExpenseChart.jsx
    │   ├── Header.jsx
    │   ├── IncomeExpenseChart.jsx
    │   ├── Sidebar.jsx
    │   ├── SpendingTrendChart.jsx
    │   ├── SummaryCard.jsx
    │   ├── TransactionForm.jsx
    │   └── TransactionList.jsx
    ├── pages/
    │   ├── Analytics.jsx
    │   ├── Dashboard.jsx
    │   ├── Settings.jsx
    │   └── Transactions.jsx
    ├── utils/
    │   ├── calculations.js
    │   └── storage.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (v9+ recommended)

### Installation & Running Locally

1. **Navigate to the project directory:**
   ```bash
   cd "Personal Expense Tracker"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (typically `http://localhost:5173`).

### Additional Scripts

- **Run linter:**
  ```bash
  npm run lint
  ```
- **Create a production build:**
  ```bash
  npm run build
  ```
- **Preview the production build locally:**
  ```bash
  npm run preview
  ```

---

## Screenshots

### Main Dashboard
![Ledgerly Financial Dashboard](docs/dashboard.png)

### Transactions Management
![Ledgerly Transactions Page](docs/transactions.png)

### Expense Analytics
![Ledgerly Analytics Page](docs/analytics.png)
