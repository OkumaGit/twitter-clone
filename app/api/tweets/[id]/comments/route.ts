import mongoose from "mongoose";
import { NextResponse, type NextRequest } from "next/server";
import { connectToDatabase } from "@/app/lib/db";
import { getSessionUser } from "@/app/lib/jwt";
import Tweet, { type IComment } from "@/app/models/Tweet";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid tweet id" }, { status: 400 });
    }

    const body = (await request.json()) as { content?: unknown };
    if (typeof body.content !== "string" || body.content.trim() === "") {
      return NextResponse.json(
        { error: "Comment content is required" },
        { status: 400 },
      );
    }

    await connectToDatabase();

    const updatedTweet = await Tweet.findByIdAndUpdate(
      id,
      {
        $push: {
          comments: {
            user: session.username,
            content: body.content.trim(),
          },
        },
      },
      { new: true },
    );

    if (!updatedTweet) {
      return NextResponse.json({ error: "Tweet not found" }, { status: 404 });
    }

    const comments = (updatedTweet.comments ?? []).map((comment: IComment) => ({
      _id: String(comment._id),
      user: comment.user,
      content: comment.content,
      createdAt: comment.createdAt
        ? new Date(comment.createdAt).toISOString()
        : "",
    }));

    return NextResponse.json({ comments }, { status: 201 });
  } catch (error) {
    console.error("Error adding comment", error);
    return NextResponse.json(
      { error: "Failed to add comment" },
      { status: 500 },
    );
  }
}
