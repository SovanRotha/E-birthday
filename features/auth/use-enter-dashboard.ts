"use client";

import { useCallback, useState } from "react";
import { loadPage } from "@/lib/navigation";

/** Opens the dashboard after signing in, keeping the form busy until it loads. */
export function useEnterDashboard() {
  const [entering, setEntering] = useState(false);

  const enterDashboard = useCallback(() => {
    setEntering(true);
    loadPage("/dashboard");
  }, []);

  return { entering, enterDashboard };
}
