export function TrendingBranchSkeleton() {
  return (
    <div className="bg-card rounded-lg shadow-md overflow-hidden flex flex-col w-full">
      <div className="p-3 sm:p-4 border-b border-border">
        <div className="h-6 w-3/4 animate-pulse bg-muted rounded" />
      </div>

      <div className="p-3 sm:p-4 flex-1">
        <div className="h-4 w-full mb-2 animate-pulse bg-muted rounded" />
        <div className="h-4 w-5/6 animate-pulse bg-muted rounded" />
      </div>

      <div className="p-3 sm:p-4 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex justify-between items-center gap-2 sm:gap-3">
          <div className="flex items-center space-x-2">
            <div className="h-4 w-16 animate-pulse bg-muted rounded" />
            <div className="h-4 w-16 animate-pulse bg-muted rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-24 animate-pulse bg-muted rounded" />
            <div className="h-4 w-24 animate-pulse bg-muted rounded hidden sm:block" />
          </div>
        </div>
        <div className="h-8 w-20 animate-pulse bg-muted rounded sm:ml-auto" />
      </div>
    </div>
  );
}
