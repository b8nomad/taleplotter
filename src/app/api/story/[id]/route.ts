import { NextRequest, NextResponse } from "next/server";
import { Model } from "mongoose";
import Story, { IStory } from "@/lib/models/story";
import Branch, { IBranch } from "@/lib/models/branch";
import { connectDB } from "@/lib/mongoose";
import { clerkClient } from "@clerk/nextjs/server";

export async function GET(req: NextRequest, { params }) {
  try {
    const branch = Branch as Model<IBranch>;
    const story = Story as Model<IStory>;
    const clerk = await clerkClient();

    const { id } = await params;

    await connectDB();

    const storyData = await story.findOne({ _id: id });

    if (!storyData) {
      return NextResponse.json({ message: "Story not found" }, { status: 404 });
    }

    await story.findByIdAndUpdate(id, { $inc: { views: 1 } });

    const rootBranch = await branch.findById(storyData.rootBranch);

    const branchCount = await branch.countDocuments({ storyId: id });

    const votesCount = await story.aggregate([{ $match: { _id: id } }, { $project: { votes: { $size: "$votes" } } }]);

    const contributors = await branch.distinct("author", { storyId: id });

    const author = await clerk.users.getUser(storyData.author);

    const rootBranchWithAuthor = {
      ...rootBranch.toObject(),
      author: author.fullName,
    };

    const storyWithDetails = {
      ...storyData.toObject(),
      author: author.fullName,
      rootBranch: rootBranchWithAuthor,
      numBranches: branchCount,
      numVotes: votesCount[0].votes,
      contributors: contributors.length,
    };

    return NextResponse.json({ message: "Story fetched successfully", data: storyWithDetails }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }) {
  const story = Story as Model<IStory>;
  const branch = Branch as Model<IBranch>;
  try {
    const { id } = await params;
    await connectDB();
    const deletedStory = await story.findByIdAndDelete(id);
    if (!deletedStory) {
      return NextResponse.json({ message: "Story not found" }, { status: 404 });
    }
    const deletedBranches = await branch.deleteMany({ storyId: id });
    if (!deletedBranches) {
      return NextResponse.json({ message: "Branches not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Story deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}
