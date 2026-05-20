import './Weather.css';

type WeatherProps = {
  temperature: number;
  morning: number;
  afternoon: number;
};

const formatTemp = (value: number): string => {
  if (value > 0) return `+${value}`;
  if (value < 0) return `${value}`;
  return '0';
};

/** Компонент отображает блок погоды с температурой и описанием по утру/дню. */
export function Weather({ temperature, morning, afternoon }: WeatherProps) {
  return (
    <div className="weather-block">
      <div className="weather-header">Погода</div>
      <div className="weather-content">
        <div className="weather-main">
          <span className="weather-icon">☀️</span>
          <span className="temp-value">{formatTemp(temperature)}°</span>
        </div>
        <div className="weather-details">
          <div>Утром {formatTemp(morning)}°</div>
          <div>днём {formatTemp(afternoon)}°</div>
        </div>
      </div>
    </div>
  );
}
