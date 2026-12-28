import { t } from '@/lib/i18n';
import type { Lang } from '@/lib/i18n/routes';
import type { Photo as PhotoData } from '@/lib/photos';

export default function Photo({ photo, lang, sizes, className = '', eager = false }: { photo: PhotoData; lang: Lang; sizes: string; className?: string; eager?: boolean }) {
  const small = `/images/real/${photo.file}-480.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={small} srcSet={photo.large ? `${small} 480w, /images/real/${photo.file}-960.webp ${photo.width}w` : undefined} sizes={photo.large ? sizes : undefined} alt={t(photo.alt, lang)} width={photo.width} height={photo.height} loading={eager ? 'eager' : 'lazy'} className={`object-cover ${className}`} />
  );
}
