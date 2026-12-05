import { connection } from "next/server";
export const instant = false;
import { notFound } from "next/navigation";
import Tweet from "@/app/models/Tweet";
import { connectToDatabase } from "@/app/lib/db";
import Link from "next/link";
import { ProfileAvatar } from "@/app/components/ProfileAvatar";
import TweetCard from "@/app/components/TweetCard";
import TweetForm from "@/app/components/TweetForm";
type TweetPageProps = {
  params: Promise<{ id: string }>;
};

export default async function TweetPage({ params }: TweetPageProps) {
  const { id } = await params;
  await connection();
  await connectToDatabase();
  const tweetDoc = await Tweet.findById(id).lean();
  if (!tweetDoc) notFound();

  const tweet = {
    _id: String(tweetDoc._id),
    user: tweetDoc.user,
    content: tweetDoc.content,
    timestamp: tweetDoc.timestamp ?? "",
    upvotes: tweetDoc.upvotes ?? [],
    downvotes: tweetDoc.downvotes ?? [],
  };

  return (
    <main className="mx-auto w-full max-w-2xl">
      <div className="mb-4">
        <Link href="/">← Back</Link>
      </div>
      <div className="mb-8">
        <TweetCard interactive={false} tweet={tweet} />
      </div>
      {/* <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mt-8 mb-4">
        <ProfileAvatar showName={true} name={tweet.user} />
        <p className="text-gray-700 dark:text-gray-300 text-lg">
          {tweet.timestamp}
        </p>
        <p className="text-gray-700 dark:text-gray-300 text-lg">
          <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
            {tweet.content}
          </code>
        </p>
      </div> */}
      <TweetForm />
    </main>
  );
}
