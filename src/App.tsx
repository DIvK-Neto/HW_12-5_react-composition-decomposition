import { TopBar } from './components/TopBar/TopBar';
import { NewsBlock } from './components/NewsBlock/NewsBlock';
import { CurrencyBlock } from './components/CurrencyBlock/CurrencyBlock';
import { SearchBlock } from './components/SearchBlock/SearchBlock';
import { QuickBlocks } from './components/QuickBlocks/QuickBlocks';
import { BannerItem } from './components/BannerBlock/BannerItem/BannerItem';
import bannerImg from './assets/banner/banner.png';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <TopBar />
      <NewsBlock />
      <CurrencyBlock />
      <SearchBlock />
      <div className="content-with-offset">
        <BannerItem imageUrl={bannerImg} />
        <QuickBlocks />
      </div>
    </div>
  );
}

export default App;
