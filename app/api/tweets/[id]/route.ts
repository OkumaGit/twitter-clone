import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { getSessionUser } from "@/app/lib/jwt";
import { connectToDatabase } from "@/app/lib/db";

import Tweet from "@/app/models/Tweet";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: "Not allowed" }, { status: 401 });
    }
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "invalid id" }, { status: 400 });
    }
    await connectToDatabase();
    const tweet = await Tweet.findById(id);
    if (!tweet) {
      return NextResponse.json({ error: "No tweet" }, { status: 404 });
    }
    if (tweet.user !== session.username) {
      return NextResponse.json({ error: "Not allowed" }, { status: 403 });
    }
    await tweet.deleteOne();
    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    console.error("Error deleting tweet", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
