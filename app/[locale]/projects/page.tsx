import type { Metadata } from 'next';
import Link from 'next/link';
import { Annotation } from '@/components/Annotation';
import { PageShell } from '@/components/PageShell';
import { ProjectStatusLabel } from '@/components/StatusLabel';
import { t } from '@/content/i18n';
import { profile } from '@/content/profile';
import { hasPage, projects } from '@/content/projects';
import { localized, type Locale } from '@/content/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = t(locale as Locale);
  return {
    title: `${copy.nav.projects} — ${profile.name}`,
    description: copy.projects.lead,
    alternates: { languages: { en: '/en/projects/', fr: '/fr/projects/' } },
  };
}

/**
 * Sommaire numéroté, pas de grille de cartes. Les projets qui ont une page d'abord ;
 * les projets prévus sans contenu ensuite, sous « En préparation », sans lien.
 */
export default async function ProjectsIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const key = locale as Locale;
  const copy = t(key);

  const open = projects.filter(hasPage);
  const later = projects.filter((project) => !hasPage(project));

  return (
    <PageShell locale={key} path="projects/">
      <div className="shell pb-16 pt-10 sm:pt-16">
        <div className="mx-auto max-w-prose">
          <Annotation title={copy.projects.title} />
          <p className="mt-6 text-fg2">{copy.projects.lead}</p>

          {open.length === 0 && later.length === 0 ? (
            <p className="mt-12 text-dim">{copy.projects.empty}</p>
          ) : null}

          <ol className="mt-14 list-none space-y-0 p-0">
            {open.map((project, index) => {
              const oneLiner = localized(project.oneLiner, key);
              return (
                <li key={project.slug} className="border-t border-fg/20 py-8">
                  <Link href={`/${key}/projects/${project.slug}/`} className="group grid grid-cols-[3.5rem_1fr] gap-x-4 no-underline">
                    <span aria-hidden="true" className="font-serif text-numeral leading-none text-fg/25">
                      {index + 1}
                    </span>
                    <span className="block">
                      <span className="block font-serif text-[1.35rem] font-semibold uppercase leading-tight tracking-[0.02em] group-hover:underline group-hover:decoration-dotted group-hover:decoration-2 group-hover:underline-offset-4">
                        {project.title}
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                        <ProjectStatusLabel status={project.status} locale={key} />
                        {project.context === 'pro' ? (
                          <span className="label text-label-sm text-dim">{copy.context.pro}</span>
                        ) : null}
                      </span>
                      {oneLiner ? <span className="mt-3 block text-fg2">{oneLiner}</span> : null}
                      {project.stack.length > 0 ? (
                        <span className="label mt-3 block text-label-sm text-dim">{project.stack.join(' · ')}</span>
                      ) : null}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>

          {later.length > 0 ? (
            <section aria-labelledby="in-the-works" className="mt-10 border-t border-fg/20 pt-8">
              <h2 id="in-the-works" className="label text-dim">
                {copy.projects.inTheWorks}
              </h2>
              <ul className="mt-6 list-none space-y-6 p-0">
                {later.map((project) => {
                  const oneLiner = localized(project.oneLiner, key);
                  return (
                    <li key={project.slug}>
                      <p className="font-serif text-[1.15rem] font-semibold uppercase tracking-[0.02em]">
                        {project.title}
                      </p>
                      {oneLiner ? <p className="mt-1 text-fg2">{oneLiner}</p> : null}
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </PageShell>
  );
}
