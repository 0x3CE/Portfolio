import { SiteFooter } from '@/components/SiteFooter';
import { TopBar } from '@/components/TopBar';
import type { Locale } from '@/content/types';
import { lastUpdated } from '@/lib/data';

type Props = {
  locale: Locale;
  /** Chemin sous `/{locale}/`, pour garder la page en changeant de langue. */
  path: string;
  children: React.ReactNode;
};

/** Barre du haut, contenu, footer : le cadre commun des pages intérieures. */
export function PageShell({ locale, path, children }: Props) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar locale={locale} path={path} />
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={locale} lastUpdated={lastUpdated()} />
    </div>
  );
}
