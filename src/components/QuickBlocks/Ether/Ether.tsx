import './Ether.css';

type EtherItem = {
  title: string;
  channel: string;
};

type EtherProps = {
  items: EtherItem[];
};

/** Компонент отображает список передач в блоке «Эфир» с иконкой-кругом. */
export function Ether({ items }: EtherProps) {
  return (
    <div className="ether-block">
      <div className="ether-header">Эфир</div>
      <div className="ether-items">
        {items.map((item, idx) => (
          <div key={idx} className="ether-item">
            <span className="ether-icon-circle">▶</span>
            <span className="ether-title">{item.title}</span>
            <span className="ether-channel">{item.channel}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
