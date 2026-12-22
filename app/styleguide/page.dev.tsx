import type { Metadata } from 'next';
import { ActivityHeatmap } from '@/components/ActivityHeatmap';
import { Annotation } from '@/components/Annotation';
import { ChapterHeading } from '@/components/ChapterHeading';
import { ColorBlock } from '@/components/ColorBlock';
import { Emblem } from '@/components/Emblem';
import { Sketch } from '@/components/Sketch';
import { ProjectStatusLabel, RaceStatusLabel } from '@/components/StatusLabel';
import { ThemeToggle } from '@/components/ThemeToggle';
import { contrastRatio, wcagLevel } from '@/lib/contrast';
import { sampleDays } from '@/lib/heatmap';

export const metadata: Metadata = {
  title: 'Styleguide — Aj',
  robots: { index: false, follow: false },
};

const themes = [
  {
    name: 'Sombre (défaut)',
    tokens: [
      { name: 'bg', hex: '#1B1B1B' },
      { name: 'fg', hex: '#FFFFFF' },
      { name: 'fg2', hex: '#EEEEE7' },
      { name: 'dim', hex: '#A5A5A0' },
      { name: 'marker', hex: '#F2564B' },
    ],
  },
  {
    name: 'Clair',
    tokens: [
      { name: 'bg', hex: '#EEEEE7' },
      { name: 'fg', hex: '#1B1B1B' },
      { name: 'fg2', hex: '#4A4A45' },
      { name: 'dim', hex: '#60605A' },
      { name: 'marker', hex: '#BE3226' },
    ],
  },
  {
    name: 'Fixes',
    tokens: [
      { name: 'yellow', hex: '#F8D94A' },
      { name: 'ink', hex: '#1B1B1B' },
      { name: 'blue', hex: '#0C50FF' },
    ],
  },
];

const pairs: { fg: string; bg: string; label: string }[] = [
  { fg: '#FFFFFF', bg: '#1B1B1B', label: 'fg sur bg (sombre)' },
  { fg: '#A5A5A0', bg: '#1B1B1B', label: 'dim sur bg (sombre)' },
  { fg: '#F2564B', bg: '#1B1B1B', label: 'marker sur bg (sombre)' },
  { fg: '#1B1B1B', bg: '#EEEEE7', label: 'fg sur bg (clair)' },
  { fg: '#60605A', bg: '#EEEEE7', label: 'dim sur bg (clair)' },
  { fg: '#BE3226', bg: '#EEEEE7', label: 'marker sur bg (clair)' },
  { fg: '#1B1B1B', bg: '#F8D94A', label: 'ink sur yellow' },
  { fg: '#F8D94A', bg: '#1B1B1B', label: 'yellow sur ink' },
  { fg: '#F2564B', bg: '#F8D94A', label: 'marker sur yellow (décor seulement)' },
];

