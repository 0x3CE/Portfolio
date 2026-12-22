import type { Locale } from './types';

export const defaultLocale: Locale = 'en';

/**
 * Titre de page avec annotation au feutre : `struck` est barré, `written` est écrit
 * à la main au-dessus. Lu par les lecteurs d'écran comme `pre + written + post`.
 */
export type AnnotatedTitle = { pre: string; struck: string; written: string; post: string };

const dict = {
  en: {
    skipToContent: 'Skip to content',
    theme: { label: 'Theme', toggle: 'Switch between dark and light theme' },
    locale: { switchTo: 'Français', code: 'FR', current: 'English' },
    nav: {
      home: 'Home',
      projects: 'Projects',
      trail: 'Trail',
      about: 'About',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Email',
      main: 'Main navigation',
    },
    home: { heatmapCaption: 'Commits — last 12 months' },
    projects: {
      title: { pre: 'Projects under ', struck: 'way', written: 'construction', post: '' },
      lead: 'Built in public. Status is stated, never implied.',
      inTheWorks: 'In the works',
      empty: 'No project yet.',
    },
    status: { building: 'building', planned: 'planned', shipped: 'shipped' },
    context: { pro: 'Work project, anonymized', personal: 'Personal project' },
    raceStatus: { finished: 'finished', upcoming: 'upcoming', dnf: 'DNF', pending: 'result pending' },
    project: {
      number: 'Project',
      context: 'Context',
      summary: 'In short',
      status: 'Status',
      stack: 'Stack',
      links: 'Links',
      repo: 'Code',
      demo: 'Demo',
      back: 'All projects',
      next: 'Next project',
      notes: 'Notes',
      recentActivity: 'Commits, last 12 weeks',
      noDescription: 'Notes coming. This project is being built in the open.',
    },
    trail: {
      title: { pre: '', struck: 'Road', written: 'Trail', post: ' log' },
      lead: 'Races run, training blocks, and the next start line.',
      season: 'Season',
      races: 'Races',
      activity: 'Code and kilometers',
      activityLead: 'One year of commits and kilometers, week by week, on the same grid.',
      activityLeadCodeOnly: 'One year of commits, day by day.',
      table: {
        date: 'Date',
        race: 'Race',
        distance: 'Distance',
        elevation: 'D+',
        time: 'Time',
        rank: 'Rank',
        status: 'Status',
        relay: 'relay',
      },
    },
    heatmap: {
      commits: 'commits',
      km: 'km',
      codeLabel: 'Commits',
      runLabel: 'Kilometers',
      less: 'less',
      more: 'more',
      totalCommits: (n: number) => `${n.toLocaleString('en')} contributions in the last 365 days`,
      totalKm: (n: number) => `${n.toLocaleString('en')} km in the last 365 days`,
      none: 'No data yet.',
      label: 'Activity by day',
      cell: (value: number, unit: string, date: string) =>
        value === 0 ? `No ${unit} on ${date}` : `${value} ${unit} on ${date}`,
      mobileHint: 'Scroll sideways for the full year.',
      stale: 'Showing the last successful sync.',
      dataThrough: (date: string) => `Data through ${date}`,
      // Formulation imposée par l'accord d'API Strava dès qu'on affiche leurs données.
      poweredByStrava: 'Powered by Strava',
    },
    calendar: { noRaces: 'No races recorded yet.' },
    about: {
      title: 'About',
      education: 'Education',
      experience: 'Experience',
      languages: 'Languages',
      stack: 'Stack',
      pursuits: 'Pursuits',
      pursuitsWork: 'On the data side',
      pursuitsRun: 'On the trail side',
    },
    contact: {
      title: 'Contact',
      lead: 'Open to Data Engineer roles in Switzerland.',
      email: 'Email',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: { lastUpdated: 'Last updated', builtWith: 'Built with SQL and long runs' },
    notFound: { title: 'Off trail.', body: 'This page does not exist, or not anymore.', back: 'Back home' },
  },
  fr: {
    skipToContent: 'Aller au contenu',
    theme: { label: 'Thème', toggle: 'Basculer entre thème sombre et thème clair' },
    locale: { switchTo: 'English', code: 'EN', current: 'Français' },
    nav: {
      home: 'Accueil',
      projects: 'Projets',
      trail: 'Trail',
      about: 'À propos',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'E-mail',
      main: 'Navigation principale',
    },
    home: { heatmapCaption: 'Commits — 12 derniers mois' },
    projects: {
      title: { pre: 'Projets en ', struck: 'cours', written: 'chantier', post: '' },
      lead: 'Construits en public. Le statut est annoncé, jamais sous-entendu.',
      inTheWorks: 'En préparation',
      empty: 'Aucun projet pour le moment.',
    },
    status: { building: 'en cours', planned: 'prévu', shipped: 'livré' },
    context: { pro: 'Projet pro, anonymisé', personal: 'Projet perso' },
    raceStatus: { finished: 'terminée', upcoming: 'à venir', dnf: 'abandon', pending: 'résultat à venir' },
    project: {
      number: 'Projet',
      context: 'Cadre',
      summary: 'En bref',
      status: 'Statut',
      stack: 'Stack',
      links: 'Liens',
      repo: 'Code',
      demo: 'Démo',
      back: 'Tous les projets',
      next: 'Projet suivant',
      notes: 'Notes',
      recentActivity: 'Commits, 12 dernières semaines',
      noDescription: 'Les notes arrivent. Ce projet se construit en public.',
    },
    trail: {
      title: { pre: 'Carnet de ', struck: 'route', written: 'trail', post: '' },
      lead: "Courses passées, blocs d'entraînement, et la prochaine ligne de départ.",
      season: 'Saison',
      races: 'Courses',
      activity: 'Code et kilomètres',
      activityLead: 'Une année de commits et de kilomètres, semaine après semaine, sur la même grille.',
      activityLeadCodeOnly: 'Une année de commits, jour après jour.',
      table: {
        date: 'Date',
        race: 'Course',
        distance: 'Distance',
        elevation: 'D+',
        time: 'Temps',
        rank: 'Classement',
        status: 'Statut',
        relay: 'relais',
      },
    },
    heatmap: {
      commits: 'commits',
      km: 'km',
      codeLabel: 'Commits',
      runLabel: 'Kilomètres',
      less: 'moins',
      more: 'plus',
      totalCommits: (n: number) => `${n.toLocaleString('fr')} contributions sur un an`,
      totalKm: (n: number) => `${n.toLocaleString('fr')} km sur un an`,
      none: 'Pas encore de données.',
      label: 'Activité par jour',
      cell: (value: number, unit: string, date: string) =>
        value === 0 ? `Aucun ${unit} le ${date}` : `${value} ${unit} le ${date}`,
      mobileHint: 'Faites défiler pour voir toute l’année.',
      stale: 'Dernière synchronisation réussie.',
      dataThrough: (date: string) => `Données jusqu’au ${date}`,
      poweredByStrava: 'Powered by Strava',
    },
    calendar: { noRaces: 'Aucune course enregistrée.' },
    about: {
      title: 'À propos',
      education: 'Formation',
      experience: 'Expérience',
      languages: 'Langues',
      stack: 'Stack',
      pursuits: 'Envies',
      pursuitsWork: 'Côté data',
      pursuitsRun: 'Côté trail',
    },
    contact: {
      title: 'Contact',
      lead: 'Ouvert aux postes de Data Engineer en Suisse.',
      email: 'E-mail',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: { lastUpdated: 'Mis à jour le', builtWith: 'Construit avec du SQL et des sorties longues' },
    notFound: { title: 'Hors sentier.', body: "Cette page n'existe pas, ou plus.", back: "Retour à l'accueil" },
  },
} as const;

export type Dict = (typeof dict)['en'];

export function t(locale: Locale): Dict {
  return dict[locale] as Dict;
}

const monthNames = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
} as const;

export function monthLabel(locale: Locale, monthIndex: number): string {
  return monthNames[locale][monthIndex] ?? '';
}

/** Date lisible sans dépendre du fuseau du navigateur. */
export function formatDate(locale: Locale, iso: string): string {
  const [y, m, d] = iso.split('-');
  if (!y) return iso;
  const month = m ? monthLabel(locale, Number(m) - 1) : null;
  if (!month) return y;
  if (!d) return `${month} ${y}`;
  return locale === 'fr' ? `${Number(d)} ${month} ${y}` : `${month} ${Number(d)}, ${y}`;
}
