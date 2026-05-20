import './EUR.css';

type EURProps = {
  rate: number;
  change: number;
};

/** Компонент отображает курс евро (EUR MOEX) с изменением. */
export function EUR({ rate, change }: EURProps) {
  return (
    <div className="currency-item">
      <span className="currency-code">EUR MOEX</span>
      <span className="currency-rate">{rate.toFixed(2).replace('.', ',')}</span>
      <span className={`currency-change ${change >= 0 ? 'positive' : 'negative'}`}>
        {change >= 0 ? `+${change.toFixed(2)}` : change.toFixed(2)}
      </span>
    </div>
  );
}
