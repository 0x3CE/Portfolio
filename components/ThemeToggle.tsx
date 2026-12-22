'use client';

type Props = { label: string; toggleLabel: string };

type Theme = 'dark' | 'light';

/** Thème affiché : celui choisi, sinon celui du système. */
function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === 'light' || chosen === 'dark') return chosen;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

/** « ■ THÈME » : bascule sombre / clair et mémorise le choix. */
export function ThemeToggle({ label, toggleLabel }: Props) {
  const toggle = () => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Stockage indisponible : le thème vaut pour cette page seulement.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={toggleLabel}
      className="mono-link flex min-h-11 items-center gap-2.5 bg-transparent"
    >
      <span aria-hidden="true" className="inline-block h-[9px] w-[9px] bg-current" />
      {label}
    </button>
  );
}
