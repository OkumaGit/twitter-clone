export function ProfileAvatar({
  name,
  showName,
}: {
  name: string;
  showName: boolean;
}) {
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
    <div className="flex min-w-0 items-center gap-2">
      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500 font-semibold text-white"
        aria-label={`${name} avatar`}
      >
        {getInitials(name)}
      </div>
      {}
      {showName ? (
        <h2 className="truncate text-lg font-semibold group-hover:text-sky-600">
          {name}
        </h2>
      ) : null}
    </div>
  );
}
