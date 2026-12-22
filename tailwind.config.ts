import type { Config } from 'tailwindcss';

/**
 * Les couleurs qui changent avec le thème sont des variables CSS (canaux RGB),
 * déclarées dans app/globals.css : `bg-bg`, `text-fg`, `text-fg/60`… suivent
 * automatiquement le thème sombre ou clair. Les couleurs fixes (bloc jaune,
 * encre sur jaune) ne bougent pas.
 */
const themed = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: themed('bg'),
        fg: themed('fg'),
        fg2: themed('fg2'),
        dim: themed('dim'),
        marker: themed('marker'),
        ink: '#1B1B1B',
        paper: '#EEEEE7',
        yellow: '#F8D94A',
        blue: '#0C50FF',
      },
      fontFamily: {
        serif: ['var(--font-newsreader)', 'Georgia', 'serif'],
        mono: ['var(--font-dm-mono)', 'ui-monospace', 'monospace'],
        marker: ['var(--font-marker)', 'cursive'],
      },
      fontSize: {
        // Libellés mono : toujours en capitales, très espacés.
        label: ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.15em' }],
        'label-sm': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.15em' }],
        tagline: ['clamp(1.6rem, 1rem + 1.2vw, 2.1rem)', { lineHeight: '1.3', letterSpacing: '-0.005em' }],
        title: ['clamp(2.5rem, 1.5rem + 4vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        body: ['1.125rem', { lineHeight: '1.6' }],
        numeral: ['4rem', { lineHeight: '0.8' }],
      },
      maxWidth: {
        prose: '62ch',
        shell: '72rem',
      },
      keyframes: {
        blink: { '50%': { opacity: '0' } },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
