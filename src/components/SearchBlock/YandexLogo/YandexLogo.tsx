import './YandexLogo.css';

/** Компонент отображает логотип «Яндекс» с красной «Я» и чёрным «ндекс». */
export function YandexLogo() {
  return (
    <div className="yandex-logo">
      <span className="logo-red">Я</span>
      <span className="logo-black">ндекс</span>
    </div>
  );
}