/** Date fixe : les captures Playwright ne doivent pas bouger d'un jour à l'autre. */
const SAMPLE_END = new Date('2026-09-20T00:00:00Z');

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-12">
      <h2 className="label mb-8 text-dim">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  const codeDays = sampleDays(7, SAMPLE_END);
  const runDays = sampleDays(42, SAMPLE_END).map((day) => ({
    ...day,
    value: day.value === 0 ? 0 : Math.round(day.value * 2.4),
  }));

  return (
    <main>
      <div className="shell py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="label inline-block bg-yellow px-3 py-1 text-label-sm text-ink">
            données factices — page hors production
          </p>
          <ThemeToggle label="Thème" toggleLabel="Basculer entre thème sombre et thème clair" />
        </div>
        <h1 className="mt-8 font-serif text-title font-semibold">Styleguide</h1>
        <p className="mt-4 max-w-prose text-fg2">
          Référence visuelle du portfolio. Toutes les données affichées ici sont générées et n’ont
          aucune valeur réelle. Cette page est retirée du build de production.
        </p>

        <Block title="Couleurs">
          <div className="space-y-8">
            {themes.map((theme) => (
              <div key={theme.name}>
                <p className="label text-label-sm">{theme.name}</p>
                <ul className="mt-3 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-5">
                  {theme.tokens.map((token) => (
                    <li key={token.name}>
                      <div className="h-16 border border-fg/20" style={{ background: token.hex }} />
                      <p className="label mt-2 text-label-sm">{token.name}</p>
                      <p className="font-mono text-[0.75rem] text-dim">{token.hex}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Contraste">
          <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {pairs.map((pair) => {
              const ratio = contrastRatio(pair.fg, pair.bg);
              return (
                <li
                  key={pair.label}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                  style={{ background: pair.bg, color: pair.fg }}
                >
                  <span>{pair.label}</span>
                  <span className="font-mono text-[0.75rem]">
                    {ratio.toFixed(1)} · {wcagLevel(ratio)}
                  </span>
                </li>
              );
            })}
          </ul>
        </Block>

        <Block title="Typographie">
          <div className="space-y-8">
            <div>
              <p className="label text-label-sm text-dim">Newsreader italique · accroche</p>
              <p className="font-serif text-tagline italic">
                Je construis des <a className="prose-link" href="#">pipelines de données</a> qui tiennent{' '}
                <a className="prose-link" href="#">la distance</a>.
              </p>
            </div>
            <div>
              <p className="label text-label-sm text-dim">Newsreader 600 · titre de page</p>
              <p className="font-serif text-title font-semibold">Investment Thesis Builder</p>
            </div>
            <div className="max-w-prose">
              <p className="label text-label-sm text-dim">Newsreader · texte long</p>
              <p>
                Le texte courant fait 18 pixels, interligne 1,6, sur une colonne de 62 caractères au
                plus. Les liens dans le texte sont soulignés en <a className="prose-link" href="#">pointillé</a>.
              </p>
            </div>
            <div>
              <p className="label text-label-sm text-dim">DM Mono · libellés et navigation</p>
              <p className="flex flex-wrap gap-8">
                <a className="mono-link" href="#">Projets</a>
                <a className="mono-link" href="#">Trail</a>
                <span className="label text-label-sm text-dim">Mis à jour le 2 nov. 2026</span>
              </p>
            </div>
            <div>
              <p className="label text-label-sm text-dim">Permanent Marker · annotation, 1 à 3 mots</p>
              <Annotation title={{ pre: 'Projets en ', struck: 'cours', written: 'chantier', post: '' }} />
            </div>
          </div>
        </Block>

        <Block title="Emblème et statuts">
          <div className="flex flex-wrap items-center gap-10">
            <Emblem id="sg-emblem" size={116} />
            <Emblem id="sg-emblem-bare" size={34} bare />
            <div className="space-y-2">
              <ProjectStatusLabel status="building" locale="fr" />
              <br />
              <ProjectStatusLabel status="planned" locale="fr" />
              <br />
              <ProjectStatusLabel status="shipped" locale="fr" />
            </div>
            <div className="flex flex-col gap-2">
              <RaceStatusLabel status="finished" locale="fr" />
              <RaceStatusLabel status="upcoming" locale="fr" />
              <RaceStatusLabel status="pending" locale="fr" />
            </div>
          </div>
        </Block>

        <Block title="Chapitre">
          <ChapterHeading number={2} title="Courses" />
        </Block>
      </div>

      <ColorBlock>
        <ChapterHeading number={1} title="Bloc jaune et croquis" onYellow />
        <div className="mt-10 grid gap-10 sm:grid-cols-3">
          <Sketch variant="mountain" className="text-ink" />
          <Sketch variant="pipeline" className="text-ink" />
          <Sketch variant="chart" className="text-ink" />
        </div>
      </ColorBlock>

      <div className="shell py-16">
        <Block title="Heatmap (factice)">
          <div className="space-y-10">
            <ActivityHeatmap days={codeDays} unit="commits" palette="code" locale="fr" label="Commits (factice)" />
            <ActivityHeatmap days={runDays} unit="km" palette="run" locale="fr" label="Kilomètres (factice)" />
          </div>
        </Block>
      </div>
    </main>
  );
}
