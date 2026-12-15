"use client";
import { useState, useEffect } from "react";
import type { ITweet } from "../models/Tweet";
import Link from "next/link";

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
  }, [query]);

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
        <div className="flex flex-col gap-4 max-w-72 w-full">
          <div className="flex items-center border pl-3 gap-2 bg-white border-gray-500/30 h-12 rounded-md overflow-hidden">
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
          </div>

          <div
            className={`${query.length > 0 ? "block" : "hidden"} py-3 bg-white border border-gray-500/30 rounded-md overflow-hidden`}
          >
            {matchedTweets.map((tweet) => (
              <Link
                onClick={() => {
                  setQuery("");
                }}
                href={`/tweet/${tweet._id}`}
              >
                <p
                  key={tweet._id}
                  className="text-sm text-gray-500 py-1 hover:bg-gray-200/80 cursor-pointer px-4"
                >
                  {tweet.content}
                </p>
              </Link>
            ))}{" "}
            {matchedUsers.map(
              (user) =>
                `author: ${(
                  <Link
                    key={user}
                    onClick={() => {
                      setQuery("");
                    }}
                    href={`/profile/${user}`}
                  >
                    <p className="text-sm text-gray-500 py-1 hover:bg-gray-200/80 cursor-pointer px-4">
                      {user}
                    </p>
                  </Link>
                )}`,
            )}
            {/* <p className="text-sm text-gray-500 py-1 hover:bg-gray-200/80 cursor-pointer px-4">
              India
            </p>
            <p className="text-sm text-gray-500 py-1 hover:bg-gray-200/80 cursor-pointer px-4">
              Indonesia
            </p>
            <p className="text-sm text-gray-500 py-1 hover:bg-gray-200/80 cursor-pointer px-4">
              Iran
            </p>
            <p className="text-sm text-gray-500 py-1 hover:bg-gray-200/80 cursor-pointer px-4">
              Israel
            </p> */}
          </div>
        </div>
        {/* <ul className="flex gap-3">
          <li>
            <a href="" />
            Link
          </li>
          <li>Link</li>
        </ul> */}
        <div className="">
          © {COPYRIGHT_YEAR} Microblog. Built for learning.
        </div>
      </div>
    </footer>
  );
}
