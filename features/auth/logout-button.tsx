"use client";

import { LogOut } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api/error";
import { loadPage } from "@/lib/navigation";
import { authService } from "@/services/auth-service";

export function LogoutButton() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function logout() {
    setPending(true);
    setError(null);
    try {
      await authService.logout();
    } catch (cause) {
      // 401 means the session had already ended, which is what was asked for.
      if (!(cause instanceof ApiError && cause.status === 401)) {
        setPending(false);
        setError(cause instanceof ApiError ? cause.message : "Couldn't sign out. Try again.");
        return;
      }
    }
    loadPage("/");
  }

  return (
    <>
      <Button variant="ghost" onClick={logout} pending={pending} aria-label="Sign out">
        {!pending && <LogOut aria-hidden className="size-4" />}
        <span className="hidden sm:inline">Sign out</span>
      </Button>
      {error && (
        <p
          role="alert"
          className="fixed inset-x-4 bottom-4 z-50 rounded-xl border border-danger/50 bg-card p-4 text-sm sm:left-auto sm:max-w-sm"
        >
          {error}
        </p>
      )}
    </>
  );
}
