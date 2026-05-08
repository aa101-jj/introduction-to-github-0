import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { mediaId, chapterNumber } = await request.json();
    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Update reading history (prevent duplicates by checking mediaId)
    const existingIndex = user.readingHistory.findIndex(
      (h: any) => h.mediaId.toString() === mediaId
    );

    if (existingIndex > -1) {
      user.readingHistory[existingIndex].chapterNumber = chapterNumber;
      user.readingHistory[existingIndex].viewedAt = new Date();
    } else {
      user.readingHistory.push({ mediaId, chapterNumber });
    }

    // Limit history to 50 items
    if (user.readingHistory.length > 50) {
      user.readingHistory.shift();
    }

    await user.save();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("History Error:", error);
    return NextResponse.json({ error: "Failed to update history" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession();
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const user = await User.findOne({ email: session.user.email }).populate("readingHistory.mediaId");
    
    return NextResponse.json(user?.readingHistory || []);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}
