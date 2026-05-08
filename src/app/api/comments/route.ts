import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { connectDB } from "../../lib/mongodb";
import Comment from "../../models/Comment";
import User from "../../models/User";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const mediaId = searchParams.get("mediaId");
    const chapterNumber = searchParams.get("chapterNumber");

    await connectDB();
    const query: any = { mediaId };
    if (chapterNumber) query.chapterNumber = Number(chapterNumber);

    const comments = await Comment.find(query)
      .populate("userId", "username image")
      .sort({ createdAt: -1 });

    return NextResponse.json(comments);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { mediaId, chapterNumber, text } = await request.json();
    await connectDB();

    const user = await User.findOne({ email: session.user.email });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const newComment = new Comment({
      userId: user._id,
      mediaId,
      chapterNumber,
      text,
    });

    await newComment.save();
    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to post comment" }, { status: 500 });
  }
}
