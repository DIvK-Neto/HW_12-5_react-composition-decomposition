import './BannerItem.css';

type BannerItemProps = {
  imageUrl: string;
  alt?: string;
};

/** Компонент отображает баннер (изображение с отступами). */
export function BannerItem({ imageUrl, alt = 'banner' }: BannerItemProps) {
  return (
    <div className="banner-item">
      <img src={imageUrl} alt={alt} className="banner-image" />
    </div>
  );
}
