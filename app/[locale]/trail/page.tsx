import type { Metadata } from 'next';
import { ActivityHeatmap } from '@/components/ActivityHeatmap';
import { Annotation } from '@/components/Annotation';
import { ChapterHeading } from '@/components/ChapterHeading';
import { ColorBlock } from '@/components/ColorBlock';
import { PageShell } from '@/components/PageShell';
import { RaceLog } from '@/components/RaceLog';
import { SeasonCalendar } from '@/components/SeasonCalendar';
import { Sketch } from '@/components/Sketch';
import { t } from '@/content/i18n';
import { profile } from '@/content/profile';
import { races } from '@/content/races';
import type { Locale } from '@/content/types';
import { buildDate, contributions, training } from '@/lib/data';
import { spanOf } from '@/lib/heatmap';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = t(locale as Locale);
  return {
    title: `${copy.nav.trail} — ${profile.name}`,
    description: copy.trail.lead,
    alternates: { languages: { en: '/en/trail/', fr: '/fr/trail/' } },
  };
}

/**
 * Le parcours sportif, au format « notes » : la saison sur un bloc jaune,
 * le carnet de course, puis code et kilomètres sur la même grille.
 */
export default async function TrailPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const key = locale as Locale;
  const copy = t(key);
  const today = buildDate();

  const commits = contributions();
  const km = training();
  // Les deux grilles partagent les semaines des commits : même année, colonne pour colonne.
  const span = spanOf(commits.days) ?? (km ? spanOf(km.days) : null);

  return (
    <PageShell locale={key} path="trail/">
      <header className="shell pb-14 pt-10 sm:pt-16">
        <div className="mx-auto max-w-prose">
          <Annotation title={copy.trail.title} />
          <p className="mt-6 text-fg2">{copy.trail.lead}</p>
        </div>
      </header>

      <ColorBlock id="season">
        <Sketch variant="mountain" className="mx-auto mb-14 text-ink" />
        <ChapterHeading number={1} title={copy.trail.season} onYellow />
        <div className="mt-10">
          <SeasonCalendar races={races} locale={key} now={new Date(`${today}T00:00:00Z`)} />
        </div>
      </ColorBlock>

      <section id="races" className="shell scroll-mt-6 py-16 sm:py-24">
        <ChapterHeading number={2} title={copy.trail.races} />
        <div className="mt-10">
          <RaceLog races={races} locale={key} today={today} />
        </div>
      </section>

      <section id="activity" className="shell scroll-mt-6 pb-16 sm:pb-24">
        <ChapterHeading number={3} title={copy.trail.activity} />
        <p className="mt-6 max-w-prose text-fg2">
          {km ? copy.trail.activityLead : copy.trail.activityLeadCodeOnly}
        </p>
        <div className="mt-10 space-y-12">
          <ActivityHeatmap
            days={commits.days}
            unit="commits"
            palette="code"
            locale={key}
            label={copy.heatmap.codeLabel}
            stale={commits.stale}
            span={span}
          />
          {/* La grille des kilomètres n'existe que si data/training.json est présent. */}
          {km ? (
            <div>
              <ActivityHeatmap
                days={km.days}
                unit="km"
                palette="run"
                locale={key}
                label={copy.heatmap.runLabel}
                span={span}
              />
              {/* Attribution exigée par l'accord d'API Strava. */}
              {km.source?.startsWith('strava') ? (
                <a href="https://www.strava.com" className="mono-link mt-3 inline-block text-label-sm">
                  {copy.heatmap.poweredByStrava}
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}
