"use server";
import { NextResponse } from "next/server";

import Branch from "@/lib/models/branch";
import Story from "@/lib/models/story";

import { clerkClient } from "@clerk/nextjs/server";

import { connectDB } from "@/lib/mongoose";

export async function GET() {
  const clerk = await clerkClient();

  try {
    await connectDB();
    const usersCount = await clerk.users.getCount();
    const storyCount = await Story.countDocuments();
    const branchCount = await Branch.countDocuments();

    return NextResponse.json({
      success: true,
      data: {
        stories: storyCount,
        branches: branchCount,
        storytellers: usersCount,
      },
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch stats",
      },
      { status: 500 }
    );
  }
}
