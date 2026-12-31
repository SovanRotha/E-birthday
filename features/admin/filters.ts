type SearchParams = Record<string, string | string[] | undefined>;

export interface FilterOption {
  value: string;
  label: string;
}

/** A drop-down above a list. The first choice is always "everything". */
export interface SelectFilter {
  name: string;
  label: string;
  /** Label of the choice that filters nothing. */
  all: string;
  options: FilterOption[];
}

/** Turns the address into a query for the API. Unknown values are ignored, as addresses can be edited. */
export function listQuery(params: SearchParams, filters: SelectFilter[] = []): string {
  const query = new URLSearchParams();
  const text = (name: string) => (typeof params[name] === "string" ? params[name].trim() : "");

  if (text("search")) query.set("search", text("search").slice(0, 100));
  for (const { name, options } of filters) {
    if (options.some(({ value }) => value === text(name))) query.set(name, text(name));
  }
  const page = Math.trunc(Number(text("page")));
  if (page > 1) query.set("page", String(page));

  return query.toString();
}
