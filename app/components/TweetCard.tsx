"use client";
import { useState } from "react";
import { CURRENT_USER_ID } from "../lib/auth";
import { ProfileAvatar } from "./ProfileAvatar";

type Tweet = {
  _id: string;
  user: string;
  content: string;
  timestamp: string;
  interactive?: boolean;
  upvotes?: string[];
};

export default function TweetCard({
  tweet,
  interactive = false,
}: {
  tweet: Tweet;
  interactive?: boolean;
}) {
  const [upvotes, setUpvotes] = useState<string[]>(tweet.upvotes ?? []);
  const hasUpvoted = upvotes.includes(CURRENT_USER_ID);

  function toggleLike(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    setUpvotes((prev) =>
      prev.includes(CURRENT_USER_ID)
        ? prev.filter((id) => id !== CURRENT_USER_ID)
        : [...prev, CURRENT_USER_ID],
    );
  }

  return (
    <article
      className={`w-full rounded border border-zinc-200 bg-white p-3 shadow-sm ${interactive ? "hover:bg-sky-100 transition-colors" : ""}`}
    >
      <ProfileAvatar showName={true} name={tweet.user} />
      {/* <small className="font-semibold">{tweet._id}</small> */}
      <p className="mt-1 text-sm">{tweet.content}</p>
      <small className="mt-2 block text-zinc-500">{tweet.timestamp}</small>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleLike}
          aria-pressed={hasUpvoted}
          aria-label={hasUpvoted ? "Unlike tweet" : "Like tweet"}
          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-sm transition ${
            hasUpvoted
              ? "border-blue-300 bg-blue-50 text-blue-600"
              : "border-zinc-300 text-zinc-600 hover:bg-zinc-100"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={hasUpvoted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 21s-6.7-4.3-9.2-8A5.5 5.5 0 0 1 12 5.6 5.5 5.5 0 0 1 21.2 13c-2.5 3.7-9.2 8-9.2 8z" />
          </svg>
          <span>{upvotes.length}</span>
        </button>
      </div>
    </article>
  );
}
