import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChapterHeading } from '@/components/ChapterHeading';
import { ColorBlock } from '@/components/ColorBlock';
import { PageShell } from '@/components/PageShell';
import { ProjectMedia } from '@/components/ProjectMedia';
import { Sketch } from '@/components/Sketch';
import { ProjectStatusLabel } from '@/components/StatusLabel';
import { t } from '@/content/i18n';
import { profile } from '@/content/profile';
import { projectBySlug, projectsWithPage } from '@/content/projects';
import { locales, localized, type Locale } from '@/content/types';
import { repoActivity } from '@/lib/data';

// Seuls les projets qui ont une page sont exportés ; les autres slugs donnent la 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projectsWithPage.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  const oneLiner = localized(project.oneLiner, locale as Locale);
  return {
    title: `${project.title} — ${profile.name}`,
    ...(oneLiner ? { description: oneLiner } : {}),
    alternates: { languages: { en: `/en/projects/${slug}/`, fr: `/fr/projects/${slug}/` } },
  };
}

/** 12 dernières semaines de commits du repo, une barre par semaine. */
function RecentActivity({ weeks, label }: { weeks: number[]; label: string }) {
  const recent = weeks.slice(-12);
  const peak = Math.max(...recent, 1);
  const sum = recent.reduce((a, b) => a + b, 0);

  return (
    <div role="img" aria-label={`${label} : ${sum}`} className="flex h-7 items-end gap-1">
      {recent.map((count, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="w-2 bg-fg"
          style={{ height: `${Math.max(3, (count / peak) * 28)}px`, opacity: count === 0 ? 0.15 : 1 }}
        />
      ))}
    </div>
  );
}

/** Ligne du bloc « En bref » : libellé mono à gauche, valeur à droite. Rien si vide. */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-fg/15 py-3 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4">
      <dt className="label text-label-sm text-dim">{label}</dt>
      <dd className="m-0">{children}</dd>
    </div>
  );
}

/**
 * Page projet au format « notes » : en-tête, bloc « En bref » dès le premier écran,
 * puis le récit. Le premier chapitre s'ouvre sur un bloc jaune avec un croquis.
 */
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const key = locale as Locale;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const copy = t(key);
  const oneLiner = localized(project.oneLiner, key);
  const body = project.body?.[key]?.filter((paragraph) => paragraph.trim() !== '') ?? [];
  const position = projectsWithPage.findIndex((item) => item.slug === project.slug);
  const next = projectsWithPage.length > 1 ? projectsWithPage[(position + 1) % projectsWithPage.length] : null;
  const weeks = project.repo ? repoActivity()[project.repo] : undefined;
  const [first, ...rest] = body;

  return (
    <PageShell locale={key} path={`projects/${project.slug}/`}>
      <article>
        <header className="shell pb-12 pt-10 sm:pt-16">
          <div className="mx-auto max-w-prose">
            <p className="label text-label-sm text-dim">
              {copy.project.number} {String(position + 1).padStart(2, '0')}
            </p>
            <h1 className="mt-4 font-serif text-title font-semibold">{project.title}</h1>
            {oneLiner ? <p className="mt-6 font-serif text-[1.35rem] italic leading-snug text-fg2">{oneLiner}</p> : null}

            {/* « En bref » : tout ce qu'un recruteur doit voir sans faire défiler. */}
            <dl className="mt-10 border-b border-fg/15">
              <Row label={copy.project.status}>
                <ProjectStatusLabel status={project.status} locale={key} />
              </Row>
              <Row label={copy.project.context}>
                <span className="label text-label-sm text-fg2">{copy.context[project.context ?? 'personal']}</span>
              </Row>
              {project.stack.length > 0 ? (
                <Row label={copy.project.stack}>
                  <span className="font-mono text-[0.875rem] text-fg2">{project.stack.join(' · ')}</span>
                </Row>
              ) : null}
              {weeks && weeks.length > 0 ? (
                <Row label={copy.project.recentActivity}>
                  <RecentActivity weeks={weeks} label={copy.project.recentActivity} />
                </Row>
              ) : null}
              {project.repo || project.demo ? (
                <Row label={copy.project.links}>
                  <span className="flex flex-wrap gap-x-6">
                    {project.repo ? (
                      <a href={`https://github.com/${project.repo}`} className="mono-link">
                        {copy.project.repo}
                      </a>
                    ) : null}
                    {project.demo ? (
                      <span className="inline-flex flex-wrap items-baseline gap-x-2">
                        <a href={project.demo} className="mono-link">
                          {copy.project.demo}
                        </a>
                        {project.demoNote ? (
                          <span className="font-mono text-[0.75rem] text-dim">({project.demoNote[key]})</span>
                        ) : null}
                      </span>
                    ) : null}
                  </span>
                </Row>
              ) : null}
            </dl>

            {/* `metrics: null` tant qu'Aj n'a pas fourni de chiffres : aucune valeur inventée. */}
            {project.metrics && project.metrics.length > 0 ? (
              <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div key={metric.value}>
                    <dt className="label text-label-sm text-dim">{metric.label[key]}</dt>
                    <dd className="m-0 mt-1 whitespace-nowrap font-serif text-4xl font-semibold">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </header>

        <ColorBlock>
          <div className="mx-auto max-w-prose">
            <Sketch variant={project.sketch ?? 'pipeline'} className="mx-auto mb-12 text-ink" />
            <ChapterHeading number={1} title={copy.project.notes} onYellow />
            {first ? (
              <p className="mt-8">{first}</p>
            ) : (
              /* Rien d'écrit pour l'instant : on le dit, on n'invente pas de contenu. */
              <p className="mt-8 font-serif text-[1.25rem] italic">{copy.project.noDescription}</p>
            )}
          </div>
        </ColorBlock>

        {project.media || rest.length > 0 ? (
          <div className="shell py-16">
            <div className="notes mx-auto max-w-prose">
              <ProjectMedia media={project.media} locale={key} />
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        ) : null}

        <nav className="shell pt-12" aria-label={copy.nav.projects}>
          <div className="mx-auto flex max-w-prose flex-wrap justify-between gap-4 border-t border-fg/20 pt-6">
            <Link href={`/${key}/projects/`} className="mono-link">
              ← {copy.project.back}
            </Link>
            {next && next.slug !== project.slug ? (
              <Link href={`/${key}/projects/${next.slug}/`} className="mono-link">
                {copy.project.next} →
              </Link>
            ) : null}
          </div>
        </nav>
      </article>
    </PageShell>
  );
}
