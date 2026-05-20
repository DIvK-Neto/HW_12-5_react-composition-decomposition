import './NewsItem.css';

type NewsItemProps = {
  iconUrl: string;
  link: string;
  title: string;
};

/** Компонент отдельной новости: иконка, ссылка, заголовок. */
export function NewsItem({ iconUrl, link, title }: NewsItemProps) {
  return (
    <div className="news-item">
      <img src={iconUrl} alt="" className="news-item-icon" />
      <a href={link} className="news-item-link">
        {title}
      </a>
    </div>
  );
}
