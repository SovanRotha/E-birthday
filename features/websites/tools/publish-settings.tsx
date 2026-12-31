"use client";

import { ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { buttonStyles } from "@/components/ui/button-styles";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Notice } from "@/components/ui/notice";
import { Switch } from "@/components/ui/switch";
import { TextField } from "@/components/ui/text-field";
import { SharePanel } from "@/features/sharing/share-panel";
import { useApiForm } from "@/hooks/use-api-form";
import { env } from "@/lib/env";
import { pageUrl } from "@/lib/page-url";
import { websiteService } from "@/services/website-service";
import { useEditor } from "../editor-context";
import { editField } from "../edits";
import { PaneGroup } from "../pane";
import { addressSchema } from "../schemas";
import { usePublishing } from "../use-publishing";

/** Whether visitors can open the website, and the link to send them. */
export function PublishSettings() {
  const { website } = useEditor();
  const { pending, setPublished } = usePublishing();
  const published = website.status === "published";

  if (website.status === "archived") {
    return (
      <PaneGroup title="Archived">
        <p className="text-sm text-muted">
          The platform took this website offline, so it can&apos;t be published from here. You can still edit
          it. Contact support if you think this is a mistake.
        </p>
      </PaneGroup>
    );
  }

  return (
    <PaneGroup title={published ? "It's live" : "Publish"}>
      <p className="text-sm text-muted">
        {published
          ? "Anyone with this link can open the surprise. Changes appear as soon as they are saved."
          : "Until you publish, only you can see it. You can take it offline again at any time."}
      </p>
      {published && (
        <div className="space-y-3 rounded-xl border border-gold/50 bg-gold/5 p-4">
          <SharePanel slug={website.slug} name={website.birthday_person_name} />
          <a
            href={pageUrl(website.slug)}
            target="_blank"
            rel="noopener"
            className={buttonStyles("primary", "w-full")}
          >
            Open the website
            <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>
      )}
      <Button
        variant={published ? "secondary" : "primary"}
        pending={pending}
        onClick={() => setPublished(!published)}
      >
        {published ? "Unpublish" : "Publish website"}
      </Button>
    </PaneGroup>
  );
}

export function AddressSettings() {
  const { website, edit } = useEditor();

  return (
    <PaneGroup title="Address">
      <p className="text-sm text-muted">
        The last part of the link. Links shared before a change stop working.
      </p>
      <AddressForm />
      <div>
        <Switch
          label="Let search engines list it"
          checked={website.visibility === "public"}
          onChange={(listed) => edit(editField("visibility", listed ? "public" : "unlisted"))}
        />
        <p className="mt-1 text-sm text-muted">When this is off, people need the link to find it.</p>
      </div>
    </PaneGroup>
  );
}

export function DeleteSettings() {
  const { website } = useEditor();
  const router = useRouter();

  return (
    <PaneGroup title="Delete">
      <p className="text-sm text-muted">Removes the website with its photos, letter and gifts.</p>
      <ConfirmButton
        title={`Delete ${website.birthday_person_name}'s website?`}
        text="Everything in it is deleted and its link stops working. This can't be undone."
        confirm="Delete website"
        onConfirm={async () => {
          await websiteService.remove(website.id);
          router.push(website.owner ? "/admin/websites" : "/dashboard");
          router.refresh();
        }}
        className={buttonStyles(
          "secondary",
          "border-danger/60 text-danger hover:border-danger hover:text-danger",
        )}
      >
        Delete website
      </ConfirmButton>
    </PaneGroup>
  );
}

function AddressForm() {
  const { website, refresh, notify } = useEditor();
  const form = useApiForm({
    schema: addressSchema,
    defaultValues: { slug: website.slug },
    onSubmit: async (input) => {
      const { slug } = await websiteService.update(website.id, input);
      form.reset({ slug });
      await refresh();
      notify("Address saved.");
    },
  });

  return (
    <form onSubmit={form.submit} noValidate className="space-y-5">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      <TextField
        label="Address"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        hint={`${env.siteUrl}/birthday/…`}
        {...form.field("slug")}
      />
      <Button
        type="submit"
        variant="secondary"
        pending={form.isSubmitting}
        disabled={!form.formState.isDirty}
      >
        Save address
      </Button>
    </form>
  );
}
