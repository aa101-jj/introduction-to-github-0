import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("fante_user_session")?.value;

    if (!sessionId) {
      return NextResponse.json({ authenticated: false });
    }

    await connectDB();
    const user = await User.findById(sessionId).select("-password");

    if (!user) {
      return NextResponse.json({ authenticated: false });
    }

    return NextResponse.json({ authenticated: true, user });
  } catch (error) {
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("fante_user_session");
  return NextResponse.json({ message: "Logged out" });
}
