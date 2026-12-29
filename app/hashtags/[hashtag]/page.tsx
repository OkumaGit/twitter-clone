"use client";

import { Suspense, useState, useEffect } from "react";
import type { ITweet } from "@/app/models/Tweet";
import { useParams } from "next/navigation";
import TweetCard from "@/app/components/TweetCard";
import Link from "next/link";

function HashtagContent() {
  const [tweets, setTweets] = useState<ITweet[]>([]);
  const params = useParams<{ hashtag: string }>();
  const hashtag = params?.hashtag ? decodeURIComponent(params.hashtag) : "";

  useEffect(() => {
    async function fetchTweets() {
      const res = await fetch("/api/tweets");
      if (!res.ok) return;
      const data: ITweet[] = await res.json();
      if (Array.isArray(data)) {
        setTweets(data);
      }
      console.log("body in hastag: ", tweets);
    }
    fetchTweets();
  }, []);

  const matchedTweets = hashtag
    ? tweets
        .filter((tweet) => tweet.content.toLowerCase().includes(hashtag))
        .slice(0, 5)
    : [];
  matchedTweets.map((tweet) => tweet.content);

  return (
    <div>
      <div className="flex w-full max-w-2xl justify-between">
        <h2 id="latest-tweets" className="mb-4 text-xl font-bold">
          {hashtag}
        </h2>
        <p className="tweetLength">{tweets.length}</p>
      </div>
      <div className="space-y-4 ">
        {matchedTweets.map((item) => (
          <Link key={item._id} href={`/tweet/${item._id}`}>
            <TweetCard interactive={true} tweet={item} />
          </Link>
        ))}
      </div>
      {/* <div className="space-y-4">
          {tweets.map((tweet) => (
            <div key={tweet._id}>
              <Link key={tweet._id} href={`/tweet/${tweet._id}`}>
                <TweetCard interactive={true} tweet={tweet} />
              </Link>
            </div>
          ))}
        </div> */}
    </div>
  );
}

export default function HashtagPage() {
  {
    return (
      <Suspense fallback={<p className="text-zinc-500">Loading...</p>}>
        <HashtagContent />
      </Suspense>
    );
  }
}
