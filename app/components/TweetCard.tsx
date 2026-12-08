"use client";
import { useState } from "react";
import { ProfileAvatar } from "./ProfileAvatar";
import type { ITweet } from "../models/Tweet";
import { useAuth } from "../context/AuthContext";

export default function TweetCard({
  tweet,
  interactive = false,
}: {
  tweet: ITweet;
  interactive?: boolean;
}) {
  const [upvotes, setUpvotes] = useState<string[]>(tweet.upvotes ?? []);
  const [downvotes, setDownvotes] = useState<string[]>(tweet.downvotes ?? []);
  const { user } = useAuth();
  const hasUpvoted = Boolean(user && upvotes.includes(user.username)); //Change to real user
  const hasDownvoted = Boolean(user && downvotes.includes(user.username)); //Change to real user

  async function sendVote(voteType: "up" | "down") {
    const res = await fetch(`/api/tweets/${tweet._id}/vote`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user?.username, voteType }),
    });

    if (!res.ok) {
      throw new Error("Vote request failed");
    }

    const data = await res.json();
    setUpvotes(data.upvotes ?? []);
    setDownvotes(data.downvotes ?? []);
  }

  async function toggleLike(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    try {
      await sendVote("up");
    } catch (error) {
      console.error(error);
    }
  }

  async function toggleDownvote(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    try {
      await sendVote("down");
    } catch (error) {
      console.error(error);
    }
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
            <path d="M12 19V5" />
            <path d="M6 11l6-6 6 6" />
          </svg>
          <span>{upvotes.length}</span>
        </button>
        <button
          type="button"
          onClick={toggleDownvote}
          aria-pressed={hasDownvoted}
          aria-label={hasDownvoted ? "Remove downvote" : "Downvote tweet"}
          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-sm transition ${
            hasDownvoted
              ? "border-red-300 bg-red-50 text-red-600"
              : "border-zinc-300 text-zinc-600 hover:bg-zinc-100"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={hasDownvoted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
            aria-hidden="true"
          >
            {/* Arrow down icon */}
            <path d="M12 5v14" />
            <path d="M6 13l6 6 6-6" />
          </svg>
          <span>{downvotes.length}</span>
        </button>
      </div>
    </article>
  );
}
