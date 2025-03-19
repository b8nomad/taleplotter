"use client";
import React from "react";
import Link from "next/link";
import { BookText, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchInput from "@/components/SearchInput";

const page = () => {
  const stories = [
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

  return (
    <div className="flex flex-col items-center justify-center p-8">
      {/* Header */}
      <div className="w-full sm:w-[80%] lg:w-[70%] mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-4">Explore Stories</h1>
        <p className="text-lg text-muted-foreground">Discover amazing stories and their branches created by our community</p>
      </div>
      {/* Search */}
      <div className="w-full sm:w-[80%] lg:w-[70%] mb-8">
        <SearchInput />
      </div>
      {/* Filters */}
      <div className="w-full sm:w-[80%] lg:w-[70%] bg-card rounded-lg shadow-md p-4 mb-8">
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" size="sm">
            All Stories
          </Button>
          <Button variant="outline" size="sm">
            Fantasy
          </Button>
          <Button variant="outline" size="sm">
            Sci-Fi
          </Button>
          <Button variant="outline" size="sm">
            Mystery
          </Button>
          <Button variant="outline" size="sm">
            Romance
          </Button>
        </div>
      </div>

      {/* Stories Grid */}
      <div className="w-full sm:w-[80%] lg:w-[70%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((story) => (
          <div key={story.id} className="bg-card rounded-lg shadow-md overflow-hidden">
            <div className="h-48">
              <img src={`https://picsum.photos/400/200?random=${story.id}`} alt={story.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <span className="text-xs bg-accent border border-primary/30 rounded-full px-2 py-0.5 mb-2 inline-block">{story.genre}</span>
              <h3 className="font-semibold text-xl mb-2">{story.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{story.description}</p>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <BookText className="h-4 w-4" /> {story.votes}
                  </span>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <GitBranch className="h-4 w-4" /> {story.branches}
                  </span>
                </div>
                <Link href={`/stories/${story.id}`}>
                  <Button variant="outline" size="sm">
                    Read More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default page;

const page2 = () => {
  const storyList = [
    {
      id: "story_25",
      votes: 1224,
      rootBranch: "root_22",
      title: "The Lost City",
      genre: "Fantasy",
      description: "In the heart of the jungle, hidden beneath centuries of vines, lay the ruins of an ancient city. No one had dared to enter—until now.",
      iconUrl: "/placeholder.svg?height=80&width=80",
      author: "StoryTeller",
      createdAt: "2 days ago",
    },
    {
      id: "story_30",
      votes: 950,
      rootBranch: "root_45",
      title: "The Last Starship",
      genre: "Sci-Fi",
      description: "In a distant galaxy, the last starship of humanity drifts aimlessly, searching for a new home among the stars.",
      iconUrl: "/placeholder.svg?height=80&width=80",
      author: "GalacticExplorer",
      createdAt: "5 days ago",
    },
  ];
  
  const story = [
    // Story 25: The Lost City
    {
      id: "root_22",
      story: "story_25",
      votes: 124,
      content: "In the heart of the jungle, hidden beneath centuries of vines, lay the ruins of an ancient city. No one had dared to enter—until now.",
      branches: ["branch_11", "branch_83", "branch_99", "branch_102", "branch_115"],
      author: "StoryTeller42",
      createdAt: "2 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_11",
      story: "story_25",
      votes: 85,
      content: "As the explorers stepped into the ruins, they noticed strange symbols glowing faintly on the walls. The air was thick with an ancient energy.",
      branches: ["branch_x", "branch_y"],
      author: "AdventurerJane",
      createdAt: "1 day ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_83",
      story: "story_25",
      votes: 72,
      content: "The team split up, with one group heading deeper into the ruins while the other stayed behind to decipher the symbols.",
      branches: [],
      author: "ExplorerMax",
      createdAt: "1 day ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_99",
      story: "story_25",
      votes: 63,
      content: "Suddenly, the ground beneath them began to tremble. The ruins were alive, and they were not welcome.",
      branches: [],
      author: "MysteryWriter",
      createdAt: "1 day ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_102",
      story: "story_25",
      votes: 91,
      content: "One of the explorers touched a symbol, and a hidden door slid open, revealing a dark passageway leading underground.",
      branches: [],
      author: "CuriousMind",
      createdAt: "1 day ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_115",
      story: "story_25",
      votes: 78,
      content: "The team decided to camp outside the ruins for the night, unaware of the eyes watching them from the shadows.",
      branches: [],
      author: "NightWatcher",
      createdAt: "1 day ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
  
    // Story 30: The Last Starship
    {
      id: "root_45",
      story: "story_30",
      votes: 210,
      content: "In a distant galaxy, the last starship of humanity drifts aimlessly, searching for a new home among the stars.",
      branches: ["branch_60", "branch_75", "branch_88", "branch_94", "branch_107"],
      author: "GalacticExplorer",
      createdAt: "5 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_60",
      story: "story_30",
      votes: 150,
      content: "The crew detected a faint signal coming from a nearby planet. Could this be the new home they were searching for?",
      branches: [],
      author: "SignalHunter",
      createdAt: "4 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_75",
      story: "story_30",
      votes: 130,
      content: "As they approached the planet, the starship's systems began to malfunction. Something on the planet was interfering with their technology.",
      branches: [],
      author: "TechWizard",
      createdAt: "4 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_88",
      story: "story_30",
      votes: 95,
      content: "The crew debated whether to land on the planet or continue their search. Time was running out, and resources were dwindling.",
      branches: [],
      author: "DecisionMaker",
      createdAt: "4 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_94",
      story: "story_30",
      votes: 110,
      content: "A small team was sent to investigate the planet's surface. What they found would change the course of humanity forever.",
      branches: [],
      author: "SurfaceExplorer",
      createdAt: "4 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "branch_107",
      story: "story_30",
      votes: 80,
      content: "The starship's AI revealed a hidden message from Earth, warning them about the dangers of the planet they were approaching.",
      branches: [],
      author: "AIWhisperer",
      createdAt: "4 days ago",
      iconUrl: "/placeholder.svg?height=80&width=80",
    },
  ];

  return (
    <main>
      <div>Hi</div>
    </main>
  );
};
