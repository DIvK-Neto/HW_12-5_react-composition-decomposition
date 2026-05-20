import { NewsList } from './NewsList/NewsList';
import { ErrorWork } from './ErrorWork/ErrorWork';
import './NewsBlock.css';

import newsIcon1 from '../../assets/news-icons/1.svg';
import newsIcon2 from '../../assets/news-icons/2.svg';
import newsIcon3 from '../../assets/news-icons/3.png';
import newsIcon4 from '../../assets/news-icons/4.svg';
import newsIcon5 from '../../assets/news-icons/5.png';

const newsItems = [
  { logoUrl: newsIcon1, link: '/news/1', title: 'Путин упростил получение автомобильных номеров' },
  {
    logoUrl: newsIcon2,
    link: '/news/2',
    title: 'В команде Зеленского раскрыли план реформ на Украине',
  },
  {
    logoUrl: newsIcon3,
    link: '/news/3',
    title: '«Турпомощь» прокомментировала гибель десятков россиян в Анталье',
  },
  { logoUrl: newsIcon4, link: '/news/4', title: 'Суд закрыл дело Демпартии США против России' },
  {
    logoUrl: newsIcon5,
    link: '/news/5',
    title: 'На Украине призвали создать ракеты для удара по Москве',
  },
];

/** Компонент-сборщик новостного блока: список новостей + блок «Работа над ошибками». */
export function NewsBlock() {
  return (
    <div className="news-block">
      <NewsList items={newsItems} />
      <ErrorWork />
    </div>
  );
}
