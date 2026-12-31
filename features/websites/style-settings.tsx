"use client";

import { ChoiceGroup } from "@/components/ui/choice-group";
import { SelectField } from "@/components/ui/select-field";
import { ContrastWarnings } from "@/features/themes/contrast-warnings";
import { animations, buttonFills, buttonShapes, colors, layouts } from "@/features/themes/theme-options";
import { themeFontNames } from "@/lib/theme-fonts";
import type { ThemeAnimation, ThemeConfiguration, ThemeLayout } from "@/types/theme";
import { ColorSetting } from "./color-setting";
import { useEditor } from "./editor-context";
import { Pane, PaneGroup } from "./pane";

const fonts: ReadonlyArray<{ name: keyof ThemeConfiguration["typography"]; label: string }> = [
  { name: "heading", label: "Headings" },
  { name: "body", label: "Text" },
  { name: "script", label: "Handwriting" },
];

/** Colors, lettering, movement and shape of the whole page. */
export function StyleSettings() {
  const { theme, configuration, website, editConfiguration } = useEditor();
  const { palette, typography, button, animation, layout } = configuration;
  const { design } = website;

  /** Offers the way back only for parts that were changed. */
  const reset = (label: string, ...changed: Array<keyof ThemeConfiguration>) =>
    changed.some((part) => design[part] !== undefined) && (
      <button
        type="button"
        aria-label={`Use the theme's ${label}`}
        onClick={() =>
          editConfiguration(Object.fromEntries(changed.map((part) => [part, theme.configuration[part]])))
        }
        className="min-h-11 text-sm text-blush underline-offset-4 hover:underline"
      >
        Use the theme&apos;s
      </button>
    );

  return (
    <Pane title="Style" text={`Your changes to ${theme.name}, for the whole page.`}>
      <PaneGroup title="Colors" action={reset("colors", "palette")}>
        <ContrastWarnings configuration={configuration} />
        {/* The page color is set under Backgrounds, together with its gradient. */}
        {colors
          .filter(({ name }) => name !== "background")
          .map(({ name, label }) => (
            <ColorSetting
              key={name}
              id={`palette.${name}`}
              label={label}
              value={palette[name]}
              onChange={(color) => editConfiguration({ palette: { ...palette, [name]: color } })}
            />
          ))}
      </PaneGroup>

      <PaneGroup title="Fonts" action={reset("fonts", "typography")}>
        {fonts.map(({ name, label }) => (
          <SelectField
            key={name}
            label={label}
            value={typography[name]}
            onChange={(event) =>
              editConfiguration({ typography: { ...typography, [name]: event.target.value } })
            }
          >
            {themeFontNames.map((font) => (
              <option key={font}>{font}</option>
            ))}
          </SelectField>
        ))}
      </PaneGroup>

      <PaneGroup title="Animation" action={reset("animation", "animation")}>
        <SelectField
          label="How decorations move"
          hint="Visitors who prefer less motion see them standing still."
          value={animation}
          onChange={(event) => editConfiguration({ animation: event.target.value as ThemeAnimation })}
        >
          {animations.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
      </PaneGroup>

      <PaneGroup title="Layout" action={reset("layout", "layout", "button")}>
        <SelectField
          label="Opening and main photo"
          value={layout}
          onChange={(event) => editConfiguration({ layout: event.target.value as ThemeLayout })}
        >
          {layouts.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
        <ChoiceGroup
          label="Corners"
          value={button.shape}
          onChange={(shape) => editConfiguration({ button: { ...button, shape } })}
          options={buttonShapes}
        />
        <ChoiceGroup
          label="Buttons"
          value={button.fill}
          onChange={(fill) => editConfiguration({ button: { ...button, fill } })}
          options={buttonFills}
        />
      </PaneGroup>
    </Pane>
  );
}
