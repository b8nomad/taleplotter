"use client";
import React, { useState, useEffect, ReactEventHandler } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { Share2, Heart, BookText, Users, Eye, Download, ChevronRight, PenTool, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useUser } from "@clerk/clerk-react";
import BranchSkeleton from "@/components/BranchSkeleton";

interface Story {
  _id: string;
  title: string;
  author: string;
  genre: string;
  description: string;
  image: string;
  numVotes: number;
  numBranches: number;
  contributors: number;
  views: number;
  votes: string[];
  rootBranch: Branch;
  createdAt: string;
}

interface Branch {
  _id: string;
  storyId: string;
  author: string;
  content: string;
  image: string;
  votes: [string];
  branches: [string];
  createdAt: string;
}

export default function StoryPage() {
  const { id } = useParams();
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [isTreeView, setIsTreeView] = useState(false);
  const [selectedBranches, setSelectedBranches] = useState<Branch[]>([]);
  const [activeBranch, setActiveBranch] = useState<Branch>();
  const [branches, setBranches] = useState<Branch[]>([]);
  const [writeInput, setWriteInput] = useState("");
  const [wordCount, setWordCount] = useState(0);

  const { isLoaded, user } = useUser();

  const userId = user ? user.id : null;

  const updateWordCount = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setWordCount(e.target.value.split(" ").length);
  };

  function convertTime(timestamp: string): string {
    const now = new Date();
    const date = new Date(timestamp);
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    const weeks = Math.floor(days / 7);
    if (weeks < 4) return `${weeks}w ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months}mo ago`;
    const years = Math.floor(days / 365);
    return `${years}y ago`;
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy:", err);
      alert("Failed to copy link to clipboard!");
    }
  }

  useEffect(() => {
    setLoading(true);
    const fetchStory = async () => {
      try {
        const res = await axios.get(`/api/story/${id}`);
        if (res.data && res.data.data) {
          setStory(res.data.data);
          if (res.data.data.rootBranch) {
            const activeUpdate = (branch: Branch) => {
              setActiveBranch(branch);
            };
            const selectedUpdate = (branch: Branch) => {
              setSelectedBranches([branch]);
            };
            activeUpdate(res.data.data.rootBranch);
            selectedUpdate(res.data.data.rootBranch);
            axios.get(`/api/branch?id=${res.data.data.rootBranch._id}`).then((res) => {
              setBranches(res.data.data);
            });
          }
        }
      } catch (error) {
        console.error("Error fetching story:", error);
      }
    };

    if (id) {
      fetchStory().then(() => setLoading(false));
    }
  }, [id]);

  async function handleBranchSelect(branch: Branch) {
    const branchIndex = selectedBranches.findIndex((b) => b._id === branch._id);
    if (branchIndex !== -1) {
      setSelectedBranches(selectedBranches.slice(0, branchIndex + 1));
      return;
    }
    setLoading(true);
    setActiveBranch(branch);
    setSelectedBranches([...selectedBranches, branch]);

    try {
      const res = await axios.get(`/api/branch?id=${branch._id}`);
      setBranches(res.data.data);
    } catch (error) {
      console.error("Error fetching branches:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleVote(contentId: string, type: string) {
    if (!userId) {
      alert("Please sign in to vote!");
      return;
    }
  
    setLoading(true);
  
    try {
      if (type === "story") {
        await axios.put("/api/story/vote", {
          contentId,
          userId,
        });
        const res = await axios.get(`/api/story/${id}`);
        if (res.data && res.data.data) {
          setStory(res.data.data);
        }
      } else if (type === "branch") {
        await axios.post("/api/branch/vote", {
          branchId: contentId,
          userId,
        });
  
        const res = await axios.get(`/api/branch?id=${activeBranch?._id}`);
        if (res.data && res.data.data) {
          setBranches(res.data.data);
        }
      }
    } catch (error) {
      console.error("Error voting:", error);
      alert("Failed to vote. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleWriteBranch(parentId: string) {
    if (!writeInput.trim()) {
      alert("Please write something first!");
      return;
    }

    setLoading(true);
    try {
      await axios.post("/api/branch", {
        storyId: id,
        genre: story?.genre,
        title: story?.title,
        parentId,
        userId,
        content: writeInput,
      });

      setWriteInput("");

      const branchResponse = await axios.get(`/api/branch?id=${parentId}`);
      if (branchResponse.data && branchResponse.data.data) {
        setBranches(branchResponse.data.data);
      }

      const storyResponse = await axios.get(`/api/story/${id}`);
      if (storyResponse.data && storyResponse.data.data) {
        const updatedStory = storyResponse.data.data;
        setStory({
          ...updatedStory,
          rootBranch: updatedStory.rootBranch,
        });
      }
    } catch (err) {
      console.error("Error writing branch:", err);
      alert("Failed to create branch. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!isLoaded) return <LoadingSpinner />;

  return (
    <>
      {story && (
        <div className="flex flex-col items-center justify-center sm:p-8">
          <div className="w-full sm:w-[80%] lg:w-[70%] mb-8 bg-card rounded-lg shadow-lg p-4 sm:p-8 relative overflow-hidden border">
            <div className="flex flex-col sm:flex-row items-start justify-between mb-6 gap-4">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'url("/images/landscape-background.jpg")',
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              />
              <div className="flex flex-col sm:flex-row items-start gap-4 w-full sm:w-auto">
                <img src={`https://imagedelivery.net/lBBQXgdmiVeRtDFy3JLn-w/${story.image}/public`} alt={story.title} height={100} width={100} className="w-full sm:w-auto h-auto sm:h-[100px] object-cover rounded-lg border-2 border-secondary shadow-lg" />
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold mb-2">{story.title}</h1>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm text-primary">
                    <span className="bg-primary text-secondary px-2 py-1 rounded">{story.genre}</span>
                    <span>by {story.author}</span> •<span>{convertTime(story.createdAt)}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto justify-end">
                <Button variant="outline" size="icon" className="z-0" onClick={copyToClipboard}>
                  <Share2 className="h-4 w-4" />
                </Button>
                {story.votes.includes(userId) ? (
                  <Button
                    variant="default"
                    size="icon"
                    className="z-0"
                    onClick={() => {
                      if (userId) {
                        return handleVote(story._id, "story");
                      }
                      return alert("Please sign in to vote!");
                    }}>
                    <Heart className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="icon"
                    className="z-0"
                    onClick={() => {
                      if (userId) {
                        return handleVote(story._id, "story");
                      }
                      return alert("Please sign in to vote!");
                    }}>
                    <Heart className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-4 mb-6">
              <div className="flex items-center space-x-2 lg:space-x-3 bg-accent/50 p-2 lg:p-4 border rounded-lg">
                <GitBranch className="bg-primary text-accent p-1 lg:p-2 rounded-lg h-8 w-8 min-w-[2rem] lg:h-10 lg:w-10 lg:min-w-[2.5rem]" />
                <div className="flex flex-col items-start min-w-0">
                  <div className="font-semibold truncate w-full">{story.numBranches}</div>
                  <div className="text-xs lg:text-sm text-muted-foreground truncate w-full">Branches</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 bg-accent/50 p-2 sm:p-4 border rounded-lg">
                <Heart className="bg-primary text-accent p-1 sm:p-2 rounded-lg h-8 sm:h-10 w-8 sm:w-10" />
                <div className="flex flex-col items-start">
                  <div className="font-semibold">{story.numVotes}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Votes</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 bg-accent/50 p-2 sm:p-4 border rounded-lg">
                <Users className="bg-primary text-accent p-1 sm:p-2 rounded-lg h-8 sm:h-10 w-8 sm:w-10" />
                <div className="flex flex-col items-start">
                  <div className="font-semibold">{story.contributors}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Contributors</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 bg-accent/50 p-2 sm:p-4 border rounded-lg">
                <Eye className="bg-primary text-accent p-1 sm:p-2 rounded-lg h-8 sm:h-10 w-8 sm:w-10" />
                <div className="flex flex-col items-start">
                  <div className="font-semibold">{story.views}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Views</div>
                </div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-primary bg-accent border rounded-lg p-4">{story.description}</p>
          </div>

          <div className="w-full sm:w-[80%] lg:w-[70%] mb-8 bg-card rounded-lg shadow-lg p-8  border">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
              <h2 className="text-2xl font-bold mb-4 sm:mb-0">Story Board</h2>
              <div className="flex w-full sm:w-fit justify-between sm:items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm">Tree View</span>
                  <Switch checked={isTreeView} onCheckedChange={setIsTreeView} />
                </div>
                <Button variant="outline" size="sm" onClick={() => alert("Coming soon...")}>
                  <Download className="h-4 w-4 mr-2" />
                  Save as PDF
                </Button>
              </div>
            </div>

            {isTreeView ? (
              <div className="w-full overflow-auto">
                <div className="min-h-[500px] flex items-center justify-center text-muted-foreground">Tree view coming soon...</div>
              </div>
            ) : (
              <div className="space-y-4">
                {selectedBranches &&
                  selectedBranches.map((branch, index) => (
                    <div key={branch._id}>
                      {loading && index === selectedBranches.length - 1 ? (
                        <BranchSkeleton isSelected={true} />
                      ) : (
                        <div className="flex flex-col sm:flex-row gap-3 bg-accent/50 p-4 rounded-lg border border-dashed">
                          <img src={`https://imagedelivery.net/lBBQXgdmiVeRtDFy3JLn-w/${branch.image}/public`} alt={branch.storyId} className="rounded-lg border border-dashed w-full sm:w-50 h-auto object-cover" />
                          <div className="flex items-center justify-between flex-1">
                            <div>
                              <p className="font-medium mb-2">{branch.content}</p>
                              <div className="text-sm text-muted-foreground">
                                by {branch.author} • {convertTime(branch.createdAt)}
                              </div>
                            </div>
                          </div>
                          {branch.votes.includes(userId) ? (
                            <Button variant="default" size="icon" className="z-0" onClick={() => handleVote(branch._id, "branch")}>
                              <Heart className="h-4 w-4" />
                            </Button>
                          ) : (
                            <Button variant="outline" size="icon" className="z-0" onClick={() => handleVote(branch._id, "branch")}>
                              <Heart className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                {loading ? (
                  Array.from({ length: 2 }).map((_, i) => <BranchSkeleton key={i} />)
                ) : (
                  <>
                    {branches &&
                      branches.map((branch) => (
                        <div key={branch._id} className="ml-10 sm:ml-16 relative">
                          <div className="absolute h-full border-2 border-dashed -left-8 top-0"></div>
                          <div className="absolute w-8 border-2 border-dashed -left-8 top-20"></div>
                          <div className="flex flex-col sm:flex-row gap-3 cursor-pointer bg-accent/20 p-4 rounded-lg border" onClick={() => handleBranchSelect(branch)}>
                            <img src={`https://imagedelivery.net/lBBQXgdmiVeRtDFy3JLn-w/${branch.image}/public`} alt={branch.storyId} className="rounded-lg border border-dashed w-full sm:w-50 h-auto object-cover" />
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium mb-2">{branch.content}</p>
                                <div className="text-sm text-muted-foreground">
                                  by {branch.author} • {convertTime(branch.createdAt)}
                                </div>
                              </div>
                            </div>
                            {branch.votes.includes(userId) ? (
                              <Button variant="default" size="icon" className="z-0" onClick={() => handleVote(branch._id, "branch")}>
                                <Heart className="h-4 w-4" />
                              </Button>
                            ) : (
                              <Button variant="outline" size="icon" className="z-0" onClick={() => handleVote(branch._id, "branch")}>
                                <Heart className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}

                    {branches && branches.length < 5 && (
                      <div className="ml-10 sm:ml-16 relative mt-4">
                        <div className="absolute h-full border-2 border-dashed -left-8 top-0"></div>
                        <div className="absolute w-8 border-2 border-dashed -left-8 top-20"></div>
                        <div className="flex flex-col sm:flex-row gap-3 p-4 rounded-lg border bg-accent/20">
                          <div className="flex-1">
                            <textarea
                              value={writeInput}
                              onChange={(e) => {
                                if (e.target.value.split(" ").length >= 150) return;
                                updateWordCount(e);
                                setWriteInput(e.target.value);
                              }}
                              placeholder="Write your branch here..."
                              className="w-full h-20 sm:h-24 p-2 rounded-lg border border-primary/50 focus:border-primary focus:outline-none"
                            />
                            <div className="text-sm text-muted-foreground flex gap-2">
                              <span>{wordCount} words</span>
                              <span>·</span>
                              <span>Max 150 words</span>
                            </div>
                            <div className="flex justify-end">
                              <Button variant="outline" size="sm" onClick={() => handleWriteBranch(activeBranch._id)}>
                                <PenTool className="h-4 w-4 mr-2" />
                                Write
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {!story && !loading && <div>Story not found!</div>}
    </>
  );
}
