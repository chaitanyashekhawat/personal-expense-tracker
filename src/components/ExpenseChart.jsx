import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

function CustomTooltip({ active, payload, currency }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{item.name}</div>
      <div className="chart-tooltip-row">
        <span className="chart-tooltip-key">Spent</span>
        <span className="chart-tooltip-val tabular-nums">
          {formatCurrency(item.value, currency)}
        </span>
      </div>
      <div className="chart-tooltip-row">
        <span className="chart-tooltip-key">Share</span>
        <span className="chart-tooltip-val tabular-nums">{item.percentage}%</span>
      </div>
    </div>
  );
}

export default function ExpenseChart({ data, currency, periodLabel }) {
  const totalExpenses = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Expenses by Category</h2>
          <p className="card-subtitle">
            Spending distribution ({periodLabel})
          </p>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="empty-state empty-state-compact">
          <div className="empty-state-icon">
            <PieIcon size={22} />
          </div>
          <h3 className="empty-state-title">No expense breakdown</h3>
          <p className="empty-state-text">
            No expense records match the active filter for this period.
          </p>
        </div>
      ) : (
        <div className="pie-layout">
          <div className="pie-chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={88}
                  paddingAngle={3}
                  stroke="#ffffff"
                  strokeWidth={2}
                  isAnimationActive={false}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip currency={currency} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pie-center-label">
              <div className="pie-center-title">Total</div>
              <div className="pie-center-value tabular-nums">
                {formatCurrency(totalExpenses, currency)}
              </div>
            </div>
          </div>

          <div className="pie-legend">
            {data.map((item) => (
              <div key={item.name} className="pie-legend-item">
                <div className="pie-legend-left">
                  <span
                    className="pie-dot"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="pie-name" title={item.name}>
                    {item.name}
                  </span>
                </div>
                <span className="pie-pct tabular-nums">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
