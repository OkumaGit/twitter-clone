"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Header from "./Header";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function SideBar() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  async function handleLogout() {
    await logout();
    router.push("/login");
    router.refresh();
  }

  function getInitials(name: string) {
    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }

  const userName = user?.username ?? "Guest";
  const links = [
    { label: "Main", href: "/" },
    { label: "Profile", href: "/profile" },
    { label: "Notifications", href: "/notifications" },
    { label: "Settings", href: "/settings" },
  ];
  return (
    <aside className="sticky pb-6 top-0 flex flex-col h-screen w-56 shrink-0 self-start">
      <Header />
      <div className="flex flex-1 flex-col justify-between">
        <nav className="space-y-2" aria-label="Main nav">
          {links.map((link) => {
            const active = pathname === link.href;
            const isNotifications = link.href === "/notifications";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between w-full rounded-xl px-4 py-3 text-left text-sm transition ${
                  active
                    ? "bg-blue-600 font-semibold text-white shadow-sm"
                    : "font-medium text-zinc-600 hover:bg-white hover:text-zinc-900 hover:shadow-sm"
                }`}
              >
                {link.label}
                {isNotifications ? (
                  <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs font-semibold text-white">
                    3
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-500 font-semibold text-white"
              aria-label={`${userName} avatar`}
            >
              {getInitials(userName)}
            </div>
            <h2 className="truncate text-lg font-semibold">{userName}</h2>
          </div>
          {loading ? null : user ? (
            <button
              onClick={handleLogout}
              type="button"
              aria-label="Log out"
              title="Log out"
              className="shrink-0 cursor-pointer rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-200/70 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" x2="9" y1="12" y2="12" />
              </svg>
            </button>
          ) : (
            <Link
              className="block rounded-xl px-4 py-3 text-right text-sm transition hover:bg-white hover:text-zinc-900 hover:shadow-sm"
              href="/login"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
}
