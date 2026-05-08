import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function POST(request: Request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
      return NextResponse.json({ error: "Invalid Credentials" }, { status: 401 });
    }

    // Set simple session cookie for demo
    const response = NextResponse.json({ message: "Login Successful", user: { id: user._id, username: user.username } });
    response.cookies.set("fante_user_session", user._id.toString(), {
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
