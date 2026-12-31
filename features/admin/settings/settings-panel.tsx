import type { FormEventHandler, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Panel } from "@/components/ui/panel";
import { PanelHeading } from "@/components/ui/panel-heading";

interface SettingsPanelProps {
  title: string;
  text: string;
  /** Shown above the form, saved on its own. */
  pictures?: ReactNode;
  form: {
    submit: FormEventHandler<HTMLFormElement>;
    formError?: string;
    isSubmitting: boolean;
    formState: { isDirty: boolean };
  };
  children: ReactNode;
}

export function SettingsPanel({ title, text, pictures, form, children }: SettingsPanelProps) {
  // Read here, during render: react-hook-form only tracks what a render asks for.
  const { isDirty } = form.formState;

  return (
    <Panel>
      <PanelHeading title={title} text={text} />
      {pictures && <div className="mb-7 grid gap-4 xl:grid-cols-2">{pictures}</div>}
      <form onSubmit={form.submit} noValidate className="space-y-6">
        {form.formError && <Notice tone="error">{form.formError}</Notice>}
        {children}
        <Button type="submit" aria-label={`Save: ${title}`} pending={form.isSubmitting} disabled={!isDirty}>
          Save
        </Button>
      </form>
    </Panel>
  );
}
