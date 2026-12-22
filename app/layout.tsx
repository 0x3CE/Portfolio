import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

/*
 * Polices auto-hébergées (paquets @fontsource) : le build n'appelle aucun service
 * externe, et next/font garde le préchargement et la police de repli ajustée.
 */
const newsreader = localFont({
  src: [
    {
      path: '../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2',
      style: 'normal',
      weight: '200 800',
    },
    {
      path: '../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-italic.woff2',
      style: 'italic',
      weight: '200 800',
    },
  ],
  display: 'swap',
  variable: '--font-newsreader',
  fallback: ['Georgia', 'serif'],
});

const dmMono = localFont({
  src: '../node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-dm-mono',
  fallback: ['ui-monospace', 'monospace'],
});

const marker = localFont({
  src: '../node_modules/@fontsource/permanent-marker/files/permanent-marker-latin-400-normal.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-marker',
  // Utilisée pour 1 à 3 mots par page : inutile de la précharger.
  preload: false,
});

export const metadata: Metadata = {
  title: 'Aj — Data Engineer',
  description: 'Data pipelines that go the distance. Projects built in public, and an ultra-trail season.',
  // Discrétion : le site ne doit pas apparaître dans les moteurs de recherche.
  // Il reste accessible par lien direct. Hérité par toutes les pages.
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#1B1B1B' },
    { media: '(prefers-color-scheme: light)', color: '#EEEEE7' },
  ],
};

/**
 * Applique le thème mémorisé avant le premier rendu : pas de flash.
 * Le stockage peut être indisponible (navigation privée stricte) : on ignore l'erreur.
 */
const themeScript = `(function(){var d=document.documentElement;var l=location.pathname.split('/')[1];if(l==='fr'||l==='en'){d.lang=l;}try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){d.dataset.theme=t;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${dmMono.variable} ${marker.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
