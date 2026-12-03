import { Award, Percent, CalendarRange } from 'lucide-react';
import IncomeExpenseChart from '../components/IncomeExpenseChart';
import ExpenseChart from '../components/ExpenseChart';
import SpendingTrendChart from '../components/SpendingTrendChart';
import {
  calculateSummary,
  filterTransactions,
  formatCurrency,
  formatMonthLabel,
  getCategoryExpenseBreakdown,
  getMonthlySeries,
} from '../utils/calculations';

export default function Analytics({
  transactions,
  searchQuery,
  selectedMonth,
  settings,
}) {
  const { currency } = settings;

  const filtered = filterTransactions(transactions, {
    searchQuery,
    month: selectedMonth,
  });

  const summary = calculateSummary(filtered, selectedMonth);
  const categoryBreakdown = getCategoryExpenseBreakdown(filtered);
  const monthlySeries = getMonthlySeries(
    searchQuery ? filterTransactions(transactions, { searchQuery }) : transactions
  );

  const avgMonthlySpend =
    monthlySeries.length > 0
      ? monthlySeries.reduce((sum, m) => sum + m.expenses, 0) / monthlySeries.length
      : 0;

  const overallSavingsRate =
    summary.totalIncome > 0
      ? Math.round(((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100)
      : 0;

  const topCategory = categoryBreakdown[0] || null;
  const periodLabel =
    selectedMonth === 'all' ? 'All Time' : formatMonthLabel(selectedMonth, true);

  return (
    <>
      <section className="kpi-strip" aria-label="Analytics highlights">
        <div className="summary-card">
          <div className="summary-card-top">
            <span className="summary-label">Savings Rate</span>
            <div className="summary-icon-badge income">
              <Percent size={18} />
            </div>
          </div>
          <div className="summary-amount tabular-nums">{overallSavingsRate}%</div>
          <div className="summary-footer">
            <span>Share of income saved ({periodLabel})</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-top">
            <span className="summary-label">Avg. Monthly Expense</span>
            <div className="summary-icon-badge expense">
              <CalendarRange size={18} />
            </div>
          </div>
          <div className="summary-amount tabular-nums">
            {formatCurrency(avgMonthlySpend, currency)}
          </div>
          <div className="summary-footer">
            <span>Across {monthlySeries.length} active month(s)</span>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-top">
            <span className="summary-label">Top Expense Category</span>
            <div className="summary-icon-badge balance">
              <Award size={18} />
            </div>
          </div>
          <div className="summary-amount">
            {topCategory ? topCategory.name : '—'}
          </div>
          <div className="summary-footer">
            <span>
              {topCategory
                ? `${formatCurrency(topCategory.value, currency)} (${topCategory.percentage}%)`
                : 'No expenses in selected period'}
            </span>
          </div>
        </div>
      </section>

      <section className="charts-grid-equal">
        <IncomeExpenseChart data={monthlySeries} currency={currency} />
        <SpendingTrendChart data={monthlySeries} currency={currency} />
      </section>

      <section className="charts-grid-equal">
        <ExpenseChart
          data={categoryBreakdown}
          currency={currency}
          periodLabel={periodLabel}
        />

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Category Breakdown</h2>
              <p className="card-subtitle">
                Ranked expense categories ({periodLabel})
              </p>
            </div>
          </div>

          {categoryBreakdown.length === 0 ? (
            <div className="empty-state empty-state-compact">
              <h3 className="empty-state-title">No category data</h3>
              <p className="empty-state-text">
                Record an expense transaction to see ranked category totals.
              </p>
            </div>
          ) : (
            <div className="breakdown-list">
              {categoryBreakdown.map((item) => (
                <div key={item.name} className="breakdown-row">
                  <div className="breakdown-meta">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        className="pie-dot"
                        style={{ backgroundColor: item.color }}
                      />
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                        {item.name}
                      </span>
                    </div>
                    <span className="tabular-nums" style={{ fontWeight: 600 }}>
                      {formatCurrency(item.value, currency)}{' '}
                      <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                        ({item.percentage}%)
                      </span>
                    </span>
                  </div>
                  <div className="breakdown-track">
                    <div
                      className="breakdown-fill"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
