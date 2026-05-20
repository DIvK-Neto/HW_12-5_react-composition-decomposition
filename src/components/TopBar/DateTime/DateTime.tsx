import './DateTime.css';

/** Компонент отображает текущую дату и время. */
export function DateTime() {
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleDateString('ru-RU', { month: 'long' });
  const weekday = now.toLocaleDateString('ru-RU', { weekday: 'long' });
  const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  const dateTimeString = `${day} ${month}, ${weekday} ${timeStr}`;

  return <div className="date-time">{dateTimeString}</div>;
}
