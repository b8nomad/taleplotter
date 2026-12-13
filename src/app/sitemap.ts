import type { MetadataRoute } from "next";
import { Model } from "mongoose";
import Story, { IStory } from "@/lib/models/story";
import { connectDB } from "@/lib/mongoose";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const publicPages = ["/", "/about", "/contact", "/privacy", "/explore"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connectDB();
  const story = Story as Model<IStory>;
  const stories = await story.find({}, "_id createdAt").lean();

  const pages: MetadataRoute.Sitemap = publicPages.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
  }));

  const storyPages: MetadataRoute.Sitemap = stories.map((story) => ({
    url: new URL(`/explore/${encodeURIComponent(story._id)}`, SITE_URL).toString(),
    lastModified: story.createdAt,
  }));

  return [...pages, ...storyPages];
}
