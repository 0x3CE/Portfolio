import { Scribble } from '@/components/Scribble';
import type { AnnotatedTitle } from '@/content/i18n';

/**
 * Titre de page avec un mot barré au feutre et sa correction manuscrite au-dessus.
 * Une seule annotation par page. Les lecteurs d'écran lisent le titre corrigé.
 */
export function Annotation({ title, className = '' }: { title: AnnotatedTitle; className?: string }) {
  return (
    <h1 className={`pt-[0.55em] font-serif text-title font-semibold ${className}`}>
      <span className="sr-only">{`${title.pre}${title.written}${title.post}`}</span>
      <span aria-hidden="true">
        {title.pre}
        <span className="relative inline-block">
          {title.struck}
          <Scribble
            variant="strike"
            className="absolute left-[-6%] top-[38%] h-[0.32em] w-[112%] text-marker"
          />
          <span className="absolute -top-[0.62em] left-1/2 -translate-x-1/2 -rotate-[4deg] whitespace-nowrap font-marker text-[0.46em] font-normal uppercase leading-none tracking-normal text-marker">
            {title.written}
          </span>
        </span>
        {title.post}
      </span>
    </h1>
  );
}
