"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useToasts } from "@/components/ui/toast";
import { refreshCached } from "./refresh-actions";

interface Options {
  /** What to say once it worked. */
  done: string;
  /** Data that visitors get from a cache, which is then stale. */
  cached?: "themes" | "platform";
}

/** Runs a change, says how it went and loads the page's data again. */
export function useAdminAction() {
  const router = useRouter();
  const { notify, reportProblem } = useToasts();
  const [pending, setPending] = useState(false);

  const run = useCallback(
    async (action: () => Promise<unknown>, { done, cached }: Options): Promise<boolean> => {
      setPending(true);
      try {
        await action();
        if (cached) await refreshCached(cached);
        else router.refresh();
        notify(done);
        return true;
      } catch (error) {
        reportProblem(error);
        return false;
      } finally {
        setPending(false);
      }
    },
    [notify, reportProblem, router],
  );

  return { pending, run };
}
