import './SearchHint.css';

/** Компонент отображает текстовую подсказку под поисковой строкой. */
export function SearchHint() {
  return (
    <div className="search-hint">
      <span className="hint-text">Найдётся всё. Например, </span>
      <span className="hint-query">фаза луны сегодня</span>
    </div>
  );
}
