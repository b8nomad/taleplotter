import { cn } from "@/lib/utils";

export function StoryCardSkeleton() {
  return (
    <div className="bg-card rounded-lg shadow-md overflow-hidden flex flex-col w-full h-full">
      <div className="flex h-32">
        <div className="w-1/3">
          <div className="h-full w-full animate-pulse bg-muted" />
        </div>
        <div className="w-2/3 p-3 flex flex-col justify-center">
          <div className="h-4 w-16 mb-1 animate-pulse bg-muted rounded" />
          <div className="h-4 w-3/4 mb-2 animate-pulse bg-muted rounded" />
          <div className="h-3 w-24 animate-pulse bg-muted rounded" />
        </div>
      </div>

      <div className="p-3 flex-1">
        <div className="h-4 w-full mb-2 animate-pulse bg-muted rounded" />
        <div className="h-4 w-5/6 animate-pulse bg-muted rounded" />
      </div>

      <div className="p-3 border-t border-border flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-4 w-16 animate-pulse bg-muted rounded" />
          <div className="h-4 w-16 animate-pulse bg-muted rounded" />
        </div>
        <div className="h-8 w-16 animate-pulse bg-muted rounded" />
      </div>
    </div>
  );
}
