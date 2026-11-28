import React from "react";

export default function CardSkeleton() {
  return (
    <div 
      className="bg-surface rounded-3xl overflow-hidden border border-border-default shadow-card flex flex-col animate-pulse"
      aria-hidden="true"
    >
      <div className="h-48 bg-gray-200 skeleton-shimmer relative" />
      <div className="p-5 flex-1 flex flex-col space-y-4">
        <div className="space-y-2">
          <div className="h-5 bg-gray-200 rounded-lg w-3/4 skeleton-shimmer" />
          <div className="h-3 bg-gray-200 rounded-md w-1/2 skeleton-shimmer" />
        </div>
        
        <div className="flex gap-2 pt-2">
          <div className="h-7 w-20 bg-gray-200 rounded-lg skeleton-shimmer" />
          <div className="h-7 w-20 bg-gray-200 rounded-lg skeleton-shimmer" />
        </div>

        <div className="flex gap-2 pt-2">
          <div className="h-8 w-8 bg-gray-200 rounded-lg skeleton-shimmer" />
          <div className="h-8 w-8 bg-gray-200 rounded-lg skeleton-shimmer" />
          <div className="h-8 w-8 bg-gray-200 rounded-lg skeleton-shimmer" />
        </div>

        <div className="pt-3 mt-auto flex gap-2">
          <div className="h-11 flex-1 bg-gray-200 rounded-xl skeleton-shimmer" />
          <div className="h-11 w-11 bg-gray-200 rounded-xl skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
