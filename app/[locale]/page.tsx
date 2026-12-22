import type { Metadata } from 'next';
import Link from 'next/link';
import { Emblem } from '@/components/Emblem';
import { Headline, plainHeadline } from '@/components/Headline';
import { HeatmapStrip } from '@/components/HeatmapStrip';
import { SiteFooter } from '@/components/SiteFooter';
import { TopBar } from '@/components/TopBar';
import { t } from '@/content/i18n';
import { profile } from '@/content/profile';
import { filled, type Locale } from '@/content/types';
import { contributions, lastUpdated } from '@/lib/data';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const key = locale as Locale;
  return {
    title: `${profile.name} — ${profile.role[key]}`,
    description: plainHeadline(profile.headline[key]),
    alternates: { languages: { en: '/en/', fr: '/fr/' } },
  };
}

function DatabaseIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
      <ellipse cx="8" cy="3.5" rx="5.5" ry="2" />
      <path d="M2.5 3.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9" />
      <path d="M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2" />
    </svg>
  );
}

function MountainIcon() {
  return (
    <svg width="16" height="15" viewBox="0 0 16 15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M1 13.5 6 4.5l3 5 2-3 4 7Z" />
      <path d="M4.6 7 6 8l1.3-1" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Accueil : tout au centre, beaucoup de vide. Emblème, accroche, deux rangées
 * de liens, la heatmap des commits en discret. Rien à faire défiler sur grand écran.
 */
export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const key = locale as Locale;
  const copy = t(key);
  const commits = contributions();

  const github = filled(profile.links.github);
  const linkedin = filled(profile.links.linkedin);
  const email = filled(profile.links.email);

  type NavItem = { href: string; label: string; internal: boolean };
  // Les libellés viennent d'un dictionnaire `as const` : on élargit avant de filtrer.
  const candidates: (NavItem | null)[] = [
    { href: `/${key}/about/`, label: copy.nav.about, internal: true },
    github ? { href: github, label: copy.nav.github, internal: false } : null,
    linkedin ? { href: linkedin, label: copy.nav.linkedin, internal: false } : null,
    email ? { href: `mailto:${email}`, label: copy.nav.email, internal: false } : null,
  ];
  const secondary = candidates.filter((item): item is NavItem => item !== null);

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar locale={key} home />

      <main
        id="content"
        className="flex flex-1 flex-col items-center justify-center gap-11 px-5 py-12 text-center"
      >
        <h1 className="sr-only">{`${profile.name} — ${profile.role[key]}`}</h1>

        <Emblem id="home" size={116} className="text-fg" />

        <p className="max-w-[18em] font-serif text-tagline italic">
          <Headline source={profile.headline[key]} locale={key} />
        </p>

        <nav aria-label={copy.nav.main} className="flex flex-col items-center gap-3">
          <ul className="flex list-none flex-wrap justify-center gap-x-9 gap-y-1 p-0">
            <li>
              <Link href={`/${key}/projects/`} className="mono-link inline-flex min-h-11 items-center gap-2.5">
                <DatabaseIcon />
                {copy.nav.projects}
              </Link>
            </li>
            <li>
              <Link href={`/${key}/trail/`} className="mono-link inline-flex min-h-11 items-center gap-2.5">
                <MountainIcon />
                {copy.nav.trail}
              </Link>
            </li>
          </ul>
          <ul className="flex list-none flex-wrap justify-center gap-x-9 gap-y-1 p-0">
            {secondary.map((item) => (
              <li key={item.href}>
                {item.internal ? (
                  <Link href={item.href} className="mono-link inline-flex min-h-11 items-center">
                    {item.label}
                  </Link>
                ) : (
                  <a href={item.href} className="mono-link inline-flex min-h-11 items-center">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <HeatmapStrip
          days={commits.days}
          caption={copy.home.heatmapCaption}
          summary={copy.heatmap.totalCommits}
        />
      </main>

      <SiteFooter locale={key} lastUpdated={lastUpdated()} />
    </div>
  );
}
