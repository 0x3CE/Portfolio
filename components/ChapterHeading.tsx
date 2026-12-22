import { Scribble } from '@/components/Scribble';

type Props = {
  number: number;
  title: string;
  /** Sur un bloc jaune, les couleurs restent fixes (encre, feutre vif). */
  onYellow?: boolean;
  id?: string;
};

/** Gros chiffre pâle, titre en capitales, trait de feutre dessous. */
export function ChapterHeading({ number, title, onYellow = false, id }: Props) {
  return (
    <div>
      <h2 id={id} className="flex items-baseline gap-3">
        <span
          aria-hidden="true"
          className={`font-serif text-numeral font-normal ${onYellow ? 'text-ink/30' : 'text-fg/25'}`}
        >
          {number}
        </span>
        <span className="font-serif text-[1.15rem] font-semibold uppercase tracking-[0.03em]">{title}</span>
      </h2>
      <Scribble className={`mt-2 ${onYellow ? 'text-[#F2564B]' : 'text-marker'}`} />
    </div>
  );
}
