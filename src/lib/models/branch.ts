import mongoose, { Document, Schema } from "mongoose";

export interface IBranch extends Document {
  _id: string;
  storyId: string;
  author: string;
  content: string;
  image: string;
  votes: [string];
  branches: [string];
  createdAt: Date;
}

const BranchSchema: Schema = new Schema({
  _id: { type: String, required: true },
  storyId: { type: String, required: true },
  author: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String, default: "images/storyPlaceholder.jpg", required: true },
  branches: { type: [String], default: [], required: true },
  votes: { type: [String], default: [], required: true },
  createdAt: { type: Date, default: Date.now(), required: true },
});

const Branch = mongoose.models.Branch || mongoose.model<IBranch>("Branch", BranchSchema);
export default Branch;
