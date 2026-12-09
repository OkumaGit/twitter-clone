import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/app/lib/db";
import Tweet from "@/app/models/Tweet";
import { getSessionUser } from "@/app/lib/jwt";

type RouteContext = {
  params: Promise<{ id: string }>;
};

type VoteType = "up" | "down";

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const body = (await request.json()) as {
      userId?: string;
      voteType?: VoteType;
    };

    const { voteType } = body;

    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const userId = session.username;

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 },
      );
    }

    if (voteType !== "up" && voteType !== "down") {
      return NextResponse.json(
        { error: "voteType must be 'up' or 'down'" },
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

    const hasUpvoted = tweet.upvotes.includes(userId);
    const hasDownvoted = tweet.downvotes.includes(userId);

    let update: Record<string, unknown> = {};

    if (voteType === "up") {
      if (hasUpvoted) {
        update = { $pull: { upvotes: userId } };
      } else {
        update = {
          $addToSet: { upvotes: userId },
          ...(hasDownvoted ? { $pull: { downvotes: userId } } : {}),
        };
      }
    } else {
      if (hasDownvoted) {
        update = { $pull: { downvotes: userId } };
      } else {
        update = {
          $addToSet: { downvotes: userId },
          ...(hasUpvoted ? { $pull: { upvotes: userId } } : {}),
        };
      }
    }

    const updatedTweet = await Tweet.findByIdAndUpdate(id, update, {
      new: true,
    });
    if (!updatedTweet) {
      return NextResponse.json({ error: "Tweet not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        _id: String(updatedTweet._id),
        upvotes: updatedTweet.upvotes,
        downvotes: updatedTweet.downvotes,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error while toggling vote", error);
    return NextResponse.json({ error: "Vote update failed" }, { status: 500 });
  }
}
