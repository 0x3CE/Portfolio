import { Emblem } from '@/components/Emblem';
import { formatDate, t } from '@/content/i18n';
import type { Locale } from '@/content/types';

/**
 * Rangée de petites marques réparties sur la largeur, puis le copyright au curseur
 * clignotant. Sur mobile, seuls la date de mise à jour et le copyright restent.
 */
export function SiteFooter({ locale, lastUpdated }: { locale: Locale; lastUpdated: string }) {
  const copy = t(locale).footer;
  const year = lastUpdated.slice(0, 4);

  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 pb-5 pt-10 text-fg2 sm:px-5">
      <span className="hidden sm:block">
        <Emblem id="footer" size={28} bare />
      </span>
      <p className="label text-label-sm text-dim">
        {copy.lastUpdated} {formatDate(locale, lastUpdated)}
      </p>
      <p className="label hidden text-label-sm text-dim md:block">{copy.builtWith}</p>
      <p className="label whitespace-nowrap text-label-sm">
        <span aria-hidden="true">▌</span>© {year}
        <span aria-hidden="true" className="motion-safe:animate-blink">
          ▐
        </span>
      </p>
    </footer>
  );
}
