import { NewsItem } from './NewsItem/NewsItem';
import './NewsList.css';

type NewsListProps = {
  items: {
    logoUrl: string;
    link: string;
    title: string;
  }[];
};

/** Компонент списка новостей, принимает массив элементов и рендерит NewsItem. */
export function NewsList({ items }: NewsListProps) {
  return (
    <div className="news-list">
      {items.map((item, idx) => (
        <NewsItem key={idx} iconUrl={item.logoUrl} link={item.link} title={item.title} />
      ))}
    </div>
  );
}
