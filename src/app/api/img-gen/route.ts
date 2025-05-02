"use server";
import { NextRequest, NextResponse } from "next/server";

import imageGen from "@/lib/imageGen";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt } = body;
    if (!prompt) {
      return NextResponse.json({ message: "Prompt is required" }, { status: 400 });
    }
    const imageUrl = await imageGen({ prompt, imageType: "story" });

    return NextResponse.json(
      {
        message: "Image Created!",
        data: { imageUrl },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
