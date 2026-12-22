import { t } from '@/content/i18n';
import type { Locale, ProjectStatus, RaceStatus } from '@/content/types';

type DisplayRaceStatus = RaceStatus | 'pending';

const projectTone: Record<ProjectStatus, string> = {
  building: 'text-marker',
  planned: 'text-dim',
  shipped: 'text-fg',
};

/** Statut de projet en mono : un carré plein, puis le mot. Jamais de pastille colorée. */
export function ProjectStatusLabel({ status, locale }: { status: ProjectStatus; locale: Locale }) {
  return (
    <span className={`label inline-flex items-center gap-2 text-label-sm ${projectTone[status]}`}>
      <span aria-hidden="true" className="inline-block h-[7px] w-[7px] bg-current" />
      {t(locale).status[status]}
    </span>
  );
}

/**
 * Une course `upcoming` dont le mois est passé n'est pas « à venir » :
 * on affiche « résultat à venir » plutôt que d'inventer un résultat.
 */
export function raceDisplayStatus(status: RaceStatus, date: string | null, today: string): DisplayRaceStatus {
  if (status === 'upcoming' && date && date.slice(0, 7) < today.slice(0, 7)) return 'pending';
  return status;
}

export function RaceStatusLabel({ status, locale }: { status: DisplayRaceStatus; locale: Locale }) {
  const tone = status === 'upcoming' ? 'text-marker' : status === 'finished' ? 'text-fg' : 'text-dim';
  return <span className={`label text-label-sm ${tone}`}>{t(locale).raceStatus[status]}</span>;
}
