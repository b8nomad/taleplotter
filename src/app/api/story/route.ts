"use server";
import { NextRequest, NextResponse } from "next/server";

import { Model } from "mongoose";
import Story, { IStory } from "@/lib/models/story";
import Branch from "@/lib/models/branch";

import imageGen from "@/lib/imageGen";

import { clerkClient } from "@clerk/nextjs/server";

import { connectDB } from "@/lib/mongoose";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const storyId = `story_${Math.random().toString(36).substring(2, 11)}`;
    const branchId = `root_${Math.random().toString(36).substring(2, 11)}`;

    const storyPrompt = `imagine a ${body.genre} story, ${body.title}, by ${body.author}: ${body.description}`;
    const storyImageUrl = await imageGen({ prompt: storyPrompt, imageType: "story" });

    const branchPrompt = `imagine the next branch of a ${body.genre} story, ${body.title}, by ${body.author}: ${body.content}`;
    const branchImageUrl = await imageGen({ prompt: branchPrompt, imageType: "branch" });

    const story = new Story({
      _id: storyId,
      author: body.author,
      title: body.title,
      genre: body.genre,
      image: storyImageUrl,
      description: body.description,
      rootBranch: branchId,
      createdAt: new Date(),
    });

    const rootBranch = new Branch({
      _id: branchId,
      storyId: storyId,
      author: body.author,
      image: branchImageUrl,
      content: body.content,
      branches: [],
      createdAt: new Date(),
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
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

interface QueryConditions {
  $or?: Array<{
    [key: string]: {
      $regex: string;
      $options: string;
    };
  }>;
  genre?: string;
}

export async function GET(req: NextRequest) {
  const story = Story as Model<IStory>;

  const searchQuery = req.nextUrl.searchParams.get("search") || "";
  const category = req.nextUrl.searchParams.get("category") || "";
  const page = parseInt(req.nextUrl.searchParams.get("page") || "1");
  const limit = parseInt(req.nextUrl.searchParams.get("limit") || "3");
  const skip = (page - 1) * limit;

  try {
    await connectDB();
    const clerk = await clerkClient();

    const queryConditions: QueryConditions = {};

    if (searchQuery) {
      queryConditions.$or = [{ title: { $regex: searchQuery, $options: "i" } }, { description: { $regex: searchQuery, $options: "i" } }];
    }

    if (category && category !== "All Stories") {
      queryConditions.genre = category;
    }

    const totalStories = await story.countDocuments(queryConditions);

    const stories = await story.aggregate([
      {
        $match: queryConditions,
      },
      {
        $lookup: {
          from: "branches",
          localField: "_id",
          foreignField: "storyId",
          as: "branches",
        },
      },
      {
        $addFields: {
          numBranches: {
            $size: {
              $filter: {
                input: "$branches",
                as: "branch",
                cond: { $eq: ["$$branch.storyId", "$_id"] },
              },
            },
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
        $sort: { createdAt: -1 },
      },
      {
        $skip: skip,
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

    return NextResponse.json(
      {
        message: "Stories Fetched!",
        data: storiesWithAuthors,
        pagination: {
          total: totalStories,
          page,
          totalPages: Math.ceil(totalStories / limit),
          hasMore: skip + stories.length < totalStories,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Story API Error:", error);
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
