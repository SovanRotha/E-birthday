import { RemoteImage } from "@/components/ui/remote-image";

/** A round photo, or the first letter of the name. */
export function Avatar({ name, image }: { name: string; image?: string | null }) {
  return (
    <div
      aria-hidden
      className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-card font-display text-lg text-blush"
    >
      {image ? (
        <RemoteImage src={image} alt="" fill sizes="2.75rem" className="object-cover" />
      ) : (
        Array.from(name)[0]?.toUpperCase()
      )}
    </div>
  );
}
