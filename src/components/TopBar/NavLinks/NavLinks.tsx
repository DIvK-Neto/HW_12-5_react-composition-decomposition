import { useState } from 'react';
import './NavLinks.css';

type NavLinksProps = {
  items: { link: string; title: string }[];
};

/** Компонент отображает навигационные ссылки с подсветкой активной. */
export function NavLinks({ items }: NavLinksProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="nav-links">
      {items.map((item, idx) => (
        <a
          key={idx}
          className={`nav-link ${idx === activeIndex ? 'active' : ''}`}
          href={item.link}
          onClick={(e) => {
            e.preventDefault();
            setActiveIndex(idx);
          }}
        >
          {item.title}
        </a>
      ))}
    </div>
  );
}
