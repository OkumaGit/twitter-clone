"use client";

import { useState, useEffect } from "react";
import { ITweet } from "@/app/models/Tweet";

export default function HashtagPage() {
  const [tweets, setTweets] = useState<ITweet[]>([]);

  useEffect(() => {
    async function fetchTweets() {
      const res = await fetch("/api/tweets");
      const data: ITweet[] = await res.json();
      setTweets(data);
      console.log("body in hastag: ", tweets);
    }
    fetchTweets();
  }, []);
  return (
    <div>
      {tweets.map((tweet) => (
        <p>{tweet.content}</p>
      ))}
    </div>
  );
}

//   const [query, setQuery] = useState("");
//   useEffect(() => {
//     async function getTweets() {
//       const res = await fetch("/api/tweets");
//       const data: ITweet[] = await res.json();
//       setTweets(data);
//     }

//     getTweets();
//   }, []);

//   const matchedTweets = query
//     ? tweets
//         .filter((tweet) => tweet.content.toLowerCase().includes(query))
//         .slice(0, 5)
//     : [];

// {
//   matchedTweets.map((tweet) => (
//     <Link
//       key={tweet._id}
//       onClick={() => {
//         setQuery("");
//       }}
//       href={`/tweet/${tweet._id}`}
//     >
//       <p className="text-sm text-gray-500 py-2 hover:bg-gray-200/80 cursor-pointer px-4">
//         {tweet.content}
//       </p>
//     </Link>
//   ));
// }
