"use client";

import { LoaderCircle, Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { controlStyles } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import type { SelectFilter } from "./filters";

/** Search and drop-downs in one row. They live in the address, so a filtered list can be shared. */
export function FilterBar({ placeholder, filters = [] }: { placeholder: string; filters?: SelectFilter[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [term, setTerm] = useState(params.get("search") ?? "");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function apply(changes: Record<string, string>) {
    // Read from the address bar: typing and choosing can follow each other faster than a render.
    const next = new URLSearchParams(window.location.search);
    next.delete("page");
    Object.entries(changes).forEach(([name, value]) => (value ? next.set(name, value) : next.delete(name)));
    startTransition(() =>
      router.replace(next.size > 0 ? `${pathname}?${next}` : pathname, { scroll: false }),
    );
  }

  const active = term !== "" || filters.some(({ name }) => params.has(name));

  return (
    <div role="search" className="mb-6 flex flex-wrap items-center gap-3">
      <div className="relative w-full sm:w-64">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
        />
        <input
          type="search"
          value={term}
          maxLength={100}
          aria-label={placeholder}
          placeholder={placeholder}
          onChange={(event) => {
            const value = event.target.value;
            setTerm(value);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => apply({ search: value.trim() }), 300);
          }}
          className={controlStyles(undefined, "h-11 pl-11")}
        />
      </div>
      {filters.map(({ name, label, all, options }) => (
        <Select
          key={name}
          aria-label={label}
          value={params.get(name) ?? ""}
          onChange={(event) => apply({ [name]: event.target.value })}
          className="min-w-36 flex-1 sm:max-w-52"
        >
          <option value="">{all}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      ))}
      {active && (
        <button
          type="button"
          onClick={() => {
            setTerm("");
            window.clearTimeout(timer.current);
            startTransition(() => router.replace(pathname, { scroll: false }));
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm text-muted hover:text-white"
        >
          <X aria-hidden className="size-4" />
          Clear
        </button>
      )}
      {pending && (
        <LoaderCircle role="status" aria-label="Loading" className="size-4 animate-spin text-muted" />
      )}
    </div>
  );
}
