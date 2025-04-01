import { Heart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface Branch {
  _id: string;
  storyId: string;
  author: string;
  content: string;
  image: string;
  votes: string[];
  branches: string[];
  createdAt: string;
}

interface BranchCardProps {
  isLoading?: boolean;
  isSelected?: boolean;
  branch?: Branch;
  userId?: string;
  isAdmin?: boolean;
  onDelete?: (branchId: string) => void;
  onVote?: (branchId: string, type: string) => void;
  onSelect?: (branch: Branch) => void;
  convertTime?: (timestamp: string) => string;
}

export default function BranchCard({ isLoading = false, isSelected = false, branch, userId, isAdmin, onDelete, onVote, onSelect, convertTime }: BranchCardProps) {
  if (!branch) {
    return (
      <div className={`${isSelected ? "" : "ml-10 sm:ml-16"} relative animate-pulse`}>
        {!isSelected && (
          <>
            <div className="absolute h-full border-2 border-dashed border-muted -left-8 top-0"></div>
            <div className="absolute w-8 border-2 border-dashed border-muted -left-8 top-20"></div>
          </>
        )}
        <div className={`flex flex-col sm:flex-row gap-3 p-4 rounded-lg border ${isSelected ? "border-dashed bg-accent/50" : "bg-accent/20"}`}>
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

  const voteCount = branch.votes && Array.isArray(branch.votes) ? branch.votes.length : 0;
  const hasUserVoted = userId && branch.votes && branch.votes.includes(userId);

  return (
    <div className={`${isSelected ? "" : "ml-10 sm:ml-16"} relative`}>
      {!isSelected && (
        <>
          <div className="absolute h-full border-2 border-dashed -left-8 top-0"></div>
          <div className="absolute w-8 border-2 border-dashed -left-8 top-20"></div>
        </>
      )}
      <div className={`flex flex-col sm:flex-row gap-3 p-4 rounded-lg border ${isSelected ? "border-dashed bg-accent/50" : "bg-accent/20 cursor-pointer"}`} onClick={() => !isSelected && onSelect && onSelect(branch)}>
        <Image src={`https://imagedelivery.net/lBBQXgdmiVeRtDFy3JLn-w/${branch.image}/public`} alt={branch.storyId} width={150} height={100} className="rounded-lg border border-dashed w-full sm:w-50 h-auto object-cover" />
        <div className={`flex items-center justify-between ${isSelected ? "flex-1" : ""}`}>
          <div>
            <p className="font-medium mb-2">{branch.content}</p>
            <div className="text-sm text-muted-foreground">
              by {branch.author} • {convertTime ? convertTime(branch.createdAt) : branch.createdAt}
            </div>
          </div>
        </div>

        {userId && onVote && (
          <div className="flex flex-col">
            <>
              {isAdmin && (
                <Button
                  variant="default"
                  size="icon"
                  className="z-0 relative mb-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(branch._id);
                  }}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
              {isLoading ? (
                <Button variant="outline" size="icon" className="z-0 relative animate-pulse" disabled>
                  <div className="h-4 w-4 bg-muted rounded-full"></div>
                  <div className="absolute -top-2 -right-2">
                    <span className="flex h-5 w-5 items-center justify-center bg-primary text-primary-foreground text-xs font-bold rounded-full">{voteCount}</span>
                  </div>
                </Button>
              ) : hasUserVoted ? (
                <Button
                  variant="default"
                  size="icon"
                  className="z-0 relative"
                  onClick={(e) => {
                    e.stopPropagation();
                    onVote(branch._id, "branch");
                  }}>
                  <Heart className="h-4 w-4" />
                  <div className="absolute -top-2 -right-2">
                    <span className="flex h-5 w-5 items-center justify-center bg-primary text-primary-foreground text-xs font-bold rounded-full">{voteCount}</span>
                  </div>
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="icon"
                  className="z-0 relative"
                  onClick={(e) => {
                    e.stopPropagation();
                    onVote(branch._id, "branch");
                  }}>
                  <Heart className="h-4 w-4" />
                  <div className="absolute -top-2 -right-2">
                    <span className="flex h-5 w-5 items-center justify-center bg-accent border border-primary text-primary text-xs font-bold rounded-full">{voteCount}</span>
                  </div>
                </Button>
              )}
            </>
          </div>
        )}
      </div>
    </div>
  );
}
