"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";

export function ThemesUnavailable({ message }: { message: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div role="alert" className="rounded-panel border border-line bg-dusk p-8 text-center">
      <p className="font-display text-xl">The themes didn&apos;t load</p>
      <p className="mt-2 mb-6 text-muted">{message}</p>
      <Button variant="secondary" pending={pending} onClick={() => startTransition(() => router.refresh())}>
        Try again
      </Button>
    </div>
  );
}
