import './Oil.css';

type OilProps = {
  rate: number;
  change: number;
};

/** Компонент отображает цену на нефть с изменением и многоточием. */
export function Oil({ rate, change }: OilProps) {
  return (
    <div className="currency-item">
      <span className="currency-code">НЕФТЬ</span>
      <span className="currency-rate">{rate.toFixed(2).replace('.', ',')}</span>
      <span className={`currency-change ${change >= 0 ? 'positive' : 'negative'}`}>
        {change >= 0 ? `+${change.toFixed(2)}%` : `${change.toFixed(2)}%`}
      </span>
      <span className="currency-dots">...</span>
    </div>
  );
}
