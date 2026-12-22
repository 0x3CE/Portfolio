import { monthLabel, t } from '@/content/i18n';
import { filled, localized, type Locale, type Race } from '@/content/types';

type Cell = { year: number; month: number; races: Race[] };

/** 12 mois glissants à partir du mois courant : la backyard de février 2027 y tombe. */
function buildMonths(races: Race[], from: Date): Cell[] {
  const cells: Cell[] = [];

  for (let offset = 0; offset < 12; offset += 1) {
    const cursor = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() + offset, 1));
    const year = cursor.getUTCFullYear();
    const month = cursor.getUTCMonth();
    const key = `${year}-${String(month + 1).padStart(2, '0')}`;

    cells.push({
      year,
      month,
      races: races.filter((race) => filled(race.date)?.startsWith(key)),
    });
  }

  return cells;
}

type Props = { races: Race[]; locale: Locale; now: Date };

/**
 * Calendrier de saison, posé sur un bloc jaune : couleurs fixes (encre sur jaune).
 * Un mois avec une course est plein, les autres restent en filet.
 */
export function SeasonCalendar({ races, locale, now }: Props) {
  const copy = t(locale);
  const cells = buildMonths(races, now);
  const hasAnyRace = cells.some((cell) => cell.races.length > 0);
  const notes = races
    .filter((race) => race.status === 'upcoming')
    .map((race) => ({ race: race.name, note: localized(race.note, locale) }))
    .filter((item): item is { race: string; note: string } => item.note !== null);

  return (
    <div>
      <p className="label text-label-sm text-ink/80">
        {monthLabel(locale, cells[0]?.month ?? 0)} {cells[0]?.year} —{' '}
        {monthLabel(locale, cells[11]?.month ?? 0)} {cells[11]?.year}
      </p>

      <ol className="mt-4 grid list-none grid-cols-3 gap-2 p-0 lg:grid-cols-6">
        {cells.map((cell, index) => {
          const loaded = cell.races.length > 0;
          return (
            <li
              key={`${cell.year}-${cell.month}`}
              className={`min-h-[4.5rem] border p-2.5 sm:min-h-[6.5rem] sm:p-3 ${
                loaded ? 'border-ink bg-ink text-yellow' : 'border-ink/35 text-ink'
              }`}
            >
              <p className="label text-label-sm">
                {monthLabel(locale, cell.month)} {index === 0 || cell.month === 0 ? cell.year : ''}
              </p>
              {loaded ? (
                <ul className="mt-2 list-none space-y-1 p-0">
                  {cell.races.map((race) => (
                    <li key={`${race.name}-${race.date}`} className="font-serif text-[0.9375rem] font-semibold leading-tight sm:text-base">
                      {race.name}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ol>

      {!hasAnyRace ? <p className="mt-4">{copy.calendar.noRaces}</p> : null}

      {/* Bloc d'entraînement : texte d'accompagnement porté par la course elle-même. */}
      {notes.map((item) => (
        <p key={item.race} className="mt-8 max-w-prose font-serif text-[1.25rem] italic leading-snug">
          <span className="label not-italic">{item.race} — </span>
          {item.note}
        </p>
      ))}
    </div>
  );
}
