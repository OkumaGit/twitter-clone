"use client";
import { useState, useEffect } from "react";
import type { ITweet } from "../models/Tweet";
import Link from "next/link";
import { ProfileAvatar } from "./ProfileAvatar";
import Hashtags from "./Hashtag";

export default function Footer() {
  const [tweets, setTweets] = useState<ITweet[]>([]);
  const COPYRIGHT_YEAR = 2026;
  const [query, setQuery] = useState("");
  // const searchField = document.querySelector("");
  // useEffect(() => {}, [query]);
  useEffect(() => {
    async function getTweets() {
      const res = await fetch("/api/tweets");
      const data: ITweet[] = await res.json();
      setTweets(data);
    }

    getTweets();
  }, []);

  const matchedTweets = query
    ? tweets
        .filter((tweet) => tweet.content.toLowerCase().includes(query))
        .slice(0, 5)
    : [];

  const matchedUsers = query
    ? Array.from(new Set(tweets.map((tweet) => tweet.user)))
        .filter((user) => user.toLowerCase().includes(query))
        .slice(0, 5)
    : [];

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex flex-col max-w-6xl justify-between px-4 py-3">
        <div className="relative flex flex-col gap-4 max-w-72 w-full">
          <div className="flex items-center border mb-4 pl-3 gap-2 bg-white border-gray-500/30 h-12 rounded-md overflow-hidden">
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="m15.75 15.75-3.262-3.262M14.25 8.25a6 6 0 1 1-12 0 6 6 0 0 1 12 0"
                stroke="#6B7280"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <input
              value={query}
              onChange={(e) =>
                setQuery(
                  e.target.value.trim().length > 0
                    ? e.target.value.trim().toLowerCase()
                    : "",
                )
              }
              type="text"
              placeholder="Search tweet or author"
              className="w-full h-full outline-none text-gray-500 placeholder-gray-500 text-sm"
            />
            {query.length > 0 ? (
              <button
                className="pr-3"
                type="button"
                onClick={() => setQuery("")}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            ) : null}
          </div>

          <div
            className={`${query.length > 0 ? "block" : "hidden"} absolute left-0 right-0 top-full z-20 mt-1 shadow-lg py-3 bg-white border border-gray-500/30 rounded-md overflow-hidden`}
          >
            {matchedTweets.map((tweet) => (
              <Link
                key={tweet._id}
                onClick={() => {
                  setQuery("");
                }}
                href={`/tweet/${tweet._id}`}
              >
                <p className="text-sm text-gray-500 py-2 hover:bg-gray-200/80 cursor-pointer px-4">
                  {tweet.content}
                </p>
              </Link>
            ))}{" "}
            {matchedUsers.map((user) => (
              <Link
                key={user}
                onClick={() => {
                  setQuery("");
                }}
                href={`/profile/${user}`}
              >
                <div className="text-sm text-gray-500 py-2 hover:bg-gray-200/80 cursor-pointer px-4">
                  <ProfileAvatar showName={true} name={user} />
                </div>
              </Link>
            ))}
          </div>
        </div>
        {/* <ul className="flex gap-3">
          <li>
            <a href="" />
            Link
          </li>
          <li>Link</li>
        </ul> */}
        <Hashtags tweet={tweets} />
        <div className="">
          © {COPYRIGHT_YEAR} Microblog. Built for learning.
        </div>
      </div>
    </footer>
  );
}
