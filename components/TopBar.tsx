import Link from 'next/link';
import { Emblem } from '@/components/Emblem';
import { LocaleSwitch } from '@/components/LocaleSwitch';
import { ThemeToggle } from '@/components/ThemeToggle';
import { t } from '@/content/i18n';
import type { Locale } from '@/content/types';

type Props = {
  locale: Locale;
  /** Chemin de la page courante sous `/{locale}/`, pour la bascule de langue. */
  path?: string;
  /** Sur l'accueil, l'emblème est déjà au centre de la page : pas de lien retour. */
  home?: boolean;
};

/** Thème à gauche, retour à l'accueil au centre, langue à droite. */
export function TopBar({ locale, path = '', home = false }: Props) {
  const copy = t(locale);

  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center px-4 pt-3 sm:px-5">
      <div className="justify-self-start">
        <ThemeToggle label={copy.theme.label} toggleLabel={copy.theme.toggle} />
      </div>
      <div className="justify-self-center">
        {home ? null : (
          <Link
            href={`/${locale}/`}
            aria-label={copy.nav.home}
            className="flex min-h-11 min-w-11 items-center justify-center text-fg2 hover:text-fg"
          >
            <Emblem id="topbar" size={34} bare />
          </Link>
        )}
      </div>
      <div className="justify-self-end">
        <LocaleSwitch locale={locale} path={path} />
      </div>
    </header>
  );
}
