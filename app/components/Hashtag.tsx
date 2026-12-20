import type { ITweet } from "../models/Tweet";

export default function Hashtags({ tweet }: { tweet: ITweet[] }) {
  const tags = Array.from(
    new Set(
      tweet
        .map((item) => item.content.match(/#[\p{L}\p{N}_]+/gu) ?? [])
        .flat()
        .map((tag) => tag.toLocaleLowerCase()),
    ),
  );

  return (
    <div className="flex w-full align-items: flex-start flex-col border mb-4 pt-3 pl-3 gap-2 bg-white border-gray-500/30  rounded-md ">
      <h2 id="latest-tweets" className="mb-2 text-xl font-bold">
        Hashtags
      </h2>
      <p id="latest-tweets" className="mb-2 text-xl ">
        {tags.map((tag) => (
          <p key={tag}>{tag}</p>
        ))}
      </p>
    </div>
  );
}
