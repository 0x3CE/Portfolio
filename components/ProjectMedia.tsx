import Image from 'next/image';
import type { Locale, Media } from '@/content/types';

type Props = {
  media: Media | null | undefined;
  locale: Locale;
};

/** Visuel d'un projet, encadré d'un filet. Sans média, rien : la page ouvre sur un croquis. */
export function ProjectMedia({ media, locale }: Props) {
  if (!media) return null;

  if (media.type === 'video') {
    return (
      <video
        className="aspect-[16/10] w-full border border-fg/20 object-cover"
        src={media.src}
        poster={media.poster}
        aria-label={media.alt[locale]}
        muted
        playsInline
        loop
        autoPlay
        preload="metadata"
      />
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-fg/20">
      <Image
        src={media.src}
        alt={media.alt[locale]}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 100vw, 62ch"
      />
    </div>
  );
}
