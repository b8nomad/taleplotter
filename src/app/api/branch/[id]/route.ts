"use server";
import { NextRequest, NextResponse } from "next/server";
import { Model } from "mongoose";
import Branch, { IBranch } from "@/lib/models/branch";
import { connectDB } from "@/lib/mongoose";

export async function DELETE(req: NextRequest, { params }) {
  const branch = Branch as Model<IBranch>;
  try {
    const { id } = params;

    await connectDB();
    async function deleteBranchRecursively(branchId: string) {
      const targetBranch = await branch.findById(branchId).populate("branches").exec();

      if (!targetBranch) {
        return NextResponse.json({ message: "Branch not found" }, { status: 404 });
      }

      for (const childBranchId of targetBranch.branches) {
        await deleteBranchRecursively(childBranchId);
      }

      await branch.findByIdAndDelete(branchId);
    }

    await deleteBranchRecursively(id);

    return NextResponse.json({ message: "Branch deleted successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Internal server error", error: error.message }, { status: 500 });
  }
}
