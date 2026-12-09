import mongoose, { Schema, models, model } from "mongoose";

export interface IComment {
  _id?: string;
  user: string;
  content: string;
  createdAt?: string | Date;
}

export interface ITweet {
  _id: string;
  interactive?: boolean;
  createdAt?: Date;
  user: string;
  content: string;
  timestamp?: string;
  upvotes: string[];
  downvotes: string[];
  comments?: IComment[];
}

const CommentSchema = new Schema<IComment>(
  {
    user: { type: String, required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true },
);

const TweetSchema = new Schema<ITweet>(
  {
    user: { type: String, required: true },
    content: { type: String, required: true },
    timestamp: { type: String, default: "Just now" },
    upvotes: { type: [String], default: [] },
    downvotes: { type: [String], default: [] },
    comments: { type: [CommentSchema], default: [] },
  },
  { timestamps: true },
);

const Tweet = models.Tweet || model<ITweet>("Tweet", TweetSchema);

export default Tweet;
