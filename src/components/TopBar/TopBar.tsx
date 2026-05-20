import { NavLinks } from './NavLinks/NavLinks';
import { DateTime } from './DateTime/DateTime';
import './TopBar.css';

const navNewsItems = [
  { link: '/news', title: 'Сейчас в СМИ' },
  { link: '/germany', title: 'в Германии' },
  { link: '/recommend', title: 'Рекомендуем' },
];

/** Компонент-сборщик верхней строки: ссылки и дата/время. */
export function TopBar() {
  return (
    <div className="top-bar">
      <NavLinks items={navNewsItems} />
      <DateTime />
    </div>
  );
}
