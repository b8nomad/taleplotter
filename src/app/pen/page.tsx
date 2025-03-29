"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

import { useUser } from "@clerk/nextjs";

import { Select, SelectItem, SelectTrigger, SelectContent, SelectValue } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/LoadingSpinner";

import { useRouter } from "next/navigation";

const page = () => {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [wordCount, setWordCount] = useState(0);

  const { isLoaded, user } = useUser();

  const router = useRouter();

  const updateWordCount = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setWordCount(e.target.value.split(" ").length);
  };

  function submitHandler(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    if (!title || !genre || !description || !content) {
      setLoading(false);
      return alert(`${!title ? "Title" : !genre ? "Genre" : !description ? "Description" : "Root Branch"} is required`);
    }

    axios
      .post("/api/story", {
        title,
        genre,
        description,
        content,
        author: user.id,
      })
      .then((res) => {
        setLoading(false);
        setTitle("");
        setGenre("");
        setDescription("");
        setContent("");
        setWordCount(0);
      
        // redirect
        router.push("/explore/" + res.data.data.story._id);
        return alert("Story Created");
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        return alert("An error occurred. Please try again later.");
      });
  }

  if (!isLoaded) {
    return <LoadingSpinner />;
  }

  return (
    <>
      {loading && <LoadingSpinner />}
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
              <form onSubmit={submitHandler} className="space-y-4 sm:space-y-6">
                <div>
                  <Label htmlFor="title" className="mb-2">
                    Story Title
                  </Label>
                  <Input
                    placeholder="Enter a title for your story..."
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                    }}
                  />
                </div>

                <div>
                  <Label htmlFor="genre" className="mb-2">
                    Journey Genre
                  </Label>
                  <Select value={genre} onValueChange={(value: string) => setGenre(value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a genre" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Fantasy">Fantasy</SelectItem>
                      <SelectItem value="Science Fiction">Science Fiction</SelectItem>
                      <SelectItem value="Mystery">Mystery</SelectItem>
                      <SelectItem value="Adventure">Adventure</SelectItem>
                      <SelectItem value="Romance">Romance</SelectItem>
                      <SelectItem value="Horror">Horror</SelectItem>
                      <SelectItem value="Thriller">Thriller</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                    <Label htmlFor="description">Story Description</Label>
                    <div className="text-sm text-muted-foreground flex gap-2">
                      <span>{wordCount} words</span>
                      <span>·</span>
                      <span>Max 100 words</span>
                    </div>
                  </div>
                  <Textarea
                    className="min-h-[100px]"
                    value={description}
                    onChange={(e) => {
                      if (e.target.value.split(" ").length >= 100) return;
                      updateWordCount(e);
                      setDescription(e.target.value);
                    }}
                    placeholder="Write a brief description of your story..."
                  />
                </div>
                <div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                    <Label htmlFor="content">Root Branch</Label>
                    <div className="text-sm text-muted-foreground flex gap-2">
                      <span>{wordCount} words</span>
                      <span>·</span>
                      <span>Max 150 words</span>
                    </div>
                  </div>
                  <Textarea
                    className="min-h-[100px]"
                    value={content}
                    onChange={(e) => {
                      if (e.target.value.split(" ").length >= 150) return;
                      updateWordCount(e);
                      setContent(e.target.value);
                    }}
                    placeholder="Write the first chapter of your story..."
                  />
                </div>

                <Button>Create Story</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
};

export default page;
