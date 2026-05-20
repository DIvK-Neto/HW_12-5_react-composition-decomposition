import { Weather } from './Weather/Weather';
import { MapGermany } from './MapGermany/MapGermany';
import { Visited } from './Visited/Visited';
import { TVProgram } from './TVProgram/TVProgram';
import { Ether } from './Ether/Ether';
import './QuickBlocks.css';

const visitedItems = [
  { title: 'Недвижимость', text: 'о сталинках' },
  { title: 'Маркет', text: 'люстры и светильники' },
  { title: 'Авто.ру', text: 'привод 4x4 до 500 000' },
];

const tvItems = [
  { time: '02:00', title: 'ТНТ.Best', channel: 'ТНТ International' },
  { time: '02:15', title: 'Джингилики', channel: 'Карусель INT' },
  { time: '02:25', title: 'Наедине со всеми', channel: 'Первый' },
];

const etherItems = [
  { title: 'Управление как искусство', channel: 'Успех' },
  { title: 'Ночь. Мир в это время', channel: 'earthTV' },
  { title: 'Андрей Возн...', channel: 'Совершенно секретно' },
];

/** Компонент-сборщик быстрых блоков: погода, карта, посещаемое, телепрограмма, эфир. */
export function QuickBlocks() {
  return (
    <div className="quick-blocks">
      <div className="col-left">
        <Weather temperature={17} morning={17} afternoon={20} />
        <div className="block-spacer"></div>
        <Visited items={visitedItems} />
      </div>
      <div className="col-center">
        <MapGermany />
        <div className="block-spacer"></div>
        <TVProgram items={tvItems} />
      </div>
      <div className="col-right">
        <Ether items={etherItems} />
      </div>
    </div>
  );
}
