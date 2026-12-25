import { useRouter } from "next/navigation";
import type { ITweet } from "@/app/models/Tweet";

export default function Hashtags({ tweet }: { tweet: ITweet[] }) {
  const router = useRouter();
  //Searching for #hashtags in tweet.content
  const tags = Array.from(
    new Set(
      tweet
        .map((item) => item.content.match(/#[\p{L}\p{N}_]+/gu) ?? [])
        .flat()
        .map((tag) => tag.toLocaleLowerCase()),
    ),
  );

  // Redirecting
  function goToHashtag(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    const tag = event.currentTarget.value;
    router.push(`/hashtags/${encodeURIComponent(tag)}`);
  }

  return (
    <>
      <section aria-labelledby="latest-tweets">
        <div className="flex w-full max-w-2xl justify-between">
          <h2 id="latest-tweets" className="mb-4 text-xl font-bold">
            Latest Tweets
          </h2>
        </div>
      </section>
      <div className="flex w-full align-items: flex-start flex-col border mb-4 pt-3 pl-3 gap-2 bg-white border-gray-500/30  rounded-md ">
        <h2 id="latest-tweets" className="mb-2 text-xl font-bold ">
          Hashtags
        </h2>
        <div id="latest-tweets" className="mb-2 text-xl">
          {tags.map((tag) => (
            <button value={tag} key={tag} type="button" onClick={goToHashtag}>
              <p
                className="hover:bg-sky-100 hover:text-sky-600 transition-colors cursor-pointer "
                key={tag}
              >
                {tag}
              </p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
