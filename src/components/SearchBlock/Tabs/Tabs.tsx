import './Tabs.css';

type TabsProps = {
  items: { link: string; title: string }[];
};

/** Компонент отображает вкладки навигации поиска (Видео, Картинки и т.д.). */
export function Tabs({ items }: TabsProps) {
  return (
    <div className="tabs">
      {items.map((item, idx) => (
        <a key={idx} className="tab-link" href={item.link}>
          {item.title}
        </a>
      ))}
    </div>
  );
}
