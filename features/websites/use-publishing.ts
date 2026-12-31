import { useState } from "react";
import { websiteService } from "@/services/website-service";
import { useEditor } from "./editor-context";

/** Puts the website online or takes it offline, after saving what is still on its way. */
export function usePublishing() {
  const { website, change, flush } = useEditor();
  const [pending, setPending] = useState(false);

  async function setPublished(published: boolean): Promise<boolean> {
    setPending(true);
    // A failed save shows its own message; visitors should not get half of the changes.
    const done =
      (await flush()) &&
      (await change(
        () => (published ? websiteService.publish(website.id) : websiteService.unpublish(website.id)),
        published ? "Published. The link works now." : "Unpublished. The link no longer works.",
      ));
    setPending(false);
    return done;
  }

  return { pending, setPublished };
}
