"use client";

import { SelectField } from "@/components/ui/select-field";
import { TextField } from "@/components/ui/text-field";
import { useHydrated } from "@/hooks/use-hydrated";
import { useEditor } from "../editor-context";
import { editField, fieldKey } from "../edits";
import { NameField } from "../name-field";
import { PaneGroup } from "../pane";
import { ageToNumber, fieldSchemas } from "../schemas";
import { useSavedText } from "../use-saved-text";

/** Who is celebrated, and when. */
export function DetailsSettings() {
  const { website, edit } = useEditor();
  const birthday = useSavedText({
    key: fieldKey("birthday_date"),
    value: website.birthday_date,
    schema: fieldSchemas.birthday,
    save: (date) => edit(editField("birthday_date", date)),
  });
  const age = useSavedText({
    key: fieldKey("age"),
    value: website.age === null ? "" : String(website.age),
    schema: fieldSchemas.age,
    save: (text) => edit(editField("age", ageToNumber(text))),
  });

  // The browser and the server may know different zones, so the full list is added in the browser.
  const hydrated = useHydrated();
  const zones = hydrated
    ? [...new Set([website.timezone, "UTC", ...Intl.supportedValuesOf("timeZone")])]
    : [website.timezone];

  return (
    <PaneGroup title="Details">
      <NameField />
      <TextField
        label="Birthday"
        type="date"
        hint="Visitors see the day and month, never the year."
        {...birthday.field}
      />
      <TextField
        label="Age they're turning (optional)"
        inputMode="numeric"
        autoComplete="off"
        hint="Leave it empty to keep it off the page."
        {...age.field}
      />
      <SelectField
        label="Timezone"
        hint="Decides when the birthday begins."
        value={website.timezone}
        onChange={(event) => edit(editField("timezone", event.target.value))}
      >
        {zones.map((zone) => (
          <option key={zone} value={zone}>
            {zone.replaceAll("_", " ")}
          </option>
        ))}
      </SelectField>
    </PaneGroup>
  );
}
