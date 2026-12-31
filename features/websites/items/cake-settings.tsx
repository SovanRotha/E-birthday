"use client";

import { ChoiceGroup } from "@/components/ui/choice-group";
import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { CakeArt } from "@/features/birthday/cake/cake-art";
import { defaultText } from "@/features/birthday/defaults";
import { themeVariables } from "@/features/themes/theme-style";
import type { CakeDesign, SectionContent } from "@/types/website";
import { useEditor, useSection } from "../editor-context";
import { editSection } from "../edits";
import { typedOrNull } from "../schemas";
import { PartPane } from "./part-pane";

const designs: ReadonlyArray<{ value: CakeDesign; label: string }> = [
  { value: "tiered", label: "Two tiers" },
  { value: "chocolate", label: "Chocolate" },
  { value: "berry", label: "Berries and cream" },
];

export function CakeSettings() {
  const { edit, configuration } = useEditor();
  const { content } = useSection("cake");
  const save = (change: Partial<SectionContent["cake"]>) =>
    edit(editSection("cake", "content", { ...content, ...change }));

  return (
    <PartPane type="cake">
      <div style={themeVariables(configuration)}>
        <ChoiceGroup
          label="Design"
          value={content.design}
          onChange={(design) => save({ design })}
          options={designs.map((design) => ({
            ...design,
            picture: <CakeArt design={design.value} candles={["lit", "lit", "lit"]} className="w-20" />,
          }))}
        />
      </div>
      <SelectField
        label="Candles"
        value={content.candles}
        onChange={(event) => save({ candles: Number(event.target.value) })}
      >
        {Array.from({ length: 10 }, (_, index) => (
          <option key={index} value={index + 1}>
            {index + 1}
          </option>
        ))}
      </SelectField>
      <TextField
        label="Message after the candles go out"
        value={content.wish_message ?? ""}
        maxLength={200}
        autoComplete="off"
        placeholder={defaultText.wishMessage}
        onChange={(event) => save({ wish_message: typedOrNull(event.target.value) })}
      />
    </PartPane>
  );
}
