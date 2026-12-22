type Props = {
  variant?: 'underline' | 'strike';
  className?: string;
};

/**
 * Trait de feutre dessiné à la main. `underline` : double passage en boucle sous un titre.
 * `strike` : rature d'un mot. Toujours décoratif.
 */
export function Scribble({ variant = 'underline', className = '' }: Props) {
  if (variant === 'strike') {
    return (
      <svg
        viewBox="0 0 120 20"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <path
          d="M3 12 C 30 8, 70 9, 117 7 M6 14 C 40 12, 80 13, 114 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 18"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`block h-3.5 w-full max-w-[17rem] ${className}`}
    >
      <path
        d="M4 9 C 60 4, 140 3, 236 6 C 170 9, 90 13, 12 14 C 80 13, 160 11, 226 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
