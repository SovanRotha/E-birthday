"use client";

import { Ornament } from "@/components/effects/decorations";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { ContrastWarnings } from "@/features/themes/contrast-warnings";
import { backgrounds, decorations } from "@/features/themes/theme-options";
import { backgroundStyle } from "@/features/themes/theme-style";
import type { ThemeConfiguration } from "@/types/theme";
import { ColorSetting } from "../color-setting";
import { useEditor } from "../editor-context";
import { useEditorView } from "../editor-view";
import { Pane, PaneGroup } from "../pane";
import { WebsitePhoto } from "../website-photo";

/** What is behind everything: color, cover photo and decorations. */
export function BackgroundsTool() {
  const { theme, website, configuration, editConfiguration } = useEditor();
  const { openSide } = useEditorView();
  const { background, palette, decoration } = configuration;
  const changed = website.design.background !== undefined || website.design.palette?.background !== undefined;

  function setBackground(change: Partial<ThemeConfiguration["background"]>) {
    const next = { ...background, ...change };
    editConfiguration({
      background: next,
      // Tints that let text stand out from photos follow the page.
      ...(change.from && { palette: { ...palette, background: change.from } }),
    });
  }

  return (
    <Pane title="Backgrounds" text="What is behind your words, from top to bottom.">
      <ChoiceGroup
        label="Color"
        value={background.type}
        onChange={(type) => setBackground({ type })}
        options={backgrounds.map(({ value, label }) => ({
          value,
          label,
          picture: (
            <span
              className="h-10 w-full rounded-lg border border-line"
              style={backgroundStyle({ ...configuration, background: { ...background, type: value } })}
            />
          ),
        }))}
      />
      <ColorSetting
        id="background.from"
        label={background.type === "solid" ? "Page color" : "From"}
        value={background.from}
        onChange={(from) => setBackground({ from })}
      />
      {background.type !== "solid" && (
        <ColorSetting
          id="background.to"
          label="To"
          value={background.to}
          onChange={(to) => setBackground({ to })}
        />
      )}
      <ContrastWarnings
        configuration={configuration}
        advice={
          <button
            type="button"
            onClick={() => openSide("style")}
            className="min-h-11 text-left font-medium underline underline-offset-4"
          >
            Change the text colors
          </button>
        }
      />
      {changed && (
        <button
          type="button"
          onClick={() =>
            editConfiguration({
              background: theme.configuration.background,
              palette: { ...palette, background: theme.configuration.palette.background },
            })
          }
          className="min-h-11 text-sm text-blush underline-offset-4 hover:underline"
        >
          Use the theme&apos;s background
        </button>
      )}
      <PaneGroup title="Photo">
        <WebsitePhoto slot="cover" />
      </PaneGroup>
      <PaneGroup title="Decorations">
        <div style={{ color: palette.primary }}>
          <ChoiceGroup
            label="Floating around the greeting"
            className="text-white"
            value={decoration}
            onChange={(value) => editConfiguration({ decoration: value })}
            options={decorations.map(({ value, label }) => ({
              value,
              label,
              picture: <Ornament kind={value} className="size-6" />,
            }))}
          />
        </div>
      </PaneGroup>
    </Pane>
  );
}
