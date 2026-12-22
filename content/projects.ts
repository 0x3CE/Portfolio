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
    slug: 'internal-docs-assistant',
    title: 'Internal Docs Assistant (RAG)',
    status: 'building',
    context: 'pro',
    oneLiner: {
      en: 'Answers customer-service questions from internal documentation in seconds, using a self-hosted LLM.',
      fr: 'Répond en quelques secondes aux questions du service client à partir de la documentation interne, avec un LLM hébergé sur place.',
    },
    body: {
      en: [
        'To answer a customer, the support team first had to dig the right information out of the internal documentation.',
        'I built a Python web app that queries this documentation with RAG. It relies on a DuckDB database, and an LLM (Qwen 2.5 14B Instruct, served by Ollama) writes the answer from the retrieved passages. Everything runs on one of the company’s H200 GPUs: no data leaves the building.',
        'The tool goes beyond search: it helps draft reply emails and surfaces statistics on the customers who come back most often.',
        'It is in production with a pilot group, answering in under 5 seconds even for the longest requests. Next step: scaling it up to open it to more than 500 users.',
        'I designed and built it on my own, with Claude as a coding assistant.',
      ],
      fr: [
        'Pour répondre à un client, le service client devait d’abord retrouver la bonne information dans la documentation interne.',
        'J’ai construit une application web en Python qui interroge cette documentation par RAG. Elle s’appuie sur une base DuckDB, et un LLM (Qwen 2.5 14B Instruct, servi par Ollama) rédige la réponse à partir des passages retrouvés. Tout tourne sur un GPU H200 de l’entreprise : aucune donnée ne sort.',
        'L’outil va plus loin que la recherche : il aide à rédiger les e-mails de réponse et sort des statistiques sur les clients qui reviennent le plus souvent.',
        'Il est en production auprès d’un groupe pilote, avec des réponses en moins de 5 secondes, même pour les demandes les plus longues. Prochaine étape : la montée en charge, pour l’ouvrir à plus de 500 utilisateurs.',
        'Je l’ai conçu et développé seul, avec Claude comme assistant de code.',
      ],
    },
    stack: ['Python', 'Ollama', 'Qwen 2.5 14B Instruct', 'DuckDB', 'NVIDIA H200'],
    // Fourni par Aj : temps de réponse maximal observé.
    metrics: [{ label: { en: 'Response time', fr: 'Temps de réponse' }, value: '< 5 s' }],
    repo: null,
    demo: null,
  },
  {
    slug: 'data-mcp-server',
    title: 'Internal Data MCP Server',
    status: 'building',
    context: 'pro',
    oneLiner: {
      en: "Gives AI assistants read access to the company's core data: sales, purchasing, accounting and inventory.",
      fr: "Donne aux assistants IA un accès en lecture aux données clés de l'entreprise : ventes, achats, comptabilité et stocks.",
    },
    body: {
      en: [
        "The goal: query the company's core data (sales, purchasing, accounting, inventory) straight from an AI assistant, through the MCP protocol.",
        'Security comes first: parameterized queries, dedicated read-only views, permissions checked tool by tool, and an audit log of every call.',
        'The roadmap: a pilot with the data team, then a company-wide rollout with OAuth 2.1 authentication.',
        'I am building it with a colleague.',
      ],
      fr: [
        "L'objectif : pouvoir interroger les principales données de l'entreprise (ventes, achats, comptabilité, stocks) directement depuis un assistant IA, grâce au protocole MCP.",
        "La sécurité passe avant tout : requêtes paramétrées, vues dédiées en lecture seule, droits vérifiés outil par outil, et journal d'audit de chaque appel.",
        "La feuille de route : un pilote avec l'équipe data, puis un déploiement à toute l'entreprise, avec une authentification OAuth 2.1.",
        'Je mène ce projet en binôme avec un collègue.',
      ],
    },
    // Stack à compléter quand elle sera arrêtée (transport, auth, hébergement, clients IA).
    stack: ['Python', 'MCP'],
    metrics: null,
    repo: null,
    demo: null,
  },
  {
    slug: 'domain-data-warehouse',
    title: 'Domain Data Warehouse',
    status: 'shipped',
    context: 'pro',
    oneLiner: {
      en: 'Aggregates the mirror database every evening into clear business domains: sales, customers, purchasing, inventory.',
      fr: 'Agrège chaque soir la base miroir en domaines métier clairs : ventes, clients, achats, stocks.',
    },
    body: {
      en: [
        'The warehouse aggregates the data of the mirror database into far more concise tables, organized into well-defined business domains: sales, customers, purchasing, inventory, and more.',
        'It is rebuilt every evening: SQL scripts on MariaDB, run by a scheduled task.',
        'I maintain it and extend it.',
        'Work in progress: today, if the load crashes, everything has to be run again, which wastes a lot of time. I am building a differential version that only processes what changed and, when something fails, only reruns what was lost.',
      ],
      fr: [
        "L'entrepôt agrège les données de la base miroir en tables beaucoup plus concises, rangées par domaines métier bien définis : ventes, clients, achats, stocks…",
        'Il se reconstruit tous les soirs : des scripts SQL sur MariaDB, lancés par une tâche planifiée.',
        'Je le maintiens et je l’étends.',
        "Le chantier en cours : aujourd'hui, si le chargement plante, il faut tout relancer, et c'est une grosse perte de temps. Je travaille sur une version différentielle, qui ne traite que ce qui a changé et, en cas d'erreur, ne relance que ce qui a été perdu.",
      ],
    },
    stack: ['MariaDB', 'SQL', 'Windows Task Scheduler'],
    metrics: null,
    repo: null,
    demo: null,
  },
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
    sketch: 'chart',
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
