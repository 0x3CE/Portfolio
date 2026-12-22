type Props = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

/**
 * Section pleine largeur sur fond jaune, texte encre, quel que soit le thème.
 * Les chapitres importants d'une page « notes » s'ouvrent dessus.
 */
export function ColorBlock({ id, children, className = '' }: Props) {
  return (
    <section id={id} className={`scroll-mt-6 bg-yellow py-16 text-ink sm:py-24 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}
