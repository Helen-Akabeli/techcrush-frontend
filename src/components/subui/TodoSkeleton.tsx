"use client";

import { Skeleton } from "@/components/ui/skeleton";

const TodoSkeleton = () => (
  <div className="space-y-3">
    {Array.from({ length: 4 }).map((_, i) => (
      <div
        key={i}
        className="flex items-center gap-3 rounded-xl bg-card p-4 shadow-sm"
      >
        <Skeleton className="h-5 w-5 shrink-0 rounded-full" />
        <Skeleton className="h-4 flex-1 rounded-md" />
        <Skeleton className="h-8 w-8 rounded-lg" />
      </div>
    ))}
  </div>
);

export default TodoSkeleton;
