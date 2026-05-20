import { YandexLogo } from './YandexLogo/YandexLogo';
import { Tabs } from './Tabs/Tabs';
import { SearchForm } from './SearchForm/SearchForm';
import { SearchHint } from './SearchHint/SearchHint';
import './SearchBlock.css';

const navSearchItems = [
  { link: '/video', title: 'Видео' },
  { link: '/images', title: 'Картинки' },
  { link: '/news', title: 'Новости' },
  { link: '/maps', title: 'Карты' },
  { link: '/market', title: 'Маркет' },
  { link: '/translate', title: 'Переводчик' },
  { link: '/ether', title: 'Эфир' },
  { link: '/more', title: 'ещё' },
];

/** Компонент-сборщик поискового блока: логотип, вкладки, форма поиска и подсказка. */
export function SearchBlock() {
  return (
    <div className="search-block">
      <div className="search-top">
        <YandexLogo />
        <div className="search-controls">
          <Tabs items={navSearchItems} />
          <SearchForm />
        </div>
      </div>
      <SearchHint />
    </div>
  );
}
