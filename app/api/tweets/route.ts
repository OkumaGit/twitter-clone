import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/db";
import Tweet from "@/app/models/Tweet";
import { getSessionUser } from "@/app/lib/jwt";

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const userFilter = searchParams.get("user");
    const query = userFilter ? { user: userFilter } : {};
    const tweets = await Tweet.find(query).sort({ createdAt: -1 });
    return NextResponse.json(tweets);
  } catch (error) {
    console.error("Error with getting Tweets", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await connectToDatabase();
    const body = await request.json();
    if (typeof body.content !== "string" || body.content.trim() === "") {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 },
      );
    }
    const newTweet = await Tweet.create({
      user: body.user || "Anonymous",
      content: body.content,
    });
    return NextResponse.json(newTweet, { status: 201 });
  } catch (error) {
    console.error("Error while creating tweet", error);
    return NextResponse.json(
      { error: "Tweet wasn't created" },
      { status: 500 },
    );
  }
}
