"use client";

import Link from "next/link";
import { useState } from "react";
import type { SubmitEvent } from "react";
import { ProfileAvatar } from "./ProfileAvatar";
import { useAuth } from "../context/AuthContext";

export default function TweetForm() {
  const [content, setContent] = useState("");

  const [isSending, setIsSending] = useState(false);
  const isContentEmpty = !content.trim();

  const { user, loading } = useAuth();

  async function submitTweet(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!content.trim()) return;

    setIsSending(true);

    try {
      const response = await fetch("/api/tweets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: content.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Tweet wasn't created");
      }

      setContent("");
      window.location.reload();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSending(false);
    }
  }

  if (loading) {
    return null;
  }

  if (!user) {
    return (
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-zinc-600">
          Sign in to share what&apos;s new.
        </p>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="rounded-lg bg-sky-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-sky-600"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
          >
            Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 flex items-center gap-3">
        <ProfileAvatar name={user.username} showName={false} />
        <h2 className="text-lg font-semibold">What&apos;s new?</h2>
      </div>
      <form onSubmit={submitTweet} className="space-y-3">
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="What's happening?"
          disabled={isSending}
          required
          className="w-full rounded-lg border p-3"
        />
        <button
          type="submit"
          disabled={isSending || isContentEmpty}
          className="rounded-lg bg-sky-500 px-4 py-2 text-white disabled:opacity-50"
        >
          {isSending ? "Publishing..." : "Publish"}
        </button>
      </form>
    </>
  );
}
