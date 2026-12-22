import type { Metadata } from 'next';
import { ChapterHeading } from '@/components/ChapterHeading';
import { PageShell } from '@/components/PageShell';
import { t } from '@/content/i18n';
import { profile } from '@/content/profile';
import { pursuits } from '@/content/pursuits';
import { filled, type Locale } from '@/content/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const key = locale as Locale;
  const copy = t(key);
  return {
    title: `${copy.about.title} — ${profile.name}`,
    description: copy.contact.lead,
    alternates: { languages: { en: '/en/about/', fr: '/fr/about/' } },
  };
}

/**
 * Qui, quoi, comment joindre. Tout vient de /content (profile.about, stack, envies).
 */
export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const key = locale as Locale;
  const copy = t(key);
  const [work, run] = pursuits[key];

  const email = filled(profile.links.email);
  const github = filled(profile.links.github);
  const linkedin = filled(profile.links.linkedin);
  type ContactLink = { label: string; href: string; text: string };
  // Les libellés viennent d'un dictionnaire `as const` : on élargit avant de filtrer.
  const candidates: (ContactLink | null)[] = [
    email ? { label: copy.contact.email, href: `mailto:${email}`, text: email } : null,
    github ? { label: copy.contact.github, href: github, text: github.replace(/^https?:\/\//, '') } : null,
    linkedin
      ? { label: copy.contact.linkedin, href: linkedin, text: linkedin.replace(/^https?:\/\/(www\.)?/, '') }
      : null,
  ];
  const contacts = candidates.filter((item): item is ContactLink => item !== null);

  return (
    <PageShell locale={key} path="about/">
      <div className="shell pb-16 pt-10 sm:pt-16">
        <div className="mx-auto max-w-prose">
          <h1 className="font-serif text-title font-semibold">{copy.about.title}</h1>
          <p className="label mt-6 text-label-sm text-dim">
            {profile.name} · {profile.role[key]} · {profile.location[key]}
          </p>
          <p className="mt-6 font-serif text-[1.35rem] italic leading-snug">{copy.contact.lead}</p>

          <div className="notes mt-10">
            {profile.about.intro[key].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 border-b border-fg/15">
            {[
              { label: copy.about.experience, value: profile.about.experience[key] },
              { label: copy.about.education, value: profile.about.education[key] },
              { label: copy.about.languages, value: profile.about.languages[key] },
            ].map((row) => (
              <div key={row.label} className="grid gap-1 border-t border-fg/15 py-3 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4">
                <dt className="label text-label-sm text-dim">{row.label}</dt>
                <dd className="m-0 text-fg2">{row.value}</dd>
              </div>
            ))}
          </dl>

          <section className="mt-16" aria-labelledby="stack">
            <ChapterHeading number={1} title={copy.about.stack} id="stack" />
            <ul className="mt-8 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 font-mono text-[0.9375rem] text-fg2">
              {profile.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="mt-16" aria-labelledby="pursuits">
            <ChapterHeading number={2} title={copy.about.pursuits} id="pursuits" />
            <div className="mt-8 grid gap-10 sm:grid-cols-2">
              {[
                { title: copy.about.pursuitsWork, items: work },
                { title: copy.about.pursuitsRun, items: run },
              ].map((group) => (
                <div key={group.title}>
                  <h3 className="label text-label-sm text-dim">{group.title}</h3>
                  <ul className="mt-4 list-none space-y-2 p-0">
                    {group.items.map((item) => (
                      <li key={item} className="font-serif text-[1.25rem] italic leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="mt-16 scroll-mt-6" aria-labelledby="contact-title">
            <ChapterHeading number={3} title={copy.contact.title} id="contact-title" />
            {contacts.length > 0 ? (
              <dl className="mt-8 border-b border-fg/15">
                {contacts.map((item) => (
                  <div key={item.href} className="grid gap-1 border-t border-fg/15 py-3 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4">
                    <dt className="label text-label-sm text-dim">{item.label}</dt>
                    <dd className="m-0 break-all">
                      <a href={item.href} className="prose-link">
                        {item.text}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>
        </div>
      </div>
    </PageShell>
  );
}
