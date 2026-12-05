import { NextResponse } from "next/server";
import { connectToDatabase } from "@/app/lib/db";
import Tweet from "@/app/models/Tweet";

export async function GET() {
  try {
    await connectToDatabase();
    let tweets = await Tweet.find({}).sort({
      createdAt: -1,
    });

    return NextResponse.json(tweets);
  } catch (error) {
    console.error("Error with getting Tweets", error);
  }
  return NextResponse.json({ error: "Server error" }, { status: 500 });
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const newTweet = await Tweet.create({
      user: body.user || "Anonymous",
      content: body.content,
    });
    return NextResponse.json(newTweet, { status: 201 });
  } catch (error) {
    console.error("Error while creating tweet");
    return NextResponse.json(
      { error: "Tweet wasn't created" },
      { status: 500 },
    );
  }
}
