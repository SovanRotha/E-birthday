import type { ReactNode } from "react";
import { Logo } from "@/components/ui/logo";

interface StatusPageProps {
  title: string;
  text: string;
  action?: ReactNode;
  logo?: ReactNode;
}

/** Full-page message for errors and missing pages. */
export function StatusPage({ title, text, action, logo = <Logo /> }: StatusPageProps) {
  return (
    <div className="flex min-h-dvh flex-col px-5 py-5 sm:px-8">
      {logo}
      <main className="m-auto max-w-md py-16 text-center">
        <h1 className="text-4xl leading-tight">{title}</h1>
        <p className="mt-4 mb-8 text-muted">{text}</p>
        {action}
      </main>
    </div>
  );
}
