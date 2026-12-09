"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import TweetCard from "../../components/TweetCard";
import { ProfileAvatar } from "@/app/components/ProfileAvatar";
import type { ITweet } from "../../models/Tweet";

function UserProfileContent() {
  const params = useParams<{ id: string }>();
  const username = params?.id ? decodeURIComponent(params.id) : "";
  const [tweets, setTweets] = useState<ITweet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) return;

    async function fetchTweets() {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/tweets?user=${encodeURIComponent(username)}`,
        );
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error ?? `HTTP ${res.status}`);
        }
        const data: ITweet[] = await res.json();
        setTweets(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchTweets();
  }, [username]);

  if (loading) {
    return <p className="text-zinc-500">Loading profile...</p>;
  }

  return (
    <div>
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <main className="mx-auto w-full max-w-2xl">
          <div className="mb-4">
            <Link href="/">← Back</Link>
          </div>
          <section className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <ProfileAvatar showName={true} name={username} />
            <p>posts: {tweets.length}</p>
          </section>
          <section aria-labelledby="user-tweets">
            <div className="flex w-full max-w-2xl justify-between">
              <h2 id="user-tweets" className="mb-4 text-xl font-bold">
                User Tweets
              </h2>
              <p>{tweets.length}</p>
            </div>
            {tweets.length === 0 ? (
              <p className="rounded-lg bg-white p-4 text-sm text-zinc-500 shadow-sm">
                No tweets yet.
              </p>
            ) : (
              <div className="space-y-4">
                {tweets.map((tweet) => (
                  <div key={tweet._id}>
                    <Link href={`/tweet/${tweet._id}`}>
                      <TweetCard interactive={true} tweet={tweet} />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default function UserProfilePage() {
  return (
    <Suspense fallback={<p className="text-zinc-500">Loading profile...</p>}>
      <UserProfileContent />
    </Suspense>
  );
}
