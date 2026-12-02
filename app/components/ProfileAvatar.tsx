export function ProfileAvatar({ name }: { name: string }) {
  function getInitials(name: string) {
    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-500 font-semibold text-white"
        aria-label={`${name} avatar`}
      >
        {getInitials(name)}
      </div>
      <h2 className="truncate text-lg font-semibold">{name}</h2>
    </div>
  );
}
