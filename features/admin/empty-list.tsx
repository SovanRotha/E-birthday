/** Tells "nothing here yet" apart from "nothing matches the filters". */
export function EmptyList({ filtered, title, text }: { filtered: boolean; title: string; text: string }) {
  return (
    <div className="rounded-panel border border-dashed border-outline px-6 py-14 text-center">
      <p className="font-display text-xl">{filtered ? "Nothing matches" : title}</p>
      <p className="mx-auto mt-2 max-w-[48ch] text-muted">
        {filtered ? "Try another word, or clear the filters." : text}
      </p>
    </div>
  );
}
