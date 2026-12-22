import { RaceStatusLabel, raceDisplayStatus } from '@/components/StatusLabel';
import { formatDate, t } from '@/content/i18n';
import { filled, type Locale, type Race } from '@/content/types';

type Props = { races: Race[]; locale: Locale; today: string };

/**
 * Carnet de course : un tableau mono sur grand écran, une fiche par course sur mobile.
 * Un champ vide reste vide (pas de tiret, pas de « TODO »).
 */
export function RaceLog({ races, locale, today }: Props) {
  const head = t(locale).trail.table;

  // Du plus récent au plus ancien ; une course sans date va en fin de liste.
  const sorted = [...races].sort((a, b) => (filled(b.date) ?? '').localeCompare(filled(a.date) ?? ''));

  const rows = sorted.map((race) => {
    const date = filled(race.date);
    return {
      race,
      key: `${race.name}-${race.date}`,
      date: date ? formatDate(locale, date) : null,
      distance: race.distanceKm ? `${race.distanceKm.toLocaleString(locale)} km` : null,
      elevation: race.elevationM ? `${race.elevationM.toLocaleString(locale)} m D+` : null,
      rank: race.relay ? head.relay : race.rank,
      comment: race.comment?.[locale] ?? null,
      status: raceDisplayStatus(race.status, date, today),
    };
  });

  return (
    <>
      {/* Mobile : une fiche par course, sans tableau à faire défiler. */}
      <ul className="list-none border-t border-fg/15 p-0 md:hidden">
        {rows.map((row) => {
          const details = [row.date, row.distance, row.elevation, row.race.time, row.rank].filter(
            (value): value is string => Boolean(value),
          );
          return (
            <li key={row.key} className="border-b border-fg/15 py-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-serif text-[1.2rem] font-semibold leading-tight">{row.race.name}</p>
                <RaceStatusLabel status={row.status} locale={locale} />
              </div>
              {details.length > 0 ? (
                <p className="mt-1.5 font-mono text-[0.8125rem] text-fg2">{details.join(' · ')}</p>
              ) : null}
              {row.comment ? <p className="mt-1 text-[0.9375rem] italic text-dim">{row.comment}</p> : null}
            </li>
          );
        })}
      </ul>

      {/* Desktop : le carnet complet, en tableau. */}
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-fg/40">
              {[head.date, head.race, head.distance, head.elevation, head.time, head.rank, head.status].map(
                (label) => (
                  <th key={label} scope="col" className="label py-3 pr-4 text-label-sm font-normal text-dim">
                    {label}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-b border-fg/15 align-baseline">
                <td className="py-4 pr-4 font-mono text-[0.875rem] text-fg2">{row.date ?? ''}</td>
                <th scope="row" className="py-4 pr-4 font-serif text-[1.25rem] font-semibold leading-tight">
                  {row.race.name}
                  {row.comment ? (
                    <span className="mt-1 block text-[0.9375rem] font-normal italic text-dim">{row.comment}</span>
                  ) : null}
                </th>
                <td className="py-4 pr-4 font-mono text-[0.875rem] text-fg2">{row.distance ?? ''}</td>
                <td className="py-4 pr-4 font-mono text-[0.875rem] text-fg2">
                  {row.race.elevationM ? `${row.race.elevationM.toLocaleString(locale)} m` : ''}
                </td>
                <td className="py-4 pr-4 font-mono text-[0.875rem] text-fg2">{row.race.time ?? ''}</td>
                <td className="py-4 pr-4 font-mono text-[0.875rem] text-fg2">{row.rank ?? ''}</td>
                <td className="py-4">
                  <RaceStatusLabel status={row.status} locale={locale} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
