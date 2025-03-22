"use server";
import { NextRequest, NextResponse } from "next/server";

import { Model } from "mongoose";
import Story, { IStory } from "@/lib/models/story";
import Branch, { IBranch } from "@/lib/models/branch";

import { clerkClient } from "@clerk/nextjs/server";

import { connectDB } from "@/lib/mongoose";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const storyId = `story_${Math.random().toString(36).substring(2, 11)}`;
    const branchId = `root_${Math.random().toString(36).substring(2, 11)}`;

    const story = new Story({
      _id: storyId,
      author: body.author,
      title: body.title,
      genre: body.genre,
      description: body.description,
      rootBranch: branchId,
    });

    const rootBranch = new Branch({
      _id: branchId,
      storyId: storyId,
      author: body.author,
      content: body.content,
      branches: [],
    });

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

export async function GET(req: NextRequest) {
  const story = Story as Model<IStory>;
  const branch = Branch as Model<IBranch>;

  const sortBy = req.nextUrl.searchParams.get("sortBy");
  const limit = parseInt(req.nextUrl.searchParams.get("limit") || "10");
  try {
    await connectDB();
    const clerk = await clerkClient();
    if (sortBy === "votes") {
      const stories = await story.aggregate([
        {
          $lookup: {
            from: "branches",
            localField: "rootBranch",
            foreignField: "_id",
            as: "branches",
          },
        },
        {
          $addFields: {
            numBranches: {
              $size: "$branches",
            },
            numVotes: {
              $size: "$votes",
            },
          },
        },
        {
          $sort: {
            numVotes: -1,
          },
        },
        {
          $project: {
            branches: 0,
          },
        },
        {
          $limit: limit,
        },
      ]);

      const storiesWithAuthors = await Promise.all(
        stories.map(async (story) => {
          const author = await clerk.users.getUser(story.author);
          return { ...story, author: author.fullName };
        })
      );

      return NextResponse.json({ message: "All Stories Fetched!", data: storiesWithAuthors }, { status: 200 });
    }

    if (sortBy === "branches") {
      const branches = await branch.find({ where: { storyId: req.nextUrl.searchParams.get("storyId") } });

      const stories = await story.aggregate([
        {
          $lookup: {
            from: "branches",
            localField: "rootBranch",
            foreignField: "_id",
            as: "branches",
          },
        },
        {
          $addFields: {
            numBranches: {
              $size: "$branches",
            },
            numVotes: {
              $size: "$votes",
            },
          },
        },
        {
          $project: {
            branches: 0,
          },
        },
        {
          $sort: { numBranches: -1 },
        },
      ]);

      const storiesWithAuthors = await Promise.all(
        stories.map(async (story) => {
          const author = await clerk.users.getUser(story.author);
          return { ...story, author: author.fullName };
        })
      );

      return NextResponse.json({ message: "All Stories Fetched!", data: storiesWithAuthors }, { status: 200 });
    }
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
