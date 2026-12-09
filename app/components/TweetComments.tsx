"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ProfileAvatar } from "./ProfileAvatar";
import { useAuth } from "../context/AuthContext";
import type { IComment } from "../models/Tweet";

export default function TweetComments({
  tweetId,
  initialComments,
}: {
  tweetId: string;
  initialComments: IComment[];
}) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [comments, setComments] = useState<IComment[]>(initialComments);
  const [content, setContent] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isContentEmpty = !content.trim();

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!content.trim()) return;

    setError(null);
    setIsSending(true);

    try {
      const response = await fetch(`/api/tweets/${tweetId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: content.trim() }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data?.error || "Failed to add comment");
        return;
      }

      setComments(data.comments ?? []);
      setContent("");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-white p-4 shadow-sm">
        {loading ? null : user ? (
          <>
            <div className="mb-4 flex items-center gap-3">
              <ProfileAvatar name={user.username} showName={false} />
              <h2 className="text-lg font-semibold">Add a comment</h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <textarea
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder="Write your reply..."
                disabled={isSending}
                required
                className="w-full rounded-lg border border-zinc-300 p-3 outline-none focus:border-sky-500"
              />
              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={isSending || isContentEmpty}
                className="cursor-pointer rounded-lg bg-sky-500 px-4 py-2 text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSending ? "Posting..." : "Reply"}
              </button>
            </form>
          </>
        ) : (
          <p className="text-sm text-zinc-600">
            <Link href="/login" className="font-semibold text-sky-600 hover:underline">
              Sign in
            </Link>{" "}
            to leave a comment.
          </p>
        )}
      </section>

      <section aria-labelledby="tweet-comments" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 id="tweet-comments" className="text-lg font-bold">
            Comments
          </h2>
          <p className="text-sm text-zinc-500">{comments.length}</p>
        </div>

        {comments.length === 0 ? (
          <p className="rounded-lg bg-white p-4 text-sm text-zinc-500 shadow-sm">
            No comments yet. Be the first to reply!
          </p>
        ) : (
          <div className="space-y-3">
            {comments.map((comment, index) => (
              <article
                key={comment._id ?? index}
                className="rounded-lg bg-white p-3 text-zinc-600 shadow-sm"
              >
                <ProfileAvatar showName={true} name={comment.user} />
                <p className="mt-2 text-sm text-zinc-800">{comment.content}</p>
                {comment.createdAt && (
                  <small className="mt-1 block text-zinc-400">
                    {new Date(comment.createdAt).toLocaleString()}
                  </small>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
