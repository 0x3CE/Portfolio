import Link from 'next/link';
import { defaultLocale } from '@/content/i18n';

/**
 * `output: 'export'` ne gère pas les redirects serveur : on redirige côté document.
 * React 19 remonte `<meta>` dans le `<head>`.
 */
export default function RootPage() {
  const target = `/${defaultLocale}/`;
  return (
    <main className="flex min-h-screen items-center justify-center">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <Link className="mono-link" href={target}>
        Continue to the site →
      </Link>
    </main>
  );
}
