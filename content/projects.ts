import { TODO, type Project } from './types';

/*
 * Ajouter un visuel à un projet : déposer le fichier dans /public/media,
 * puis ajouter l'une de ces deux clés à l'objet du projet.
 *
 *   media: {
 *     type: 'image',
 *     src: '/media/investment-thesis.png',
 *     alt: { en: 'Thesis builder screen', fr: "Écran du générateur de thèse" },
 *   },
 *
 *   media: {
 *     type: 'video',
 *     src: '/media/budget-plus.mp4',
 *     poster: '/media/budget-plus.jpg',   // requis
 *     alt: { en: 'Budget app walkthrough', fr: "Démo de l'app budget" },
 *   },
 *
 * Sans `media`, la page projet ouvre sur un croquis au trait.
 *
 * Ordre = ordre d'affichage. Un projet `planned` sans `body` n'a pas de page :
 * il apparaît dans « En préparation », sans lien.
 */

export const projects = [
  {
    // Projet phare data engineering (plan Suisse, nov. 2026). Remplace la plateforme de logs PX4.
    slug: 'financial-reference-data',
    title: 'Financial Reference Data',
    status: 'planned',
    oneLiner: {
      en: 'Builds a reference-data platform for financial entities and instruments, from the GLEIF LEI registry and ESMA FIRDS.',
      fr: "Construit une plateforme de données de référence financières, à partir du registre LEI de GLEIF et d'ESMA FIRDS.",
    },
    stack: [],
    metrics: null,
    repo: null,
    demo: null,
  },
  {
    slug: 'investment-thesis',
    title: 'Investment Thesis Builder',
    status: 'building',
    oneLiner: { en: TODO, fr: TODO },
    stack: [],
    metrics: null,
    repo: null,
    demo: null,
  },
  {
    slug: 'budget-plus',
    title: 'Budget+ Finance',
    status: 'planned',
    oneLiner: { en: TODO, fr: TODO },
    stack: [],
    metrics: null,
    repo: null,
    demo: null,
  },
  {
    slug: 'data-analysis',
    title: 'Data Analysis',
    status: 'planned',
    oneLiner: { en: TODO, fr: TODO },
    stack: [],
    metrics: null,
    repo: null,
    demo: null,
  },
] satisfies Project[];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Une page projet n'existe que si le projet a commencé ou qu'il y a quelque chose à lire. */
export function hasPage(project: Project): boolean {
  const written = [...(project.body?.en ?? []), ...(project.body?.fr ?? [])].some(
    (paragraph) => paragraph.trim() !== '',
  );
  return project.status !== 'planned' || written;
}

/** Projets qui ont une page, dans l'ordre d'affichage. */
export const projectsWithPage = projects.filter(hasPage);
