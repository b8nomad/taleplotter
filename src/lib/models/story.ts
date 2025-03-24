import mongoose, { Document, Schema } from "mongoose";

export interface IStory extends Document {
  _id: string;
  author: string;
  title: string;
  genre: string;
  description: string;
  image: string;
  rootBranch: string;
  views: number;
  votes: [string];
  createdAt: Date;
}

const StorySchema: Schema = new Schema({
  _id: { type: String, unique: true, required: true },
  author: { type: String, required: true },
  title: { type: String, required: true },
  genre: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: "images/storyPlaceholder.jpg", required: true },
  rootBranch: { type: String },
  votes: { type: [String], default: [], required: true },
  views: { type: Number, default: 0, required: true },
  branches: { type: [String], default: [], required: true },
  createdAt: { type: Date, default: Date.now(), required: true },
});

const Story = mongoose.models.Story || mongoose.model<IStory>("Story", StorySchema);
export default Story;
