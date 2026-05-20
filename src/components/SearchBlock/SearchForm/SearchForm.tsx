import './SearchForm.css';

/** Компонент формы поиска с полем ввода, иконкой клавиатуры и кнопкой «Найти». */
export function SearchForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('query');
    console.log('Поисковый запрос:', query);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input type="text" name="query" className="search-input" placeholder="" />
        <span className="keyboard-icon">⌨️</span>
      </div>
      <button type="submit" className="search-button">
        Найти
      </button>
    </form>
  );
}
