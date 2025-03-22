"use server";
import { NextRequest, NextResponse } from "next/server";

import { Model } from "mongoose";
import Story, { IStory } from "@/lib/models/story";
import Branch from "@/lib/models/branch";

import { connectDB } from "@/lib/mongoose";
import { data } from "autoprefixer";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    // Generate IDs first
    const storyId = `story_${Math.random().toString(36).substring(2, 11)}`;
    const branchId = `root_${Math.random().toString(36).substring(2, 11)}`;

    const story = new Story({
      _id: storyId,
      author: body.author,
      title: body.title,
      genre: body.genre,
      description: body.description,
    });

    const rootBranch = new Branch({
      _id: branchId,
      storyId: storyId,
      author: body.author,
      content: body.content,
    });

    story.rootBranch = branchId;

    await Promise.all([story.save(), rootBranch.save()]);

    return NextResponse.json(
      {
        message: "Story Created!",
        data: { story, rootBranch },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  const story = Story as Model<IStory>;
  try {
    await connectDB();

    const stories = await story.find().exec();

    return NextResponse.json({ message: "All Stories Fetched!", data: stories }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
