"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { GitBranch, Heart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchInput from "@/components/SearchInput";
import StoryCardSkeleton from "@/components/StoryCardSkeleton";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import { useDebounce } from "use-debounce";
import Image from "next/image";

interface Story {
  _id: string;
  title: string;
  genre: string;
  votes: string[];
  image: string;
  numVotes: number;
  numBranches: number;
  description: string;
  author: string;
  createdAt: string;
}

const Page = () => {
  const [loading, setLoading] = useState(true);
  const [stories, setStories] = useState<Story[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { isLoaded, user } = useUser();

  const userId = user ? user.id : null;
  const isAdmin = user ? user.publicMetadata.role === "admin" : false;

  const observer = useRef<IntersectionObserver | null>(null);
  const lastStoryElementRef = useCallback(
    (node: HTMLDivElement) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState("All Stories");
  const [debouncedSearch] = useDebounce(searchQuery, 500);

  const categories = ["All Stories", "Fantasy", "Sci-Fi", "Mystery", "Romance", "Horror", "Adventure"];

  useEffect(() => {
    const fetchStories = async () => {
      try {
        setLoading(true);
        const queryParams = new URLSearchParams({
          page: page.toString(),
          limit: "3",
          ...(debouncedSearch && { search: debouncedSearch }),
          ...(selectedCategory !== "All Stories" && { category: selectedCategory }),
        });

        const res = await axios.get(`/api/story?${queryParams}`);
        setStories((prev) => (page === 1 ? res.data.data : [...prev, ...res.data.data]));
        setHasMore(res.data.pagination.hasMore);
      } catch (error) {
        console.error("Error fetching stories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStories();
  }, [page, debouncedSearch, selectedCategory]);

  useEffect(() => {
    setPage(1);
    setStories([]);
  }, [debouncedSearch, selectedCategory]);

  const voteCheck = (votes: string[]) => {
    if (!userId) return false;
    return votes.includes(userId);
  };

  const handleVote = async (storyId: string) => {
    if (!userId) return;
    setLoading(true);
    try {
      await axios.put("/api/story/vote", { storyId, userId });
      const res = await axios.get("/api/story");
      setStories(res.data.data);
    } catch (error) {
      console.error("Error voting:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteStory = async (storyId: string) => {
    const confirmDelete = confirm("Are you sure you want to delete this story?");
    if (confirmDelete) {
      try {
        await axios.delete(`/api/story/${storyId}`);
        setStories((prevStories) => prevStories.filter((s) => s._id !== storyId));
      } catch (error) {
        console.error("Error deleting story:", error);
        alert("Failed to delete the story. Please try again.");
      }
    }
    return;
  };

  if (!isLoaded) return <LoadingSpinner />;

  return (
    <div className="flex flex-col items-center justify-center p-8">
      {loading && <LoadingSpinner />}

      <div className="w-full sm:w-[80%] lg:w-[70%] mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-4">Explore Stories</h1>
        <p className="text-lg text-muted-foreground">Discover amazing stories and their branches created by our community</p>
      </div>

      <div className="w-full sm:w-[80%] lg:w-[70%] mb-8">
        <SearchInput onChange={(value) => setSearchQuery(value)} />
      </div>

      <div className="w-full sm:w-[80%] lg:w-[70%] bg-card rounded-lg shadow-md p-4 mb-8">
        <div className="flex flex-wrap gap-4">
          {categories.map((category) => (
            <Button key={category} variant={selectedCategory === category ? "default" : "outline"} size="sm" onClick={() => setSelectedCategory(category)}>
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="w-full sm:w-[80%] lg:w-[70%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.length === 0 && !loading ? (
          <div className="col-span-full text-center py-8 text-muted-foreground">No stories found</div>
        ) : (
          stories.map((story, index) => (
            <div key={index} ref={index === stories.length - 1 ? lastStoryElementRef : undefined} className="bg-card rounded-lg shadow-md overflow-hidden flex flex-col relative">
              {isAdmin && (
                <Button
                  className="absolute top-0 right-0 m-2"
                  variant="secondary"
                  onClick={() => {
                    deleteStory(story._id);
                  }}>
                  <Trash2 />
                </Button>
              )}
              <div className="flex">
                <div className="w-1/3">
                  <Image src={`https://imagedelivery.net/lBBQXgdmiVeRtDFy3JLn-w/${story.image}/public`} alt={story.title || "Story image"} width={300} height={300} className="rounded-lg border border-dashed w-full h-auto object-cover aspect-square" />
                </div>
                <div className="w-2/3 p-3 flex flex-col justify-center">
                  <span className="text-xs bg-accent border border-primary/30 rounded-full px-2 py-0.5 inline-block mb-1 w-fit">{story.genre}</span>
                  <h3 className="font-semibold line-clamp-2">{story.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">by {story.author}</p>
                </div>
              </div>

              <div className="py-2 px-4 flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3">{story.description}</p>
              </div>

              <div className="p-3 border-t border-border flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center text-muted-foreground text-xs">
                    <button onClick={() => handleVote(story._id)}>{voteCheck(story.votes) ? <span className="text-lg mr-1">❤</span> : <Heart className="h-4 w-4 mr-1" />}</button>
                    {story.numVotes}
                  </div>
                  <div className="flex items-center text-muted-foreground text-xs">
                    <GitBranch className="h-4 w-4 mr-1" />
                    {story.numBranches}
                  </div>
                </div>
                <Link href={`/explore/${story._id}`}>
                  <Button variant="outline" size="sm">
                    Read
                  </Button>
                </Link>
              </div>
            </div>
          ))
        )}
        {loading && Array.from({ length: 3 }).map((_, i) => <StoryCardSkeleton key={i} />)}
      </div>
      <div className="w-full mt-8 pt-4 text-center text-muted-foreground">-- end --</div>
      <div className="w-full mt-4 text-center">
        <Link href="/">Back to Home</Link>
      </div>
    </div>
  );
};

export default Page;
