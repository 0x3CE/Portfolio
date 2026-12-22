import type { Localized } from './types';

export const profile = {
  name: 'Aj',
  role: { en: 'Data Engineer', fr: 'Data Engineer' } satisfies Localized,
  location: 'France → Suisse',
  /**
   * Accroche de l'accueil. `[texte](projects)` et `[texte](trail)` deviennent des liens
   * vers ces pages ; `\n` marque le retour à la ligne voulu sur grand écran.
   * Les deux sens de « tenir la distance » sont voulus : fiabilité et endurance.
   */
  headline: {
    en: 'I build [data pipelines](projects)\nthat go [the distance](trail).',
    fr: 'Je construis des [pipelines de données](projects)\nqui tiennent [la distance](trail).',
  } satisfies Localized,
  /** Texte de l'emblème circulaire : en haut, puis en bas du cercle. Court, en capitales. */
  emblem: { top: 'Data Engineer', bottom: 'Aj · Ultra-trail' },
  stack: [
    'SQL',
    'MariaDB',
    'Python',
    'Power BI',
    'DAX',
    'React',
    'Pandas',
    'Git',
    'Sklearn',
    'TensorFlow',
  ],
  links: {
    github: 'https://github.com/0x3CE',
    linkedin: 'https://www.linkedin.com/in/antoine-junot/',
    email: 'antoine.junotpro@pm.me',
  },
  githubUsername: '0x3CE',
};
