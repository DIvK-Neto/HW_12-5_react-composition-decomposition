import './MapGermany.css';

/** Компонент отображает блок «Карта Германии» с заголовком и надписью «Расписания». */
export function MapGermany() {
  return (
    <div className="map-block">
      <div className="map-title">Карта Германии</div>
      <div className="map-schedule">Расписания</div>
    </div>
  );
}
