import './ErrorWork.css';

/** Компонент отображает блок «Работа над ошибками» с иконкой и текстом. */
export function ErrorWork() {
  return (
    <div className="error-work">
      <div className="error-work-icon">🟢</div>
      <div className="error-work-title">Работа над ошибками</div>
      <div className="error-work-text">Смотрите на Яндексе и запоминайте</div>
    </div>
  );
}
