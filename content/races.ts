import type { Race } from './types';

/*
 * Temps au format h:mm:ss. Classement : place, ou place/partants quand le total est connu.
 * Résultats repris de la page Betrail d'Aj (betrail.run/runner/junot.antoine).
 */
export const races = [
  {
    name: 'Trail des Ruthènes',
    distanceKm: 22,
    elevationM: null,
    date: '2026-02-08',
    time: '2:14:55',
    rank: '21',
    status: 'finished',
  },
  {
    name: 'Eiffage Viaduc Race',
    distanceKm: 23.7,
    elevationM: 450,
    date: '2026-09',
    time: '1:54:22',
    rank: '580/7804',
    status: 'finished',
  },
  {
    name: "Requis'trail",
    distanceKm: 31,
    elevationM: 1100,
    date: '2026-09-27',
    time: '3:17:50',
    rank: '43',
    status: 'finished',
  },
  {
    name: 'SaintéLyon',
    distanceKm: 80,
    elevationM: 2200,
    date: '2026-11-28',
    time: '11:29:38',
    rank: '3310',
    status: 'finished',
  },
  {
    // TODO (Aj) : nom exact de la backyard.
    name: 'Backyard Ultra Toulouse',
    distanceKm: null,
    elevationM: null,
    date: '2027-02',
    time: null,
    rank: null,
    status: 'upcoming',
    note: {
      en: 'Training block: peak at 155 km per week, two full race simulations for the backyard',
      fr: "Bloc d'entraînement : pic à 155 km par semaine, deux simulations complètes pour la backyard",
    },
  },
  // TODO (Aj) : autres courses.
] satisfies Race[];
