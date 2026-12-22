import type { Localized } from './types';

export const profile = {
  name: 'Aj',
  role: { en: 'Data Engineer', fr: 'Data Engineer' } satisfies Localized,
  location: { en: 'France → Switzerland', fr: 'France → Suisse' } satisfies Localized,
  /**
   * Accroche de l'accueil. `[texte](projects)` et `[texte](trail)` deviennent des liens
   * vers ces pages ; `\n` marque le retour à la ligne voulu sur grand écran.
   * Les deux sens de « tenir la distance » sont voulus : fiabilité et endurance.
   */
  headline: {
    en: 'I build [data pipelines](projects)\nthat go [the distance](trail).',
    fr: 'Je construis des [pipelines de données](projects)\nqui tiennent [la distance](trail).',
  } satisfies Localized,
  /** Page À propos. Pas de date de disponibilité : choix d'Aj. */
  about: {
    intro: {
      en: [
        'I am a data engineer with four years of experience. Today I build and run the pipelines, the data warehouse and the AI tools of a data team.',
        'On an ultra as on a pipeline, what matters is going the distance: pacing the effort, planning the refuelling, and getting going again when something breaks.',
      ],
      fr: [
        "Je suis data engineer, avec quatre ans d'expérience. Aujourd'hui, je construis et je fais tourner les pipelines, l'entrepôt de données et les outils IA d'une équipe data.",
        "Sur un ultra comme sur un pipeline, ce qui compte, c'est de tenir la distance : bien gérer l'effort, prévoir les ravitaillements, et repartir quand ça casse.",
      ],
    } satisfies Localized<string[]>,
    education: {
      en: 'DUT in Computer Science · Bachelor’s in Applied Maths and Computer Science (MIASHS) · Master’s in Information Systems (MIAGE), Big Data & Machine Learning track',
      fr: 'DUT informatique · Licence MIASHS · Master MIAGE, spécialité big data et machine learning',
    } satisfies Localized,
    experience: { en: '4 years, currently Data Engineer', fr: "4 ans, aujourd'hui Data Engineer" } satisfies Localized,
    languages: {
      en: 'French (native) · English (C1) · German (learning)',
      fr: 'Français (natif) · Anglais (C1) · Allemand (en apprentissage)',
    } satisfies Localized,
  },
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
