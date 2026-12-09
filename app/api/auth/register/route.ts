import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/app/lib/db";
import User from "@/app/models/User";
import { NextResponse } from "next/server";
import { signAuthToken, AUTH_COOKIE_NAME } from "@/app/lib/jwt";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 },
      );
    }

    await connectToDatabase();

    const existing = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });
    //Check if already exist
    if (existing) {
      return NextResponse.json({ error: "already exists" }, { status: 409 });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
    });
    const token = await signAuthToken({
      userId: String(user._id),
      username: user.username,
    });
    const response = NextResponse.json(
      { user: { userId: String(user._id), username: user.username } },
      { status: 201 },
    );
    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
