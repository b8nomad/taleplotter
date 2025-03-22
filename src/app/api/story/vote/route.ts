"use server";
import { NextRequest, NextResponse } from "next/server";

import { Model } from "mongoose";
import Story, { IStory } from "@/lib/models/story";

import { clerkClient } from "@clerk/nextjs/server";

import { connectDB } from "@/lib/mongoose";

export async function PUT(req: NextRequest) {
  await connectDB();
  const data = await req.json();

  const story = Story as Model<IStory>;

  const storyId = data.storyId;
  const userId = data.userId;

  // Check if storyId's votes field includes userId
  // IF
  // - userId is included in votes field
  // - remove userId from votes field
  // ELSE
  // - add userId to votes field

  try {
    const reqStory = await story.findById(storyId);
    if (!reqStory) {
      return NextResponse.json({ message: "Story not found" }, { status: 404 });
    }

    if (reqStory.votes.includes(userId)) {
      await story.findByIdAndUpdate(storyId, {
        $pull: { votes: userId },
      });
      return NextResponse.json({ message: "Vote removed" });
    } else {
      await story.findByIdAndUpdate(storyId, {
        $push: { votes: userId },
      });
      return NextResponse.json({ message: "Vote added" });
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Hello, World!" });
}
