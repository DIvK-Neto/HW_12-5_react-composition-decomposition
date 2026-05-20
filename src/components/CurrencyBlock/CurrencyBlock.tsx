import { USD } from './USD/USD';
import { EUR } from './EUR/EUR';
import { Oil } from './Oil/Oil';
import './CurrencyBlock.css';

const usdData = { rate: 63.52, change: 0.09 };
const eurData = { rate: 70.86, change: 0.14 };
const oilData = { rate: 64.9, change: 1.63 };

/** Компонент-сборщик блока курсов валют (USD, EUR, нефть). */
export function CurrencyBlock() {
  return (
    <div className="currency-block">
      <USD rate={usdData.rate} change={usdData.change} />
      <EUR rate={eurData.rate} change={eurData.change} />
      <Oil rate={oilData.rate} change={oilData.change} />
    </div>
  );
}
