"use client";
import { useState, useEffect } from "react";

export default function Footer() {
  const COPYRIGHT_YEAR = 2026;
  const [isTyped, setIsTyped] = useState(false);
  // const searchField = document.querySelector("");
  useEffect(() => {}, [isTyped]);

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
                stroke-width="1.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <input
              onChange={(e) => setIsTyped(e.target.value.trim().length > 0)}
              type="text"
              placeholder="Search tweet or author"
              className="w-full h-full outline-none text-gray-500 placeholder-gray-500 text-sm"
            />
          </div>

          <div
            className={`${isTyped ? "block" : "hidden"} py-3 bg-white border border-gray-500/30 rounded-md overflow-hidden`}
          >
            <p className="text-sm text-gray-500 py-1 hover:bg-gray-200/80 cursor-pointer px-4">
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
            </p>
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
