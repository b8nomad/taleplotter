"use server";
import { NextRequest, NextResponse } from "next/server";
import { Model } from "mongoose";
import Branch, { IBranch } from "@/lib/models/branch";
import Story, { IStory } from "@/lib/models/story";
import { connectDB } from "@/lib/mongoose";
import { clerkClient } from "@clerk/nextjs/server";

import imageGen from "@/lib/imageGen";

export async function POST(req: NextRequest) {
  const story = Story as Model<IStory>;
  const branch = Branch as Model<IBranch>;
  const clerk = await clerkClient();

  try {
    await connectDB();
    const body = await req.json();

    const parentBranch = await branch.findById(body.parentId).populate("branches").exec();

    if (!parentBranch) {
      return NextResponse.json({ message: "Parent branch not found" }, { status: 404 });
    }

    if (parentBranch.branches.length >= 5) {
      return NextResponse.json({ message: "Parent branch has five branches" }, { status: 403 });
    }

    const branchId = `branch_${Math.random().toString(36).substring(2, 11)}`;

    const author = await clerk.users.getUser(body.userId);

    console.log(body)

    const storyPrompt = `imagine the next branch of a ${body.genre} story, ${body.title}, by ${author.fullName}: ${body.content}`;

    const storyImageUrl = await imageGen({ prompt: storyPrompt, imageType: "branch" });

    const newBranch = new Branch({
      _id: branchId,
      storyId: body.storyId,
      author: body.userId,
      content: body.content,
      image: storyImageUrl,
      createdAt: new Date(),
    });

    await newBranch.save();

    // add branch to parent branch
    parentBranch.branches.push(newBranch._id);
    await parentBranch.save();

    return NextResponse.json({ message: "Branch created successfully", data: newBranch }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const branch = Branch as Model<IBranch>;
    const clerk = await clerkClient();

    const id = req.nextUrl.searchParams.get("id");

    const reqBranch = await branch.findById(id);

    if (!reqBranch) {
      return NextResponse.json({ message: "Branch not found" }, { status: 404 });
    }

    const branches = await branch.find({ _id: { $in: [...reqBranch.branches] } });

    const author = await clerk.users.getUser(reqBranch.author);

    const branchesWithAuthor = branches.map((branch) => {
      return {
        ...branch.toObject(),
        author: author.fullName,
      };
    });

    return NextResponse.json(
      {
        message: "Branches fetched successfully",
        data: branchesWithAuthor,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Branch API Error:", error);
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
