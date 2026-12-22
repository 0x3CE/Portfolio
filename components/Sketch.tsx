type Variant = 'mountain' | 'pipeline' | 'chart';

type Props = {
  variant: Variant;
  className?: string;
};

/*
 * Croquis au trait, dessinés pour ce site. Le filtre de déplacement fait trembler
 * légèrement le trait, comme tracé à main levée. Décoratifs : jamais porteurs d'information.
 * Pour remplacer un croquis par un dessin fait main, déposer un SVG dans /public/sketches
 * et l'afficher à la place de ce composant.
 */

function Mountain() {
  return (
    <>
      {/* Nuages */}
      <path d="M62 58 c2 -10 16 -13 23 -5 c5 -9 21 -8 24 3 c9 -1 12 9 4 12 c-16 2 -38 2 -52 0 c-7 -2 -6 -9 1 -10 z" />
      <path d="M330 40 c3 -8 14 -9 19 -3 c5 -6 17 -4 18 4 c7 1 8 8 1 9 c-12 1 -28 1 -38 0 c-6 -1 -6 -8 0 -10 z" />
      <path d="M400 92 c1 -6 10 -7 13 -2 c4 -4 12 -2 12 3 c5 1 5 6 0 7 c-8 1 -18 1 -25 0 c-4 -1 -4 -6 0 -8 z" />
      {/* Chaîne de montagnes */}
      <path d="M14 228 L96 140 L128 168 L196 74 L232 118 L262 92 L352 196 L386 170 L466 228" />
      <path d="M128 168 L150 150 M232 118 L214 100" />
      {/* Neige au sommet */}
      <path d="M176 102 L196 74 L214 98 L204 94 L196 104 L188 94 Z" />
      {/* Fanion */}
      <path d="M196 74 L196 46 L216 53 L196 60" />
      {/* Sol */}
      <path d="M6 230 C 120 226, 300 234, 474 228" />
      {/* Hachures de pente */}
      <path d="M268 132 l14 -6 M282 150 l14 -6 M296 168 l14 -6 M60 196 l12 -8 M76 182 l12 -8" />
      {/* Sentier en pointillés jusqu'au sommet */}
      <path
        d="M70 230 C 110 222, 100 206, 140 198 C 180 190, 158 168, 190 156 C 214 147, 196 126, 216 112 C 226 104, 200 92, 196 76"
        strokeDasharray="5 7"
      />
    </>
  );
}

function Pipeline() {
  return (
    <>
      {/* Réservoir source */}
      <ellipse cx="76" cy="74" rx="44" ry="13" />
      <path d="M32 74 v92 c0 17 88 17 88 0 v-92" />
      <path d="M32 106 c0 17 88 17 88 0 M32 136 c0 17 88 17 88 0" />
      {/* Tuyau vers la transformation */}
      <path d="M120 112 H186 M120 128 H186" />
      <path d="M144 100 l8 8 l-8 8 M160 100 l8 8 l-8 8" />
      {/* Boîte de transformation */}
      <path d="M186 82 h108 c3 0 6 3 6 6 v66 c0 3 -3 6 -6 6 h-108 c-3 0 -6 -3 -6 -6 v-66 c0 -3 3 -6 6 -6 z" />
      <path d="M200 122 l14 -18 l14 34 l14 -34 l14 34 l14 -18 l14 0" />
      {/* Tuyau vers la cible */}
      <path d="M300 112 H360 M300 128 H360" />
      <path d="M318 100 l8 8 l-8 8 M334 100 l8 8 l-8 8" />
      {/* Entrepôt cible */}
      <ellipse cx="404" cy="74" rx="44" ry="13" />
      <path d="M360 74 v92 c0 17 88 17 88 0 v-92" />
      <path d="M360 106 c0 17 88 17 88 0 M360 136 c0 17 88 17 88 0" />
      {/* Sol */}
      <path d="M6 214 C 140 210, 320 218, 474 212" />
    </>
  );
}

function Chart() {
  return (
    <>
      {/* Axes */}
      <path d="M44 26 V 214 H 456" />
      <path d="M38 34 L44 24 L50 34 M448 208 L458 214 L448 220" />
      {/* Graduations */}
      <path d="M40 170 h8 M40 126 h8 M40 82 h8 M120 210 v8 M200 210 v8 M280 210 v8 M360 210 v8" />
      {/* Courbe */}
      <path d="M48 188 L92 168 L128 180 L176 128 L214 142 L262 96 L300 110 L350 62 L398 78 L444 44" />
      {/* Point entouré au feutre */}
      <path d="M326 62 C 326 46, 374 42, 376 60 C 378 78, 330 80, 324 66 C 322 58, 336 50, 352 49" />
    </>
  );
}

const drawings: Record<Variant, () => React.ReactNode> = {
  mountain: Mountain,
  pipeline: Pipeline,
  chart: Chart,
};

export function Sketch({ variant, className = '' }: Props) {
  const Drawing = drawings[variant];
  const filterId = `sketch-wobble-${variant}`;

  return (
    <svg
      viewBox="0 0 480 240"
      aria-hidden="true"
      focusable="false"
      className={`h-auto w-full max-w-[30rem] ${className}`}
    >
      <defs>
        <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="1" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" />
        </filter>
      </defs>
      <g
        filter={`url(#${filterId})`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Drawing />
      </g>
    </svg>
  );
}
