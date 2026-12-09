import { connection } from "next/server";
export const instant = false;
import mongoose from "mongoose";
import { notFound } from "next/navigation";
import Tweet, { type IComment } from "@/app/models/Tweet";
import { connectToDatabase } from "@/app/lib/db";
import Link from "next/link";
import TweetCard from "@/app/components/TweetCard";
import TweetComments from "@/app/components/TweetComments";
type TweetPageProps = {
  params: Promise<{ id: string }>;
};

export default async function TweetPage({ params }: TweetPageProps) {
  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    notFound();
  }
  await connection();
  await connectToDatabase();
  const tweetDoc = await Tweet.findById(id).lean();
  if (!tweetDoc) notFound();

  const comments = (tweetDoc.comments ?? []).map((comment: IComment) => ({
    _id: String(comment._id),
    user: comment.user,
    content: comment.content,
    createdAt: comment.createdAt
      ? new Date(comment.createdAt).toISOString()
      : "",
  }));

  const tweet = {
    _id: String(tweetDoc._id),
    user: tweetDoc.user,
    content: tweetDoc.content,
    timestamp: tweetDoc.timestamp ?? "",
    upvotes: tweetDoc.upvotes ?? [],
    downvotes: tweetDoc.downvotes ?? [],
    comments,
    createdAt: tweetDoc.createdAt,
  };

  return (
    <main className="mx-auto w-full max-w-2xl">
      <div className="mb-4">
        <Link href="/">← Back</Link>
      </div>
      <div className="mb-8">
        <TweetCard interactive={false} tweet={tweet} />
      </div>
      <TweetComments tweetId={tweet._id} initialComments={comments} />
    </main>
  );
}
