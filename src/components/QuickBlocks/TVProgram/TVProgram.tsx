import './TVProgram.css';

type TVItem = {
  time: string;
  title: string;
  channel: string;
};

type TVProgramProps = {
  items: TVItem[];
};

/** Компонент отображает блок «Телепрограмма» с кнопкой «Эфир» и списком передач. */
export function TVProgram({ items }: TVProgramProps) {
  return (
    <div className="tv-block">
      <div className="tv-header">
        <span className="tv-title-text">Телепрограмма</span>
        <button className="tv-ether-button">
          <span className="button-icon">▶</span> Эфир
        </button>
      </div>
      <div className="tv-items">
        {items.map((item, idx) => (
          <div key={idx} className="tv-item">
            <span className="tv-time">{item.time}</span>
            <span className="tv-title">{item.title}</span>
            <span className="tv-channel">{item.channel}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
