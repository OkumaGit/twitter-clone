export const instant = false;
import { notFound } from "next/navigation";
import Tweet from "@/app/models/Tweet";
import { connectToDatabase } from "@/app/lib/db";
import Link from "next/link";
import { ProfileAvatar } from "@/app/components/ProfileAvatar";
import TweetForm from "@/app/components/TweetForm";
type TweetPageProps = {
  params: Promise<{ id: string }>;
};

export default async function TweetPage({ params }: TweetPageProps) {
  const { id } = await params;
  await connectToDatabase();
  const tweet = await Tweet.findById(id);
  console.log("tweet: ", tweet);

  if (!tweet) notFound();
  return (
    <main className="mx-auto w-full max-w-2xl">
      <Link href="/">← Back</Link>
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mt-8 mb-4">
        <ProfileAvatar name={tweet.user} />
        <p className="text-gray-700 dark:text-gray-300 text-lg">
          {tweet.timestamp}
        </p>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Tweet Page
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-lg">ID: {id}</p>
        <p className="text-gray-700 dark:text-gray-300 text-lg">
          <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
            {tweet.content}
          </code>
        </p>
      </div>
      <TweetForm />
    </main>
  );
}
