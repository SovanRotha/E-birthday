import { Skeleton } from "@/components/ui/skeleton";

export function ListSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <Skeleton className="mb-6 h-11 w-72 max-w-full" />
      <div className="space-y-3">
        {[0, 1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className="h-20" />
        ))}
      </div>
    </div>
  );
}
