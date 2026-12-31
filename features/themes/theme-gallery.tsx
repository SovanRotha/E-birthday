import type { Theme } from "@/types/theme";
import { ThemeCard } from "./theme-card";

export function ThemeGallery({ themes, name }: { themes: Theme[]; name: string }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {themes.map((theme) => (
        <li key={theme.id}>
          <ThemeCard theme={theme} name={name} />
          <h3 className="mt-4 text-xl">{theme.name}</h3>
          {theme.description && <p className="mt-1 text-sm text-muted">{theme.description}</p>}
        </li>
      ))}
    </ul>
  );
}
