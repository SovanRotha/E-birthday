import type { ReactNode } from "react";
import { Panel } from "@/components/ui/panel";

interface AuthPanelProps {
  title: string;
  intro: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthPanel({ title, intro, children, footer }: AuthPanelProps) {
  return (
    <div className="w-full max-w-md">
      <Panel>
        <h1 className="text-3xl leading-tight">{title}</h1>
        <p className="mt-2 mb-7 text-muted">{intro}</p>
        {children}
      </Panel>
      {footer && <p className="mt-6 text-center text-sm text-muted">{footer}</p>}
    </div>
  );
}
