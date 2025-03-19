import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookText, GitBranch, Users } from "lucide-react";

export default function Home() {

  const featuredStories = [
    {
      id: "1",
      title: "The Lost City",
      genre: "Fantasy",
      votes: 124,
      branches: 18,
      description: "In the heart of the jungle, hidden beneath centuries of vines, lay the ruins of an ancient city. No one had dared to enter—until now.",
      author: "StoryTeller42",
      createdAt: "2 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "2",
      title: "Echoes of Tomorrow",
      genre: "Sci-Fi",
      votes: 98,
      branches: 12,
      description: "The message arrived from fifty years in the future, with a warning that would change everything.",
      author: "FutureFiction",
      createdAt: "5 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "3",
      title: "The Midnight Detective",
      genre: "Mystery",
      votes: 87,
      branches: 9,
      description: "Detective Morgan found herself staring at a crime scene that defied all logic and reason.",
      author: "MysteryMaster",
      createdAt: "1 week ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "4",
      title: "Whispers in the Wind",
      genre: "Romance",
      votes: 76,
      branches: 14,
      description: "The letters arrived every autumn, carried by the same gentle breeze, from someone who couldn't possibly still be alive.",
      author: "HeartfulWriter",
      createdAt: "3 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
  ];

  const trendingBranches = [
    {
      id: "1",
      storyTitle: "The Lost City",
      content: "As the explorer stepped into the ruins, a faint glow emanated from the walls, revealing strange symbols.",
      contributor: "AdventureSeeker",
      votes: 42,
      createdAt: "12 hours ago",
    },
    {
      id: "2",
      storyTitle: "Echoes of Tomorrow",
      content: "She decoded the message with trembling hands, realizing it was written in her own handwriting.",
      contributor: "TimeTraveler",
      votes: 38,
      createdAt: "1 day ago",
    },
    {
      id: "3",
      storyTitle: "The Midnight Detective",
      content: "The footprints led to the wall and simply stopped, as if the suspect had walked through solid brick.",
      contributor: "ClueHunter",
      votes: 29,
      createdAt: "2 days ago",
    },
  ];

  return (
    <div className="bg-background flex flex-col items-center justify-center">
      {/* Main container for the hero section */}
      <div className="flex text-center flex-col w-full sm:w-[80%] lg:w-[70%] h-screen rounded-lg border border-primary/10 bg-accent py-15 sm:p-15">
        {/* Logo and divider */}
        <div className="flex flex-col items-center mb-10">
          <hr className="w-full border-primary/20 border-[1px]" />
          <div className="bg-gradient-to-r from-primary to-primary/80 -translate-y-6 text-accent p-5 rounded-full text-3xl shadow-lg flex items-center justify-center h-16 w-16 aspect-square font-extrabold">
            <span className="animate-pulse">TP</span>
          </div>
        </div>

        {/* Hero content */}
        <div className="flex flex-col gap-8 bg-card shadow-lg rounded-xl px-5 py-15 sm:p-8 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Collaborate, Create and Explore Stories Together</h1>
          <p className="text-lg text-muted-foreground">Join our community of storytellers and contribute to branching narratives. Every paragraph can take a story in a new direction. What will you write?</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center mt-4">
            {/* Button to create a new story */}
            <Link href="/pen">
              <Button size="lg" className="font-medium">
                Create New Story
              </Button>
            </Link>
            {/* Button to explore existing stories */}
            <Link href="/explore">
              <Button variant="secondary" size="lg" className="font-medium">
                Explore Stories
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Featured stories section */}
      <div className="mt-16 w-full sm:w-[80%] lg:w-[70%] mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Featured Stories</h2>
          {/* Link to view all stories */}
          <Link href="/stories" className="text-primary hover:underline">
            View all
          </Link>
        </div>

        {/* Grid layout for featured stories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredStories.map((story) => (
            <div key={story.id} className="bg-card rounded-lg shadow-md overflow-hidden flex flex-col w-full">
              {/* Section 1: Image + Title Info */}
              <div className="flex h-32">
                <div className="w-1/3 bg-muted">
                  <img src={`https://picsum.photos/200?random=${story.id}`} alt={story.title} className="h-full w-full object-cover" />
                </div>
                <div className="w-2/3 p-3 flex flex-col justify-center">
                  <span className="text-xs bg-accent border border-primary/30 rounded-full px-2 py-0.5 inline-block mb-1 w-fit">{story.genre}</span>
                  <h3 className="font-semibold line-clamp-2">{story.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">by {story.author}</p>
                </div>
              </div>

              {/* Section 2: Story Content */}
              <div className="p-3 flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3">{story.description}</p>
              </div>

              {/* Section 3: Stats and Read Button */}
              <div className="p-3 border-t border-border flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {/* Votes count */}
                  <div className="flex items-center text-muted-foreground text-xs">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {story.votes}
                  </div>
                  {/* Branches count */}
                  <div className="flex items-center text-muted-foreground text-xs">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21l4-4m0 0l4 4m-4-4v-6m0 0V4" />
                    </svg>
                    {story.branches}
                  </div>
                </div>
                {/* Button to read the story */}
                <Link href={`/stories/${story.id}`}>
                  <Button variant="outline" size="sm">
                    Read
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Decorative divider */}
      <div className="w-full sm:w-[80%] lg:w-[70%] flex items-center gap-4 my-16">
        <div className="flex-grow h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="text-primary">◈</div>
        <div className="flex-grow h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
      {/* Trending branches section */}
      <div className="w-full sm:w-[80%] lg:w-[70%] mx-auto p-6 rounded-lg shadow-lg bg-background/95">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Trending Branches</h2>
          <Link href="/branches" className="text-primary hover:underline">
            View all
          </Link>
        </div>

        <div className="flex flex-col gap-6">
          {trendingBranches.map((branch) => (
            <div key={branch.id} className="bg-card rounded-lg shadow-md overflow-hidden flex flex-col w-full">
              <div className="p-4 border-b border-border">
                <h3 className="text-lg font-semibold">{branch.storyTitle}</h3>
              </div>

              <div className="p-4 flex-1">
                <p className="text-sm text-muted-foreground">{branch.content.length > 300 ? branch.content.substring(0, 300) + "..." : branch.content}</p>
              </div>

              <div className="p-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center text-muted-foreground text-xs">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {branch.votes}
                  </div>
                  <div className="text-muted-foreground text-xs">by {branch.contributor}</div>
                </div>
                <Link href={`/branches/${branch.id}`}>
                  <Button variant="outline" size="sm">
                    Read
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Stats section */}
      <div className="w-full sm:w-[80%] lg:w-[70%] mx-auto mt-16 p-6 rounded-lg shadow-lg bg-card">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {/* Total Stories */}
          <div className="flex flex-col items-center">
            <BookText className="h-10 w-10 text-primary mb-2" />
            <h3 className="text-2xl font-bold">120</h3>
            <p className="text-muted-foreground text-sm">Stories Created</p>
          </div>
          {/* Total Branches */}
          <div className="flex flex-col items-center">
            <GitBranch className="h-10 w-10 text-primary mb-2" />
            <h3 className="text-2xl font-bold">450</h3>
            <p className="text-muted-foreground text-sm">Branches Written</p>
          </div>
          {/* Active Storytellers */}
          <div className="flex flex-col items-center">
            <Users className="h-10 w-10 text-primary mb-2" />
            <h3 className="text-2xl font-bold">85</h3>
            <p className="text-muted-foreground text-sm">Active Storytellers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
