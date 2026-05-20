import './USD.css';

type USDProps = {
  rate: number;
  change: number;
};

/** Компонент отображает курс доллара (USD MOEX) с изменением. */
export function USD({ rate, change }: USDProps) {
  return (
    <div className="currency-item">
      <span className="currency-code">USD MOEX</span>
      <span className="currency-rate">{rate.toFixed(2).replace('.', ',')}</span>
      <span className={`currency-change ${change >= 0 ? 'positive' : 'negative'}`}>
        {change >= 0 ? `+${change.toFixed(2)}` : change.toFixed(2)}
      </span>
    </div>
  );
}
