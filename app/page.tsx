import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="bg-background flex items-center justify-center">
      <div className="flex text-center flex-col w-full sm:w-[80%] lg:w-[70%] h-screen rounded-lg border border-primary/10 bg-accent py-15 sm:p-15">
        <div className="flex flex-col items-center mb-10">
          <hr className="w-full border-primary/20 border-[1px]" />
          <div className="bg-gradient-to-r from-primary to-primary/80 -translate-y-6 text-accent p-5 rounded-full text-3xl shadow-lg flex items-center justify-center h-16 w-16 aspect-square font-extrabold">
            <span className="animate-pulse">TP</span>
          </div>
        </div>
        <div className="flex flex-col gap-8 bg-card shadow-lg rounded-xl px-5 py-15 sm:p-8 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Collaborate, Create and Explore Stories Together</h1>
          <p className="text-lg text-muted-foreground">Join our community of storytellers and contribute to branching narratives. Every paragraph can take a story in a new direction. What will you write?</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center mt-4">
            <Link href="/pen">
              <Button size="lg" className="font-medium">
                Create New Story
              </Button>
            </Link>
            <Link href="/explore">
              <Button variant="secondary" size="lg" className="font-medium">
                Explore Stories
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
