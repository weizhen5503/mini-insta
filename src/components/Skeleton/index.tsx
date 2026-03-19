import React from "react";
import { cn } from "@app/lib/utils";
import type { SkeletonProps } from "./props";

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn("animate-pulse bg-zinc-200 rounded", className)} />;
}

export function PostSkeleton() {
  return (
    <div className="bg-white border border-zinc-200 rounded-sm mb-4 overflow-hidden">
      <div className="flex items-center gap-3 p-3">
        <Skeleton className="w-8 h-8 rounded-full" />
        <Skeleton className="w-24 h-4" />
      </div>
      <Skeleton className="aspect-square w-full" />
      <div className="p-3 space-y-2">
        <div className="flex gap-4">
          <Skeleton className="w-6 h-6" />
          <Skeleton className="w-6 h-6" />
          <Skeleton className="w-6 h-6" />
        </div>
        <Skeleton className="w-3/4 h-4" />
        <Skeleton className="w-1/2 h-3" />
      </div>
    </div>
  );
}

