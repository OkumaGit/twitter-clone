"use client";
import { useState } from "react";
import { ProfileAvatar } from "./ProfileAvatar";
import type { ITweet } from "../models/Tweet";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

function timeAgo(date?: string | Date) {
  if (!date) return "Just now";
  const mins = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  return hours < 24 ? `${hours} h ago` : `${Math.floor(hours / 24)} d ago`;
}

export default function TweetCard({
  tweet,
  interactive = false,
}: {
  tweet: ITweet;
  interactive?: boolean;
}) {
  const [upvotes, setUpvotes] = useState<string[]>(tweet.upvotes ?? []);
  const [downvotes, setDownvotes] = useState<string[]>(tweet.downvotes ?? []);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { user } = useAuth();
  const hasUpvoted = Boolean(user && upvotes.includes(user.username)); //Change to real user
  const hasDownvoted = Boolean(user && downvotes.includes(user.username)); //Change to real user
  const commentsCount = tweet.comments?.length ?? 0;
  const router = useRouter();
  async function sendVote(voteType: "up" | "down") {
    const res = await fetch(`/api/tweets/${tweet._id}/vote`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user?.username, voteType }),
    });

    if (!user) {
      router.push("/login");
    } else if (!res.ok) {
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

  function goToProfile(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    router.push(`/profile/${encodeURIComponent(tweet.user)}`);
  }

  function openDeleteModal(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDeleteModalOpen(true);
  }

  function closeDeleteModal(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    if (!isDeleting) {
      setIsDeleteModalOpen(false);
    }
  }

  async function confirmDelete(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/tweets/${tweet._id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete tweet");
      }

      if (!interactive) {
        router.push("/");
        router.refresh();
      } else {
        window.location.reload();
      }
    } catch (error) {
      console.error(error);
      setIsDeleting(false);
    }
  }

  return (
    <>
      <article
        className={`w-full rounded border-zinc-300 text-zinc-600 bg-white p-3 shadow-sm ${interactive ? "hover:bg-sky-100 transition-colors" : ""}`}
      >
        <div className="flex w-full justify-between">
          <button
            type="button"
            onClick={goToProfile}
            className="group cursor-pointer text-left"
          >
            <ProfileAvatar showName={true} name={tweet.user} />
          </button>

          {user?.username === tweet.user && (
            <button
              type="button"
              onClick={openDeleteModal}
              aria-label="Delete"
              className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-sm transition border-zinc-300 text-zinc-600 hover:bg-zinc-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                <line x1="10" x2="10" y1="11" y2="17" />
                <line x1="14" x2="14" y1="11" y2="17" />
              </svg>
            </button>
          )}
        </div>

        <p className="mt-1 text-sm">{tweet.content}</p>
        <small className="mt-2 block text-zinc-500">
          {timeAgo(tweet.createdAt)}
        </small>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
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
          {commentsCount > 0 && (
            <span
              className="inline-flex items-center gap-1 rounded-md border border-sky-300 bg-sky-50 px-2 py-1 text-sm text-sky-600"
              aria-label={`${commentsCount} comments`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>{commentsCount}</span>
            </span>
          )}
        </div>
      </article>

      {isDeleteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={closeDeleteModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`delete-tweet-title-${tweet._id}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="w-full max-w-sm rounded-xl bg-white p-6 shadow-lg dark:bg-zinc-900"
          >
            <h3
              id={`delete-tweet-title-${tweet._id}`}
              className="text-lg font-bold text-zinc-900 dark:text-zinc-100"
            >
              Delete tweet?
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Are you sure you want to delete this tweet? This action cannot be
              undone.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="cursor-pointer rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
