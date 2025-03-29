export default function BranchSkeleton({ isSelected = false }: { isSelected?: boolean }) {
  return (
    <div className={`${isSelected ? '' : 'ml-10 sm:ml-16'} relative animate-pulse`}>
      {!isSelected && (
        <>
          <div className="absolute h-full border-2 border-dashed border-muted -left-8 top-0"></div>
          <div className="absolute w-8 border-2 border-dashed border-muted -left-8 top-20"></div>
        </>
      )}
      <div className={`flex flex-col sm:flex-row gap-3 p-4 rounded-lg border ${isSelected ? 'border-dashed bg-accent/50' : 'bg-accent/20'}`}>
        <div className="rounded-lg border w-full h-[120px] sm:h-[100px] sm:w-20 bg-muted"></div>
        <div className="flex-1">
          <div className="h-4 bg-muted rounded w-3/4 mb-4"></div>
          <div className="h-3 bg-muted rounded w-1/2 mb-2"></div>
          <div className="h-3 bg-muted rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );
}