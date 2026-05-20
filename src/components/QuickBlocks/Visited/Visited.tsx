import './Visited.css';

type VisitedItem = {
  title: string;
  text: string;
};

type VisitedProps = {
  items: VisitedItem[];
};

/** Компонент отображает блок «Посещаемое» со списком ссылок и описаний. */
export function Visited({ items }: VisitedProps) {
  return (
    <div className="visited-block">
      <div className="visited-header">Посещаемое</div>
      <div className="visited-items">
        {items.map((item, idx) => (
          <div key={idx} className="visited-item">
            <span className="visited-title">{item.title}</span>
            <span className="visited-text"> — {item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
