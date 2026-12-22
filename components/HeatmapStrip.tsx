import type { ActivityDay } from '@/content/types';
import { levelFill, toWeeks, total } from '@/lib/heatmap';

const CELL = 8;
const GAP = 3;
const STEP = CELL + GAP;

type Props = {
  days: ActivityDay[];
  caption: string;
  /** Résumé lu par les lecteurs d'écran : la grille elle-même est une image. */
  summary: (total: number) => string;
};

/**
 * Version compacte de la heatmap, pour l'accueil : la grille seule, sans légende
 * ni survol. La version complète et navigable au clavier vit sur la page trail.
 */
export function HeatmapStrip({ days, caption, summary }: Props) {
  const weeks = toWeeks(days);
  if (weeks.length === 0) return null;

  const width = weeks.length * STEP - GAP;
  const height = 7 * STEP - GAP;

  return (
    <figure className="m-0 flex max-w-full flex-col items-center gap-3">
      {/* `dir="rtl"` : sur mobile, la grille s'ouvre sur les semaines récentes. */}
      <div className="max-w-full overflow-x-auto" dir="rtl">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={summary(total(days))}
          className="block"
        >
          {weeks.map((week, weekIndex) =>
            week.map((cell, dayIndex) =>
              cell && !cell.noData ? (
                <rect
                  key={cell.date}
                  x={weekIndex * STEP}
                  y={dayIndex * STEP}
                  width={CELL}
                  height={CELL}
                  style={{ fill: levelFill('code', cell.level) }}
                />
              ) : null,
            ),
          )}
        </svg>
      </div>
      <figcaption className="label text-label-sm text-dim">{caption}</figcaption>
    </figure>
  );
}
