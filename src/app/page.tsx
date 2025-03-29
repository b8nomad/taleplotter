"use client";
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

import { useUser } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/LoadingSpinner";
import StoryCardSkeleton from "@/components/StoryCardSkeleton";
import { TrendingBranchSkeleton } from "@/components/TrendingBranchSkeleton";

import { BookText, GitBranch, Users, Heart, ChevronLeft, ChevronRight } from "lucide-react";

interface Stats {
  stories?: number;
  branches?: number;
  storytellers?: number;
}

interface Story {
  _id: string;
  author: string;
  title: string;
  genre: string;
  description: string;
  image: string;
  rootBranch: string;
  numVotes: number;
  numBranches: number;
  votes: [string];
  createdAt: string;
}

// ! Fix Card Like/Branch Count

export default function Home() {
  const [loading, setLoading] = useState<boolean>(false);
  const [featured, setFeatured] = useState<Story[]>([]);
  const [trending, setTrending] = useState<Story[]>([]);
  const [stats, setStats] = useState<Stats>({});

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000, stopOnInteraction: false })]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const { isLoaded, user } = useUser();

  const userId = user ? user.id : null;

  useEffect(() => {
    setLoading(true);

    axios
      .get("/api/story?sortBy=votes&limit=10")
      .then((res) => {
        const featuredUpdate = (story: Story[]) => {
          setFeatured(story);
        };
        featuredUpdate(res.data.data);
      })
      .catch((err) => {
        console.error(err);
      });

    axios
      .get("/api/story?sortBy=branches&limit=5")
      .then((res) => {
        const trendingUpdate = (story: Story[]) => {
          setTrending(story);
        };
        trendingUpdate(res.data.data);
      })
      .catch((err) => {
        console.error(err);
      });

    axios.get("/api/stats").then((res) => {
      const statsUpdate = (stats: Stats) => {
        setStats(stats);
      };
      statsUpdate(res.data.data);
    });

    setLoading(false);
  }, []);

  function convertTime(timestamp: string): string {
    const now = new Date();
    const date = new Date(timestamp);
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) {
      return "just now";
    }

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
      return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
      return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
    }

    const days = Math.floor(hours / 24);
    if (days < 7) {
      return `${days} ${days === 1 ? "day" : "days"} ago`;
    }

    const weeks = Math.floor(days / 7);
    if (weeks < 4) {
      return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`;
    }

    const months = Math.floor(days / 30);
    if (months < 12) {
      return `${months} ${months === 1 ? "month" : "months"} ago`;
    }

    const years = Math.floor(days / 365);
    return `${years} ${years === 1 ? "year" : "years"} ago`;
  }

  function voteCheck(votes: [string]) {
    if (votes.includes(userId)) {
      return true;
    }
    return false;
  }

  async function handleVote(storyId: string) {
    setLoading(true);
    try {
      await axios.put("/api/story/vote", {
        storyId,
        userId,
      });

      if (featured.some((story) => story._id === storyId)) {
        const featuredRes = await axios.get("/api/story?sortBy=votes&limit=10");
        setFeatured(featuredRes.data.data);
      }

      if (trending.some((story) => story._id === storyId)) {
        const trendingRes = await axios.get("/api/story?sortBy=branches&limit=5");
        setTrending(trendingRes.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (!isLoaded) return <LoadingSpinner />;

  return (
    <>
      {loading && <LoadingSpinner />}
      <div className="flex flex-col items-center justify-center">
        <div className="flex text-center flex-col w-full sm:w-[80%] lg:w-[70%] min-h-[50vh] sm:min-h-[60vh] rounded-lg border border-primary/10 bg-accent p-6 sm:p-8 lg:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'url("/images/city-background.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />

          <div className="relative z-10">
            <div className="flex flex-col items-center mb-8 sm:mb-10">
              <hr className="w-full border-primary/20 border-[1px]" />
              <div className="bg-gradient-to-r from-primary to-primary/80 -translate-y-6 text-accent p-5 rounded-full text-3xl shadow-lg flex items-center justify-center h-16 w-16 aspect-square font-extrabold">
                <span className="animate-pulse">TP</span>
              </div>
            </div>

            <div className="flex flex-col gap-6 sm:gap-8 bg-card shadow-lg rounded-xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 max-w-3xl mx-auto">
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Collaborate, Create and Explore Stories Together</h1>
              <p className="text-base sm:text-lg text-muted-foreground">Join our community of storytellers and contribute to branching narratives. Every paragraph can take a story in a new direction. What will you write?</p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center mt-2">
                <Link href="/pen">
                  <Button size="lg" className="font-medium w-full sm:w-auto">
                    Create New Story
                  </Button>
                </Link>
                <Link href="/explore">
                  <Button variant="secondary" size="lg" className="font-medium w-full sm:w-auto">
                    Explore Stories
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 w-full sm:w-[80%] lg:w-[70%] mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Featured Stories</h2>
            <Link href="/stories" className="text-primary hover:underline">
              View all
            </Link>
          </div>

          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {!featured.length
                  ? Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] p-3">
                        <StoryCardSkeleton />
                      </div>
                    ))
                  : featured.map((story: Story) => (
                      <div key={story._id} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.33%] p-3">
                        <div className="bg-card rounded-lg shadow-md overflow-hidden flex flex-col w-full h-full">
                          <div className="flex h-32">
                            <div className="w-1/3 bg-muted">
                              <Image src={`https://imagedelivery.net/lBBQXgdmiVeRtDFy3JLn-w/${story.image}/public`} alt={story.title} width={200} height={200} className="h-full w-full object-cover" />
                            </div>
                            <div className="w-2/3 p-3 flex flex-col justify-center">
                              <span className="text-xs bg-accent border border-primary/30 rounded-full px-2 py-0.5 inline-block mb-1 w-fit">{story.genre}</span>
                              <h3 className="font-semibold line-clamp-2">{story.title}</h3>
                              <p className="text-xs text-muted-foreground mt-1">by {story.author}</p>
                            </div>
                          </div>

                          <div className="p-3 flex-1">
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
                      </div>
                    ))}
              </div>
            </div>

            <button className="absolute left-0 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2 shadow-md z-10" onClick={scrollPrev}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-2 shadow-md z-10" onClick={scrollNext}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="w-full sm:w-[80%] lg:w-[70%] flex items-center gap-4 my-16">
          <div className="flex-grow h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="text-primary">◈</div>
          <div className="flex-grow h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>

        <div className="w-full sm:w-[80%] lg:w-[70%] mx-auto p-4 sm:p-6 rounded-lg shadow-lg bg-background/95">
          <div className="flex justify-between items-center mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold">Trending Branches</h2>
            <Link href="/branches" className="text-primary hover:underline text-sm sm:text-base">
              View all
            </Link>
          </div>

          <div className="flex flex-col gap-4 sm:gap-6">
            {!trending.length
              ? Array.from({ length: 3 }).map((_, i) => <TrendingBranchSkeleton key={i} />)
              : trending.map((story: Story) => (
                  <div key={story._id} className="bg-card rounded-lg shadow-md overflow-hidden flex flex-col w-full">
                    <div className="p-3 sm:p-4 border-b border-border">
                      <h3 className="text-base sm:text-lg font-semibold line-clamp-1">{story.title}</h3>
                    </div>

                    <div className="p-3 sm:p-4 flex-1">
                      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 sm:line-clamp-3">{story.description.length > 300 ? story.description.substring(0, 300) + "..." : story.description}</p>
                    </div>

                    <div className="p-3 sm:p-4 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex justify-between items-center gap-2 sm:gap-3">
                        <div className="flex  items-center space-x-2">
                          <div className="flex items-center text-muted-foreground text-xs">
                            <GitBranch className="h-4 w-4 mr-1" />
                            {story.numBranches}
                          </div>
                          <div className="flex items-center text-muted-foreground text-xs">
                            <button onClick={() => handleVote(story._id)}>{voteCheck(story.votes) ? <span className="text-lg mr-1">❤</span> : <Heart className="h-4 w-4 mr-1" />}</button>
                            {story.numVotes}
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
                          <div className="text-muted-foreground text-xs">by {story.author}</div>
                          <div className="text-muted-foreground text-xs hidden sm:block">•</div>
                          <div className="text-muted-foreground text-xs">{convertTime(story.createdAt)}</div>
                        </div>
                      </div>
                      <Link href={`/explore/${story._id}`} className="sm:ml-auto">
                        <Button variant="outline" className="w-full sm:w-fit" size="sm">
                          Read
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
          </div>
        </div>

        <div className="w-full sm:w-[80%] lg:w-[70%] mx-auto mt-16 p-6 rounded-lg shadow-lg bg-card relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <pattern id="stats-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
              <rect width="100" height="100" fill="url(#stats-grid)" />
            </svg>
          </div>

          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'url("/images/peeps.svg")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />

          <div className="relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <BookText className="h-10 w-10 text-primary mb-2" />
                <h3 className="text-2xl font-bold">{stats.stories}</h3>
                <p className="text-muted-foreground text-sm">Stories Created</p>
              </div>
              <div className="flex flex-col items-center">
                <GitBranch className="h-10 w-10 text-primary mb-2" />
                <h3 className="text-2xl font-bold">{stats.branches}</h3>
                <p className="text-muted-foreground text-sm">Branches Written</p>
              </div>
              <div className="flex flex-col items-center">
                <Users className="h-10 w-10 text-primary mb-2" />
                <h3 className="text-2xl font-bold">{stats.storytellers}</h3>
                <p className="text-muted-foreground text-sm">Active Storytellers</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full sm:w-[80%] lg:w-[70%] mx-auto mt-16 p-6 rounded-lg shadow-lg bg-card relative overflow-hidden">
          <Image src="/images/feature-image.jpg" alt="Feature" width={500} height={300} className="rounded-lg shadow-lg" />
        </div>
      </div>
    </>
  );
}
