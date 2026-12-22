import Link from 'next/link';
import { Sketch } from '@/components/Sketch';
import { t } from '@/content/i18n';
import { locales } from '@/content/types';

/**
 * 404 exportée en `404.html` : une seule page pour les deux langues, faute de
 * connaître celle du visiteur. Un sentier qui s'interrompt, et le chemin du retour.
 */
export default function NotFound() {
  return (
    <main id="content" className="flex min-h-screen flex-col items-center justify-center gap-10 px-5 py-16 text-center">
      <Sketch variant="mountain" className="max-w-[20rem] text-fg/70" />
      {locales.map((locale) => {
        const copy = t(locale).notFound;
        return (
          <div key={locale} lang={locale}>
            <p className="font-serif text-tagline italic">{copy.title}</p>
            <p className="mt-2 text-fg2">{copy.body}</p>
            <Link href={`/${locale}/`} className="mono-link mt-4 inline-flex min-h-11 items-center">
              ← {copy.back}
            </Link>
          </div>
        );
      })}
    </main>
  );
}
