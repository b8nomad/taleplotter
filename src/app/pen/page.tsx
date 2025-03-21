"use client";
import React from "react";
import { useState } from "react";
import { Select, SelectItem, SelectTrigger, SelectContent, SelectValue } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const page = () => {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");
  const [wordCount, setWordCount] = useState(0);

  const updateWordCount = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setWordCount(e.target.value.split(" ").length);
  };

  return (
    <main className="min-h-screen p-4 sm:p-8">
      <nav className="mb-4 sm:mb-8">
        <a href="/" className="hover:text-primary/80 flex items-center gap-2 text-sm sm:text-base">
          <span>←</span> Back to Home
        </a>
      </nav>
      <div className="flex items-center justify-center h-full">
        <Card className="w-full sm:w-[80%] md:w-[60%] lg:w-[50%]">
          <CardHeader>
            <CardTitle>Create a Story</CardTitle>
            <CardDescription>Collaborate, Create and Explore Stories Together</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4 sm:space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium mb-2">
                  Story Title
                </label>
                <Input
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                  }}
                />
              </div>

              <div>
                <label htmlFor="genre" className="block text-sm font-medium mb-2">
                  Journey Genre
                </label>
                <Select value={genre} onValueChange={(value: string) => setGenre(value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a genre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fantasy">Fantasy</SelectItem>
                    <SelectItem value="scifi">Science Fiction</SelectItem>
                    <SelectItem value="mystery">Mystery</SelectItem>
                    <SelectItem value="adventure">Adventure</SelectItem>
                    <SelectItem value="romance">Romance</SelectItem>
                    <SelectItem value="horror">Horror</SelectItem>
                    <SelectItem value="thriller">Thriller</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                  <label htmlFor="description" className="block text-sm font-medium mb-2 sm:mb-0">
                    Story Description
                  </label>
                  <div className="text-sm text-muted-foreground flex gap-2">
                    <span>{wordCount} words</span>
                    <span>·</span>
                    <span>Max 500 words</span>
                  </div>
                </div>
                <Textarea
                  className="min-h-[100px]"
                  value={description}
                  onChange={(e) => {
                    updateWordCount(e);
                    setDescription(e.target.value);
                  }}
                  placeholder="Write a brief description of your story..."
                />
              </div>

              <Button>Create Story</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default page;
