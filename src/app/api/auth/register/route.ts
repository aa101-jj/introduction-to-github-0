import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function POST(request: Request) {
  try {
    await connectDB();
    const { username, email, password } = await request.json();

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return NextResponse.json({ error: "User or Email already exists" }, { status: 400 });
    }

    const newUser = new User({
      username,
      email,
      password, // Note: In production, hash this password!
    });

    await newUser.save();

    return NextResponse.json({ message: "Registration Successful!", userId: newUser._id }, { status: 201 });
  } catch (error) {
    console.error("Register Error:", error);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
