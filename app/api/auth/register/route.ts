import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/app/lib/db";
import User from "@/app/models/User";
import { NextResponse } from "next/server";
import { signAuthToken } from "@/app/lib/jwt";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = body.email;
    const username = body.username;
    const password = body.password;
    if (
      typeof username !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();

    if (!normalizedUsername || !normalizedEmail || password.length < 6) {
      return NextResponse.json(
        { error: "Username, email and password (min 6 chars) are required" },
        { status: 400 },
      );
    }

    if (username || email || typeof username === "string") {
    }
    await connectToDatabase();

    const existing = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });
    if (existing) {
      return NextResponse.json({ error: "already exists" }, { status: 409 });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
    });
    signAuthToken(user);
  } catch (error) {
    console.error(error);
  }
}
