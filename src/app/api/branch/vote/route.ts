"use server";
import { NextRequest, NextResponse } from "next/server";

import { Model } from "mongoose";
import Branch, { IBranch } from "@/lib/models/branch";

import { connectDB } from "@/lib/mongoose";

export async function POST(req: NextRequest) {
  await connectDB();
  const { branchId, userId } = await req.json();

  const branch = Branch as Model<IBranch>;

  try {
    const reqBranch = await branch.findById(branchId);
    if (!reqBranch) {
      return NextResponse.json({ message: "Branch not found" }, { status: 404 });
    }

    if (reqBranch.votes.includes(userId)) {
      await branch.findByIdAndUpdate(branchId, {
        $pull: { votes: userId },
      });
      return NextResponse.json({ message: "Vote removed", votes: reqBranch.votes.length - 1 });
    } else {
      await branch.findByIdAndUpdate(branchId, {
        $push: { votes: userId },
      });
      return NextResponse.json({ message: "Vote added", votes: reqBranch.votes.length + 1 });
    }
  } catch (error) {
    console.error("Error handling vote:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
