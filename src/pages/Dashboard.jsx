import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ArrowRight,
} from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import IncomeExpenseChart from '../components/IncomeExpenseChart';
import ExpenseChart from '../components/ExpenseChart';
import SpendingTrendChart from '../components/SpendingTrendChart';
import TransactionList from '../components/TransactionList';
import {
  calculateSummary,
  filterTransactions,
  formatCurrency,
  formatMonthLabel,
  getCategoryExpenseBreakdown,
  getMonthlySeries,
} from '../utils/calculations';

export default function Dashboard({
  transactions,
  searchQuery,
  selectedMonth,
  settings,
  onEdit,
  onDelete,
  onAddNew,
  onNavigate,
  onClearGlobalFilters,
}) {
  const { currency, monthlyBudget } = settings;

  const filteredTransactions = filterTransactions(transactions, {
    searchQuery,
    month: selectedMonth,
  });

  const summary = calculateSummary(
    searchQuery ? filteredTransactions : transactions,
    selectedMonth
  );

  // Multi-month charts reflect search query if active, and show full monthly history
  const chartSource = searchQuery
    ? filterTransactions(transactions, { searchQuery })
    : transactions;

  const monthlySeries = getMonthlySeries(chartSource);
  const categoryBreakdown = getCategoryExpenseBreakdown(filteredTransactions);
  const recentTransactions = filteredTransactions.slice(0, 6);

  const periodLabel =
    selectedMonth === 'all' ? 'All Time' : formatMonthLabel(selectedMonth, true);
  const savingsMonthLabel = formatMonthLabel(summary.savingsMonth, false);

  const budgetUsed = summary.monthExpenses;
  const budgetPct =
    monthlyBudget > 0 ? Math.min(100, Math.round((budgetUsed / monthlyBudget) * 100)) : 0;
  const isOverBudget = monthlyBudget > 0 && budgetUsed > monthlyBudget;

  return (
    <>
      {/* 4 Summary Cards */}
      <section className="summary-grid" aria-label="Financial summary">
        <SummaryCard
          title="Total Balance"
          amount={summary.balance}
          currency={currency}
          icon={Wallet}
          variant="balance"
          subtitle={periodLabel}
          badgeText={`${summary.transactionCount} txns`}
          badgeTone="neutral"
        />
        <SummaryCard
          title="Total Income"
          amount={summary.totalIncome}
          currency={currency}
          icon={TrendingUp}
          variant="income"
          subtitle={periodLabel}
          badgeText="Inflow"
          badgeTone="positive"
        />
        <SummaryCard
          title="Total Expenses"
          amount={summary.totalExpenses}
          currency={currency}
          icon={TrendingDown}
          variant="expense"
          subtitle={periodLabel}
          badgeText="Outflow"
          badgeTone="negative"
        />
        <SummaryCard
          title="Monthly Savings"
          amount={summary.monthlySavings}
          currency={currency}
          icon={PiggyBank}
          variant="savings"
          subtitle={`For ${savingsMonthLabel}`}
          badgeText={`${summary.savingsRate}% rate`}
          badgeTone={summary.monthlySavings >= 0 ? 'positive' : 'negative'}
        />
      </section>

      {/* Monthly Budget Progress */}
      {monthlyBudget > 0 && (
        <section className="card budget-card">
          <div className="budget-header">
            <div>
              <h2 className="card-title">
                Monthly Budget Tracker ({savingsMonthLabel})
              </h2>
              <p className="card-subtitle">
                {isOverBudget
                  ? `Over budget by ${formatCurrency(budgetUsed - monthlyBudget, currency)}`
                  : `${formatCurrency(monthlyBudget - budgetUsed, currency)} remaining of ${formatCurrency(monthlyBudget, currency)} target`}
              </p>
            </div>
            <span
              className={`trend-pill ${isOverBudget ? 'negative' : budgetPct > 80 ? 'neutral' : 'positive'} tabular-nums`}
            >
              {budgetPct}% used
            </span>
          </div>
          <div className="budget-track">
            <div
              className="budget-fill"
              style={{
                width: `${budgetPct}%`,
                backgroundColor: isOverBudget
                  ? '#ef4444'
                  : budgetPct > 80
                    ? '#f59e0b'
                    : '#10b981',
              }}
            />
          </div>
        </section>
      )}

      {/* Primary Charts Row */}
      <section className="charts-grid-2" aria-label="Primary charts">
        <IncomeExpenseChart data={monthlySeries} currency={currency} />
        <ExpenseChart
          data={categoryBreakdown}
          currency={currency}
          periodLabel={periodLabel}
        />
      </section>

      {/* Spending Trend Chart */}
      <section aria-label="Monthly spending trend">
        <SpendingTrendChart data={monthlySeries} currency={currency} />
      </section>

      {/* Recent Transactions */}
      <section className="card" aria-label="Recent transactions">
        <div className="card-header">
          <div>
            <h2 className="card-title">Recent Transactions</h2>
            <p className="card-subtitle">
              Latest activity ({periodLabel}
              {searchQuery ? ` • matching "${searchQuery}"` : ''})
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigate('transactions')}
          >
            <span>View All</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <TransactionList
          transactions={recentTransactions}
          currency={currency}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddNew={onAddNew}
          onClearFilters={onClearGlobalFilters}
          hasActiveFilters={Boolean(searchQuery || selectedMonth !== 'all')}
          totalStoredCount={transactions.length}
          compact
        />
      </section>
    </>
  );
}
