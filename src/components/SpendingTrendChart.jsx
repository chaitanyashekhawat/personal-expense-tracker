import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { TrendingUp } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

function CustomTooltip({ active, payload, label, currency }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="chart-tooltip-row">
          <span className="chart-tooltip-key">
            <span
              className="chart-tooltip-dot"
              style={{ backgroundColor: entry.color }}
            />
            {entry.name}
          </span>
          <span className="chart-tooltip-val tabular-nums">
            {formatCurrency(entry.value, currency)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function SpendingTrendChart({ data, currency }) {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Monthly Spending Trend</h2>
          <p className="card-subtitle">
            Expense trajectory and net monthly savings over time
          </p>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="empty-state empty-state-compact">
          <div className="empty-state-icon">
            <TrendingUp size={22} />
          </div>
          <h3 className="empty-state-title">No trend data available</h3>
          <p className="empty-state-text">
            Add transactions across dates to visualize your monthly spending trend.
          </p>
        </div>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 14, left: 0, bottom: 4 }}
            >
              <defs>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={64}
                tickFormatter={(val) =>
                  Math.abs(val) >= 1000 ? `${(val / 1000).toFixed(1)}k` : `${val}`
                }
              />
              <Tooltip content={<CustomTooltip currency={currency} />} />
              <Legend
                iconType="circle"
                iconSize={9}
                wrapperStyle={{ fontSize: '0.82rem', paddingTop: 8 }}
              />
              <Area
                type="monotone"
                dataKey="expenses"
                name="Monthly Spending"
                stroke="#ef4444"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#expenseGrad)"
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="savings"
                name="Net Savings"
                stroke="#2563eb"
                strokeWidth={2.2}
                fillOpacity={1}
                fill="url(#savingsGrad)"
                activeDot={{ r: 5 }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
