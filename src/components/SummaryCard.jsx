import { formatCurrency } from '../utils/calculations';

export default function SummaryCard({
  title,
  amount,
  currency,
  icon: Icon,
  variant = 'balance',
  subtitle,
  badgeText,
  badgeTone = 'neutral',
}) {
  const isNegativeSavings = variant === 'savings' && amount < 0;

  return (
    <div className="summary-card">
      <div className="summary-card-top">
        <span className="summary-label">{title}</span>
        <div
          className={`summary-icon-badge ${variant} ${
            isNegativeSavings ? 'negative' : ''
          }`}
          aria-hidden="true"
        >
          <Icon size={19} />
        </div>
      </div>

      <div
        className={`summary-amount tabular-nums ${
          variant === 'income'
            ? 'income'
            : variant === 'expense'
              ? 'expense'
              : ''
        }`}
      >
        {formatCurrency(amount, currency)}
      </div>

      <div className="summary-footer">
        <span>{subtitle}</span>
        {badgeText && <span className={`trend-pill ${badgeTone}`}>{badgeText}</span>}
      </div>
    </div>
  );
}
