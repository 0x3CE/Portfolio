import Link from 'next/link';
import { t } from '@/content/i18n';
import type { Locale } from '@/content/types';

/** Bascule FR / EN dans la barre du haut. Conserve la page courante. */
export function LocaleSwitch({ locale, path = '' }: { locale: Locale; path?: string }) {
  const other: Locale = locale === 'en' ? 'fr' : 'en';
  const copy = t(locale).locale;

  return (
    <Link
      href={`/${other}/${path}`}
      hrefLang={other}
      lang={other}
      aria-label={copy.switchTo}
      className="mono-link flex min-h-11 items-center"
    >
      {copy.code}
    </Link>
  );
}
