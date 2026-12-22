import Link from 'next/link';
import { Fragment } from 'react';
import type { Locale } from '@/content/types';

/** Destinations autorisées dans le texte de l'accroche : `[texte](projects)`. */
const targets = {
  projects: (locale: Locale) => `/${locale}/projects/`,
  trail: (locale: Locale) => `/${locale}/trail/`,
  about: (locale: Locale) => `/${locale}/about/`,
} as const;

type Target = keyof typeof targets;

const LINK = /\[([^\]]+)\]\(([a-z]+)\)/g;

/** Accroche sans balisage : pour les métadonnées et les lecteurs d'écran. */
export function plainHeadline(source: string): string {
  return source.replace(LINK, '$1').replace(/\s*\n\s*/g, ' ');
}

/**
 * Rend l'accroche de `content/profile.ts` : les `[texte](cible)` deviennent des liens
 * soulignés en pointillé, `\n` un retour à la ligne (sur grand écran seulement).
 */
export function Headline({ source, locale }: { source: string; locale: Locale }) {
  const lines = source.split('\n');

  return (
    <>
      {lines.map((line, lineIndex) => {
        const parts: React.ReactNode[] = [];
        let cursor = 0;
        for (const match of line.matchAll(LINK)) {
          const [whole, text, target] = match;
          const start = match.index ?? 0;
          if (start > cursor) parts.push(line.slice(cursor, start));
          const href = target && target in targets ? targets[target as Target](locale) : null;
          parts.push(
            href ? (
              <Link key={start} href={href} className="prose-link">
                {text}
              </Link>
            ) : (
              text
            ),
          );
          cursor = start + whole.length;
        }
        if (cursor < line.length) parts.push(line.slice(cursor));

        return (
          <Fragment key={lineIndex}>
            {lineIndex > 0 ? (
              <>
                <br className="hidden sm:inline" />
                <span className="sm:hidden"> </span>
              </>
            ) : null}
            {parts}
          </Fragment>
        );
      })}
    </>
  );
}
