import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { connectDB } from "../../../../lib/mongodb";
import Rating from "../../../../models/Rating";
import Media from "../../../../models/Media";
import User from "../../../../models/User";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession();
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { score } = await request.json();
    if (!score || score < 1 || score > 5) {
      return NextResponse.json({ error: "Invalid score" }, { status: 400 });
    }

    await connectDB();
    const user = await User.findOne({ email: session.user.email });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Update or Create rating
    await Rating.findOneAndUpdate(
      { userId: user._id, mediaId: id },
      { score },
      { upsert: true }
    );

    // Calculate New Average
    const allRatings = await Rating.find({ mediaId: id });
    const count = allRatings.length;
    const average = allRatings.reduce((acc, curr) => acc + curr.score, 0) / count;

    // Update Media model
    await Media.findByIdAndUpdate(id, {
      "rating.average": parseFloat(average.toFixed(1)),
      "rating.count": count,
    });

    return NextResponse.json({ average, count });
  } catch (error) {
    return NextResponse.json({ error: "Rating failed" }, { status: 500 });
  }
}
