"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import TweetCard from "../components/TweetCard";
import { ProfileAvatar } from "@/app/components/ProfileAvatar";
import { ITweet } from "../models/Tweet";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, loading } = useAuth();
  const [tweets, setTweets] = useState<ITweet[]>([]);

  useEffect(() => {
    if (loading || !user) return;

    async function fetchTweets() {
      try {
        const res = await fetch(
          `/api/tweets?user=${encodeURIComponent(user!.username)}`,
        );
        if (!res.ok) {
          const body = await res.json();
          throw new Error(body.error ?? `HTTP ${res.status}`);
        }
        const data: ITweet[] = await res.json();
        setTweets(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchTweets();
  }, [user, loading]);

  if (loading || !user) {
    return <p className="text-zinc-500">Loading profile...</p>;
  }

  return (
    <div>
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <main className="mx-auto w-full max-w-2xl">
          <section className="mb-6 rounded-lg bg-white p-4 shadow-sm">
            <ProfileAvatar showName={true} name={user.username} />
            <p>posts: {tweets.length}</p>
          </section>
          <section aria-labelledby="latest-tweets">
            <div className="flex w-full max-w-2xl justify-between">
              <h2 id="latest-tweets" className="mb-4 text-xl font-bold">
                User Tweets
              </h2>
              <p>{tweets.length}</p>
            </div>
            <div className="space-y-4">
              {tweets.map((tweet) => (
                <div key={tweet._id}>
                  <Link key={tweet._id} href={`/tweet/${tweet._id}`}>
                    <TweetCard interactive={true} tweet={tweet} />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
  //
}
