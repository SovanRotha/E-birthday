"use client";

import { useEffect } from "react";
import { StatusPage } from "@/components/layout/status-page";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <StatusPage
      title="This page didn't load"
      text="The server may be busy or offline. Nothing you saved is lost."
      action={<Button onClick={retry}>Try again</Button>}
    />
  );
}
