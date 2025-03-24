export default function BranchSkeleton() {
  return (
    <div className="ml-16 relative animate-pulse">
      <div className="absolute h-full border-2 border-dashed border-muted -left-8 top-0"></div>
      <div className="absolute w-8 border-2 border-dashed border-muted -left-8 top-20"></div>
      <div className="flex gap-3 bg-accent/20 p-4 rounded-lg border">
        <div className="w-[100px] h-[100px] bg-muted rounded-lg"></div>
        <div className="flex-1">
          <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-muted rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );
}
