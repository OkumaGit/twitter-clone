import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/db";
import Tweet from "@/app/models/Tweet";
import mongoose from "mongoose";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const { userId } = await request.json();

    if (!userId || typeof userId !== "string") {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 },
      );
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid tweet id" }, { status: 400 });
    }

    await connectToDatabase();
    const tweet = await Tweet.findById(id);
    if (!tweet) {
      return NextResponse.json({ error: "Tweet not found" }, { status: 404 });
    }
    const hasUpvoted = tweet.upvotes.oncludes(userId);
    const updatedTweet = tweet.upvotes.findByIdAndUpdate(
      id,
      hasUpvoted
        ? { $pull: { upvotes: userId } }
        : { $addToSet: { upvotes: userId } },
      { new: true },
    );

    return NextResponse.json(tweet, { status: 201 });
  } catch (error) {
    console.error("Error while like", error);
    return NextResponse.json(
      { error: "Like wasn't added or removed" },
      { status: 500 },
    );
  }
}
// export async function PATCH(request: Request) {
//   try {
//     await connectToDatabase();
//     const body = await request.json();
//     const newTweet = await Tweet.create({
//       user: body.user || "Anonymous",
//       content: body.content,
//     });
//     return NextResponse.json(newTweet, { status: 201 });
//   } catch (error) {
//     console.error("Error while creating tweet");
//     return NextResponse.json(
//       { error: "Tweet wasn't created" },
//       { status: 500 },
//     );
//   }
// }
