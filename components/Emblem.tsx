import { profile } from '@/content/profile';

type Props = {
  /** Côté du carré, en pixels. */
  size?: number;
  /** Préfixe des identifiants SVG : unique par emblème présent sur la page. */
  id: string;
  /** Sans texte autour du cercle : pour les petites tailles (barre du haut, footer). */
  bare?: boolean;
  className?: string;
};

/**
 * Emblème circulaire du site : texte sur le cercle, courbes de niveau au centre
 * et un sentier en pointillés qui monte au sommet. Dessiné pour ce site.
 * Décoratif : le texte qu'il porte est toujours disponible ailleurs sur la page.
 */
export function Emblem({ size = 112, id, bare = false, className = '' }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={bare ? '22 22 76 76' : '0 0 120 120'}
      aria-hidden="true"
      focusable="false"
      className={`overflow-visible ${className}`}
    >
      {bare ? null : (
        <>
          <defs>
            <path id={`${id}-top`} d="M 20 60 A 40 40 0 0 1 100 60" />
            <path id={`${id}-bottom`} d="M 11 60 A 49 49 0 0 0 109 60" />
          </defs>
          <text
            fill="currentColor"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1.4"
            style={{ fontFamily: 'var(--font-newsreader), Georgia, serif' }}
          >
            <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
              {profile.emblem.top.toUpperCase()}
            </textPath>
          </text>
          <text
            fill="currentColor"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1.4"
            style={{ fontFamily: 'var(--font-newsreader), Georgia, serif' }}
          >
            <textPath href={`#${id}-bottom`} startOffset="50%" textAnchor="middle">
              {profile.emblem.bottom.toUpperCase()}
            </textPath>
          </text>
          <circle cx="15" cy="60" r="1.4" fill="currentColor" />
          <circle cx="105" cy="60" r="1.4" fill="currentColor" />
        </>
      )}

      <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth={bare ? 1.6 : 0.9} />
      <g fill="none" stroke="currentColor" strokeWidth={bare ? 1.6 : 0.9} strokeLinecap="round" strokeLinejoin="round">
        <path d="M31 66 C27 50 38 34 55 31 C71 28 86 36 89 51 C92 66 85 80 70 86 C54 92 35 83 31 66 Z" />
        <path d="M42 64 C40 52 48 42 59 40 C71 38 80 45 81 56 C82 67 75 76 64 78 C53 80 44 74 42 64 Z" />
        <path d="M53 60 C52 53 57 48 64 48 C71 48 75 53 74 59 C73 65 68 69 62 68 C56 67 53 64 53 60 Z" />
        {bare ? null : (
          <>
            <path d="M62 56.5 C62 54.5 64 53 66 53.5 C68 54 68.5 56 67.5 57.5 C66.5 59 63.5 59 62.5 58 Z" />
            <path d="M31 74 C41 72 47 68 52 65 C57 62 61 60 64.5 56" strokeDasharray="1.6 2.4" />
          </>
        )}
      </g>
    </svg>
  );
}
